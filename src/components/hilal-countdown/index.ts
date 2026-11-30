import { css, html, nothing } from 'lit';
import { state } from 'lit/decorators.js';
import { Smart } from '../../shared/ui';
import { L, opt, num, bool, t, smart, type Prod } from '../../shared/salla';
import { decor } from '../../shared/occ';
import { occCss } from '../../shared/occstyle';
import { pick, copy, palette } from '../../shared/hilal';

/** Offer countdown: to the end of the current occasion (or the start of the next), to the merchant's own date, or to midnight; with the code, real offer products, and a clear message or hide when time is up. */
export default class HilalCountdown extends Smart {
  @state() private nowMs = Date.now();
  @state() private prods: Prod[] = [];
  @state() private copied = false;
  private timer?: number;
  static styles = [Smart.base, occCss, css`
    .box { position: relative; overflow: hidden; border-radius: var(--r); padding: clamp(28px, 5vw, 56px) clamp(18px, 4vw, 48px); text-align: center; background: radial-gradient(700px 360px at 50% -20%, color-mix(in srgb, var(--o2) 26%, transparent), transparent 70%), var(--o1); color: var(--o3); isolation: isolate; }
    .deco { opacity: .55; } .in { position: relative; z-index: 1; }
    .eb { color: var(--o2); font-weight: 800; font-size: 13px; letter-spacing: .1em; } h2 { margin: 10px 0 8px; font-size: clamp(26px, 4vw, 44px); line-height: 1.25; } p.sub { margin: 0 auto 24px; opacity: .85; max-width: 560px; line-height: 1.8; }
    .clk { display: flex; justify-content: center; gap: clamp(8px, 2vw, 18px); direction: ltr; margin: 0 0 22px; }
    .u { display: grid; gap: 6px; justify-items: center; } .u small { font-size: 12px; opacity: .75; }
    .st-boxes .n { min-width: clamp(64px, 11vw, 104px); padding: 14px 8px; border-radius: 18px; background: color-mix(in srgb, var(--o3) 10%, transparent); border: 1px solid color-mix(in srgb, var(--o2) 40%, transparent); font-size: clamp(30px, 5.4vw, 54px); font-weight: 800; font-variant-numeric: tabular-nums; line-height: 1; }
    .st-flip .n { position: relative; min-width: clamp(64px, 11vw, 100px); padding: 16px 8px; border-radius: 12px; background: linear-gradient(#ffffff1f 50%, #00000033 50%); color: var(--o3); font-size: clamp(30px, 5.4vw, 54px); font-weight: 800; line-height: 1; box-shadow: inset 0 -2px 0 #0004; }
    .st-flip .n::after { content: ''; position: absolute; inset: 50% 0 auto; height: 1px; background: #0006; }
    .st-ring .n { width: clamp(70px, 12vw, 108px); aspect-ratio: 1; border-radius: 50%; display: grid; place-items: center; font-size: clamp(24px, 4.4vw, 40px); font-weight: 800; background: conic-gradient(var(--o2) calc(var(--p) * 1%), color-mix(in srgb, var(--o3) 14%, transparent) 0); -webkit-mask: radial-gradient(circle, transparent 0, #000 0); position: relative; }
    .st-ring .n span { position: absolute; inset: 7px; border-radius: 50%; background: var(--o1); display: grid; place-items: center; }
    .acts { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; align-items: center; } .acts .btn { background: var(--o2); color: var(--o1); }
    .cp { all: unset; cursor: pointer; padding: 11px 18px; border-radius: 999px; border: 1.5px dashed var(--o2); color: var(--o3); } .cp b { color: var(--o2); letter-spacing: .12em; }
    .ps { margin-top: 26px; display: grid; grid-template-columns: repeat(var(--n), minmax(0, 1fr)); gap: 12px; text-align: start; } @media (max-width: 760px) { .ps { grid-template-columns: 1fr 1fr; } }
    .ps .pc { color: #111; --CARD: #fff; } .ps .bdg { background: var(--o2); color: var(--o1); }
  `];
  connectedCallback() { super.connectedCallback(); this.timer = window.setInterval(() => (this.nowMs = Date.now()), 1000); }
  disconnectedCallback() { super.disconnectedCallback(); clearInterval(this.timer); }
  willUpdate(ch: Map<string, unknown>) { if (ch.has('config') && bool(this.c.show_products, true)) smart(this.c.products, opt(this.c.auto_source, 'offers'), num(this.c.limit, 4)).then((r) => (this.prods = r.items.filter((p) => p.available))); }
  private target(): { at: number; label: string } {
    const c = this.c; const mode = opt(c.mode, 'occasion');
    if (mode === 'custom') { const v = String(c.end || '').trim().replace(' ', 'T'); const d = Date.parse(v.length <= 10 ? v + 'T23:59' : v); if (Number.isFinite(d)) return { at: d, label: t('ينتهي العرض خلال', 'Offer ends in') }; }
    if (mode === 'midnight') { const d = new Date(); d.setHours(23, 59, 59, 999); return { at: +d, label: t('عرض اليوم ينتهي خلال', "Today's offer ends in") }; }
    const p = pick(c); const cp = copy(p);
    if (!p.w) return { at: 0, label: '' };
    return p.phase === 'soon' ? { at: +p.w.start, label: t(`باقي على ${cp.name}`, `Until ${cp.name}`) } : { at: +p.w.end + 864e5 - 1, label: t(`عروض ${cp.name} تنتهي خلال`, `${cp.name} offers end in`) };
  }
  render() {
    const c = this.c; const p = pick(c); const pal = palette(c, p); const tg = this.target(); const left = Math.max(0, tg.at - this.nowMs);
    const ended = !tg.at || left <= 0;
    if (ended && opt(c.after, 'message') === 'hide') return this.hints([t('انتهى وقت العدّاد؛ العنصر مخفي عن العملاء. غيّر التاريخ أو الوضع.', 'The countdown ended and is hidden; change the date or mode.')]) || nothing;
    const d = Math.floor(left / 864e5); const h = Math.floor(left / 36e5) % 24; const m = Math.floor(left / 6e4) % 60; const s = Math.floor(left / 1e3) % 60;
    const units: [number, string, number][] = [[d, t('يوم', 'Days'), Math.min(100, d * 3)], [h, t('ساعة', 'Hours'), (h / 24) * 100], [m, t('دقيقة', 'Min'), (m / 60) * 100]];
    if (bool(c.show_seconds, true)) units.push([s, t('ثانية', 'Sec'), (s / 60) * 100]);
    const coupon = String(c.coupon || ''); const pp = bool(c.show_products, true) ? this.prods.slice(0, num(c.limit, 4)) : [];
    return this.shell(html`<div class="box" style=${`--o1:${pal[0]};--o2:${pal[1]};--o3:${pal[2]}`}>${decor(p.id ?? undefined)}<div class="in">
      <span class="eb">${L(c.eyebrow, t('⏳ العرض لفترة محدودة', '⏳ Limited time'))}</span><h2>${ended ? L(c.ended_text, t('انتهى العرض، تابعنا لعروض جاية قريب ✨', 'This offer has ended, more coming soon ✨')) : L(c.title) || tg.label}</h2>
      ${!ended && L(c.subtitle) ? html`<p class="sub">${L(c.subtitle)}</p>` : ''}
      ${ended ? '' : html`<div class=${`clk st-${opt(c.style, 'boxes')}`}>${units.map(([v, l, pc]) => html`<div class="u"><div class="n" style=${`--p:${pc}`}>${opt(c.style, 'boxes') === 'ring' ? html`<span>${String(v).padStart(2, '0')}</span>` : String(v).padStart(2, '0')}</div><small>${l}</small></div>`)}</div>`}
      <div class="acts">${coupon && !ended ? html`<button class="cp" @click=${() => { navigator.clipboard?.writeText(coupon); this.copied = true; }}>${t('الكود', 'Code')} <b>${coupon}</b> ${this.copied ? '✓' : ''}</button>` : ''}<a class="btn" href=${String(c.link || '/')}>${L(c.button, t('تسوّق العروض', 'Shop the offers'))}</a></div>
      ${pp.length && !ended ? html`<div class="ps" style=${`--n:${pp.length}`}>${pp.map((x) => this.card(x, { badges: x.discount ? [html`<span class="bdg">-${x.discount}%</span>`] : [], rating: false }))}</div>` : ''}
    </div></div>`, {}, '', '', false);
  }
}
