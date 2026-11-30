import { css, html, nothing } from 'lit';
import { state } from 'lit/decorators.js';
import { Smart } from '../../shared/ui';
import { L, opt, num, bool, t, money, smart, type Prod } from '../../shared/salla';
import { rank } from '../../shared/memory';
import { pick, copy, palette } from '../../shared/hilal';

type Tab = 'all' | 'disc' | 'cheap';
/** Occasion offers: the store's real discounted products (or the merchant's picks) under an occasion ribbon, with tabs for biggest discount and lowest price, and the real saving in riyals. */
export default class HilalOffers extends Smart {
  @state() private prods: Prod[] = [];
  @state() private tab: Tab = 'all';
  @state() private loaded = false;
  static styles = [Smart.base, css`
    .rb { display: inline-flex; align-items: center; gap: 8px; padding: 6px 14px; border-radius: 999px; background: var(--o1); color: var(--o2); font-weight: 800; font-size: 13px; margin-bottom: 10px; }
    .tabs { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 16px; }
    .pc .rib { position: absolute; top: 12px; inset-inline-end: -34px; transform: rotate(45deg); background: var(--o1); color: var(--o2); font-size: 10.5px; font-weight: 800; padding: 4px 40px; z-index: 1; }
    :host-context([dir=rtl]) .pc .rib { transform: rotate(-45deg); }
    .save { font-size: 12.5px; font-weight: 700; color: #15803d; }
    .more { text-align: center; margin-top: 22px; }
  `];
  willUpdate(ch: Map<string, unknown>) {
    if (ch.has('config')) smart(this.c.products, opt(this.c.auto_source, 'offers'), num(this.c.limit, 8)).then((r) => { this.prods = rank(r.items.filter((p) => !bool(this.c.hide_oos, true) || p.available), bool(this.c.personalize, true)); this.loaded = true; });
  }
  render() {
    const c = this.c; const p = pick(c); const cp = copy(p); const pal = palette(c, p);
    if (!this.loaded) return this.shell(html`<div class="skel"></div>`);
    if (!this.prods.length) return this.hints([t('لا توجد منتجات مخفّضة الآن؛ اختر منتجات يدوياً أو غيّر المصدر التلقائي.', 'No discounted products now; pick products or change the source.')]) || nothing;
    let list = [...this.prods];
    if (this.tab === 'disc') list.sort((a, b) => b.regular - b.price - (a.regular - a.price)); if (this.tab === 'cheap') list.sort((a, b) => a.price - b.price);
    list = list.slice(0, num(c.limit, 8));
    const lay = opt(c.layout, 'grid'); const rib = L(c.ribbon);
    return this.shell(html`<div style=${`--o1:${pal[0]};--o2:${pal[1]}`}>
      ${bool(c.tabs, true) ? html`<div class="tabs">${([['all', t('الكل', 'All')], ['disc', t('الأكبر خصماً', 'Biggest discount')], ['cheap', t('الأقل سعراً', 'Lowest price')]] as [Tab, string][]).map(([k, l]) => html`<button class="chip ${this.tab === k ? 'on' : ''}" @click=${() => (this.tab = k)}>${l}</button>`)}</div>` : ''}
      <div class=${lay === 'rail' ? 'rail' : 'grid'} style=${`--cols:${num(c.cols, 4)};--mcols:${num(c.mcols, 2)}`}>${list.map((x) => html`<div style="position:relative;overflow:hidden;border-radius:var(--r)">${rib && x.discount ? html`<span class="rib" style="position:absolute;top:14px;inset-inline-end:-38px;transform:rotate(${document.documentElement.dir === 'ltr' ? 45 : -45}deg);background:var(--o1);color:var(--o2);font-size:10.5px;font-weight:800;padding:4px 44px;z-index:2">${rib}</span>` : ''}
        ${this.card(x, { quick: bool(c.quick_add, true), badges: x.discount ? [html`<span class="bdg">-${x.discount}%</span>`] : [], extra: bool(c.show_saving, true) && x.regular > x.price ? html`<span class="save">${t('وفّرت', 'You save')} ${money(x.regular - x.price)}</span>` : '' })}</div>`)}</div>
      ${L(c.button) ? html`<div class="more"><a class="btn" href=${String(c.link || '/')}>${L(c.button)}</a></div>` : ''}
    </div>`, { eyebrow: L(c.eyebrow) || (cp.name ? `${cp.emoji} ${t(`عروض ${cp.name}`, `${cp.name} offers`)}` : t('عروض المواسم', 'Seasonal offers')), title: t('مختارات المناسبة', 'Occasion picks') });
  }
}
