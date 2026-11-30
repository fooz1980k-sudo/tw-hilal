import { css, html } from 'lit';
import { state } from 'lit/decorators.js';
import { Smart } from '../../shared/ui';
import { L, opt, num, bool, t, money, smart, type Prod } from '../../shared/salla';
import { decor } from '../../shared/occ';
import { occCss } from '../../shared/occstyle';
import { hijriLabel, gregLabel } from '../../shared/seasons';
import { pick, copy, palette } from '../../shared/hilal';

/** Occasion banner: dresses itself for the active (or next) occasion with its palette, animated decor, chips for the date and days left, the merchant's image in an arch frame and floating offer products. */
export default class HilalHero extends Smart {
  @state() private prods: Prod[] = [];
  static styles = [Smart.base, occCss, css`
    .hero { position: relative; overflow: hidden; border-radius: var(--r); min-height: var(--h); display: grid; grid-template-columns: 1.1fr .9fr; align-items: center; gap: 24px;
      background: radial-gradient(900px 520px at 85% -10%, color-mix(in srgb, var(--o1) 60%, #fff 12%), transparent 60%), var(--o1); color: var(--o3); isolation: isolate; }
    .full .hero { border-radius: 0; }
    .deco { opacity: .55; } @media (max-width: 760px) { .deco { opacity: .35; } }
    .txt { position: relative; z-index: 1; padding: clamp(28px, 6vw, 72px); }
    .chips { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 16px; } .chips span { padding: 6px 14px; border-radius: 999px; background: color-mix(in srgb, var(--o2) 22%, var(--o1)); backdrop-filter: blur(6px); border: 1px solid color-mix(in srgb, var(--o2) 45%, transparent); font-size: 13px; font-weight: 700; }
    .eb { color: var(--o2); font-weight: 800; letter-spacing: .12em; font-size: 13px; }
    h1 { margin: 10px 0 14px; font-size: clamp(32px, 5.4vw, var(--hs)); line-height: 1.15; font-weight: 800; }
    h1 em { font-style: normal; color: var(--o2); }
    .lead { margin: 0 0 26px; opacity: .88; font-size: clamp(15px, 1.7vw, 19px); line-height: 1.9; max-width: 520px; }
    .cta { display: flex; gap: 12px; flex-wrap: wrap; } .cta .btn { background: var(--o2); color: var(--o1); } .cta .ghost { background: transparent; color: var(--o3); border-color: color-mix(in srgb, var(--o3) 55%, transparent); }
    .art { position: relative; z-index: 1; height: 100%; display: grid; place-items: center; padding: 28px; }
    .fr { width: min(100%, 380px); aspect-ratio: 4/5; overflow: hidden; box-shadow: 0 40px 80px -30px #000a; border: 3px solid color-mix(in srgb, var(--o2) 70%, transparent); }
    .fr-arch .fr { border-radius: 999px 999px 26px 26px; } .fr-round .fr { border-radius: 50%; aspect-ratio: 1; } .fr-none .fr { border: 0; border-radius: var(--r); }
    .fr img { width: 100%; height: 100%; object-fit: cover; animation: kb 18s ease-in-out infinite alternate; } @keyframes kb { to { transform: scale(1.08); } }
    .pp { position: absolute; display: flex; gap: 10px; align-items: center; background: #fff; color: #111; border-radius: 14px; padding: 6px 12px 6px 6px; box-shadow: 0 18px 40px -16px #0008; text-decoration: none; font-size: 12px; max-width: 220px; animation: fl 5s ease-in-out infinite alternate; }
    .pp img { width: 46px; height: 46px; border-radius: 10px; object-fit: cover; } .pp b { display: block; color: var(--o1); } .pp span { line-height: 1.4; }
    .pp.p0 { top: 12%; inset-inline-start: 2%; } .pp.p1 { bottom: 10%; inset-inline-end: 4%; animation-delay: 1.4s; } .pp.p2 { top: 50%; inset-inline-start: -2%; animation-delay: .7s; }
    @keyframes fl { to { transform: translateY(-10px); } }
    @media (max-width: 860px) { .hero { grid-template-columns: 1fr; } .art { padding: 0 20px 28px; } .fr { width: 70%; } .pp { display: none; } .txt { padding-bottom: 8px; text-align: center; } .chips, .cta { justify-content: center; } .lead { margin-inline: auto; } }
  `];
  willUpdate(ch: Map<string, unknown>) { if (ch.has('config') && bool(this.c.show_products, true)) smart(this.c.products, opt(this.c.auto_source, 'offers'), 3).then((r) => (this.prods = r.items)); }
  render() {
    const c = this.c; const p = pick(c); const cp = copy(p); const en = t('a', 'b') === 'b'; const pal = palette(c, p);
    const title = L(c.title) || cp.title || t('عروض المواسم', 'Seasonal offers'); const words = title.split(' '); const sub = L(c.subtitle) || cp.sub;
    const chips: string[] = [];
    if (p.id) chips.push(`${cp.emoji} ${cp.name}`);
    if (p.phase === 'soon' && p.left > 0 && bool(c.chip_days, true)) chips.push(t(`باقي ${p.left} ${p.left > 10 ? 'يوم' : 'أيام'}`, `${p.left} days to go`));
    if (p.w && bool(c.chip_date, true)) chips.push(`${hijriLabel(p.phase === 'soon' ? p.w.start : p.at, en)} · ${gregLabel(p.phase === 'soon' ? p.w.start : p.at, en)}`);
    const img = String(c.image || this.prods[0]?.image || '');
    return this.shell(html`${this.hints([t('المناسبة تتبدل تلقائياً حسب التقويم. للمعاينة اختر مناسبة من «المناسبة» أو أضف ?tw_date=2027-03-10 للرابط.', 'The occasion follows the calendar; pick one in «Occasion» to preview.')])}
      <div class="hero" style=${`--o1:${pal[0]};--o2:${pal[1]};--o3:${pal[2]};--h:${num(c.height, 520)}px;--hs:${num(c.headline_size, 64)}px`}>
        ${bool(c.decor, true) ? decor(p.id ?? undefined) : ''}
        <div class="txt">${chips.length ? html`<div class="chips">${chips.map((x) => html`<span>${x}</span>`)}</div>` : ''}
          <span class="eb">${L(c.eyebrow) || `✦ ${cp.name || t('مختارات المواسم', 'Seasonal picks')}`}</span>
          <h1>${words.length > 1 ? html`${words.slice(0, -1).join(' ')} <em>${words[words.length - 1]}</em>` : title}</h1>${sub ? html`<p class="lead">${sub}</p>` : ''}
          <div class="cta"><a class="btn" href=${String(c.link || '/')}>${L(c.button) || cp.cta || t('تسوّق الآن', 'Shop now')}</a>${L(c.button2) ? html`<a class="btn ghost" href=${String(c.link2 || '/')}>${L(c.button2)}</a>` : ''}</div></div>
        <div class=${`art fr-${opt(c.frame, 'arch')}`}>${img ? html`<div class="fr"><img src=${img} alt="" fetchpriority="high" /></div>` : ''}
          ${this.prods.slice(0, 3).map((x, i) => html`<a class=${`pp p${i}`} href=${x.url}><img src=${x.image} alt="" /><span>${x.name}<b>${money(x.price)}</b></span></a>`)}</div>
      </div>`, {}, opt(c.s_width, 'normal') === 'full' ? 'full' : '', '', false);
  }
}
