import { css, html, nothing } from 'lit';
import { state } from 'lit/decorators.js';
import { Smart } from '../../shared/ui';
import { L, opt, num, bool, list, t } from '../../shared/salla';
import { icon } from '../../shared/icons';
import { mem, update } from '../../shared/memory';
import { pick, copy, palette } from '../../shared/hilal';

type R = Record<string, unknown>;
interface M { ic: unknown; text: string; coupon: string; link: string }
/** Announcement bar in the occasion's colours: SVG icons, copyable codes, links; a continuous marquee, one-by-one rotation or static; optional sticky and dismissible. */
export default class HilalTicker extends Smart {
  @state() private idx = 0;
  @state() private closed = false;
  @state() private copied = '';
  private timer?: number;
  static styles = [Smart.base, css`
    .bar { position: relative; display: flex; align-items: center; gap: 10px; min-height: 46px; padding: 0 44px; background: var(--o1); color: var(--o3); font-size: 14px; font-weight: 700; overflow: hidden; }
    .pos-sticky { position: sticky; top: 0; z-index: 50; }
    .m { display: inline-flex; align-items: center; gap: 8px; white-space: nowrap; color: inherit; text-decoration: none; padding: 0 22px; }
    .m .ic { color: var(--o2); display: grid; } .sep { opacity: .4; }
    .code { all: unset; cursor: pointer; padding: 2px 10px; border-radius: 8px; border: 1.5px dashed var(--o2); color: var(--o2); letter-spacing: .08em; font-size: 12.5px; }
    .vp { flex: 1; overflow: hidden; mask: linear-gradient(90deg, transparent, #000 5%, #000 95%, transparent); }
    .track { display: flex; width: max-content; animation: run var(--spd) linear infinite; } .vp:hover .track { animation-play-state: paused; }
    :host-context([dir=ltr]) .track { animation-direction: reverse; } @keyframes run { to { transform: translateX(50%); } }
    .one { flex: 1; display: flex; justify-content: center; } .one .m { animation: in .5s ease; } @keyframes in { from { opacity: 0; transform: translateY(8px); } }
    .static { flex: 1; display: flex; justify-content: center; flex-wrap: wrap; }
    .x { all: unset; cursor: pointer; position: absolute; inset-inline-end: 12px; top: 50%; transform: translateY(-50%); opacity: .7; display: grid; }
  `];
  disconnectedCallback() { super.disconnectedCallback(); clearInterval(this.timer); }
  private msgs(): M[] {
    const c = this.c; const out: M[] = [];
    if (bool(c.auto_line, true)) { const p = pick(c); const cp = copy(p); if (p.id) out.push({ ic: 'sparkle', text: `${cp.emoji} ${cp.title}${p.phase === 'soon' && p.left > 0 ? t(` · باقي ${p.left} ${p.left > 10 ? 'يوم' : 'أيام'}`, ` · ${p.left} days to go`) : ''}`, coupon: '', link: '' }); }
    for (const m of list<R>(c.messages)) if (L(m.text)) out.push({ ic: m.icon, text: L(m.text), coupon: String(m.coupon || ''), link: String(m.link || '') });
    return out;
  }
  willUpdate(ch: Map<string, unknown>) {
    if (!ch.has('config')) return; clearInterval(this.timer);
    const d = mem().dismissed['hilal-ticker']; this.closed = !!d && Date.now() - d < num(this.c.remember_days, 1) * 864e5 && bool(this.c.closable, true);
    if (opt(this.c.motion, 'marquee') === 'rotate') this.timer = window.setInterval(() => (this.idx = this.idx + 1), num(this.c.rotate_every, 4) * 1000);
  }
  private one(m: M, dup = false) {
    const body = html`<span class="ic">${icon(m.ic, 18)}</span><span>${m.text}</span>${m.coupon ? html`<button class="code" tabindex=${dup ? -1 : 0} @click=${(e: Event) => { e.preventDefault(); navigator.clipboard?.writeText(m.coupon); this.copied = m.coupon; }}>${this.copied === m.coupon ? '✓' : m.coupon}</button>` : ''}`;
    return m.link ? html`<a class="m" href=${m.link} aria-hidden=${dup ? 'true' : 'false'}>${body}</a>` : html`<span class="m" aria-hidden=${dup ? 'true' : 'false'}>${body}</span>`;
  }
  render() {
    const c = this.c; const ms = this.msgs(); if (this.closed || this.hiddenNow()) return nothing;
    if (!ms.length) return this.hints([t('أضف رسالة واحدة على الأقل.', 'Add at least one message.')]) || nothing;
    const pal = palette(c, pick(c)); const mo = opt(c.motion, 'marquee');
    const body = mo === 'rotate' ? html`<div class="one">${[ms[this.idx % ms.length]].map((m) => this.one(m))}</div>`
      : mo === 'static' ? html`<div class="static">${ms.map((m) => this.one(m))}</div>`
      : html`<div class="vp"><div class="track">${[0, 1, 2, 3].map((k) => ms.map((m) => this.one(m, k > 0)))}</div></div>`;
    return html`<div class=${`bar pos-${opt(c.position, 'static')}`} role="region" aria-label=${t('إعلانات', 'Announcements')} style=${this.vars(`--o1:${pal[0]};--o2:${pal[1]};--o3:${pal[2]};--spd:${num(c.speed, 30)}s`)}>${body}
      ${bool(c.closable, true) ? html`<button class="x" aria-label=${t('إغلاق', 'Close')} @click=${() => { this.closed = true; update((m) => { m.dismissed['hilal-ticker'] = Date.now(); }); }}>${icon('close', 16)}</button>` : ''}</div>`;
  }
}
