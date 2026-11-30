import { css, html } from 'lit';
import { state } from 'lit/decorators.js';
import { Smart } from '../../shared/ui';
import { L, opt, bool, t, storeName } from '../../shared/salla';
import { icon } from '../../shared/icons';
import { pick, copy } from '../../shared/hilal';
import { inEditor } from '../../shared/context';

const PAPER: Record<string, [string, string]> = { ivory: ['#fffaf0', '#c9a45c'], rose: ['#fff3f5', '#d97a95'], mint: ['#f1fbf6', '#3f9b74'], sky: ['#f2f8ff', '#4c84c4'] };
/** Interactive greeting card on light paper: the shopper writes who it is for, opens the gift to reveal the code, and shares the personalised card on WhatsApp. */
export default class HilalGreeting extends Smart {
  @state() private name = '';
  @state() private opened = false;
  @state() private copied = '';
  static styles = [Smart.base, css`
    .stage { display: grid; place-items: center; perspective: 1400px; }
    .card { position: relative; width: min(100%, 720px); padding: clamp(28px, 5vw, 54px); border-radius: 26px; background: var(--paper); color: #2a2216; text-align: center;
      box-shadow: 0 30px 70px -36px #0006, 0 2px 0 #fff inset; border: 1px solid color-mix(in srgb, var(--ink) 25%, transparent); animation: open .9s cubic-bezier(.2,.8,.2,1) both; transform-origin: top center; }
    @keyframes open { from { transform: rotateX(-14deg) translateY(16px); opacity: 0; } }
    .card::before { content: ''; position: absolute; inset: 12px; border-radius: 18px; border: 1.5px dashed color-mix(in srgb, var(--ink) 45%, transparent); pointer-events: none; }
    .stamp { position: absolute; top: 22px; inset-inline-end: 22px; width: 74px; height: 86px; display: grid; place-items: center; font-size: 34px; background: #fff; border: 2px dotted var(--ink); border-radius: 8px; transform: rotate(6deg); box-shadow: 0 6px 14px -8px #0005; }
    @media (max-width: 600px) { .stamp { position: relative; top: 0; inset-inline-end: 0; margin: 0 auto 10px; width: 62px; height: 72px; font-size: 28px; } }
    .stamp small { position: absolute; bottom: 4px; font-size: 9px; font-weight: 800; color: var(--ink); letter-spacing: .06em; }
    .to { font-size: 14px; color: var(--ink); font-weight: 800; letter-spacing: .12em; }
    h2 { margin: 8px 0 12px; font-size: clamp(30px, 5vw, 50px); line-height: 1.2; font-weight: 800; color: #2a2216; } h2 span { color: var(--ink); }
    .msg { margin: 0 auto 22px; max-width: 46ch; line-height: 2; font-size: clamp(15px, 1.8vw, 18px); opacity: .85; white-space: pre-line; }
    .nm { display: flex; gap: 8px; max-width: 420px; margin: 0 auto 18px; padding: 6px 6px 6px 16px; border-radius: 999px; background: #fff; border: 1px solid color-mix(in srgb, var(--ink) 30%, transparent); align-items: center; }
    .nm input { all: unset; flex: 1; font: inherit; padding: 8px 4px; color: #2a2216; }
    .gift { margin: 6px auto 18px; max-width: 420px; }
    .gbtn { all: unset; cursor: pointer; display: inline-flex; align-items: center; gap: 10px; padding: 14px 24px; border-radius: 18px; background: var(--ink); color: #fff; font-weight: 800; box-shadow: 0 16px 30px -16px var(--ink); animation: wob 2.6s ease-in-out infinite; }
    @keyframes wob { 0%, 80%, 100% { transform: rotate(0); } 85% { transform: rotate(-3deg); } 90% { transform: rotate(3deg); } 95% { transform: rotate(-2deg); } }
    .code { all: unset; cursor: pointer; display: grid; gap: 4px; padding: 16px 22px; border-radius: 18px; border: 2px dashed var(--ink); background: #fff; animation: pop .5s cubic-bezier(.2,1.4,.4,1) both; }
    @keyframes pop { from { transform: scale(.7); opacity: 0; } }
    .code b { font-size: 26px; letter-spacing: .18em; direction: ltr; color: var(--ink); } .code small { opacity: .7; }
    .row { display: flex; gap: 10px; justify-content: center; flex-wrap: wrap; } .wa { background: #25d366; color: #06301a; } .row .btn.ghost { color: #2a2216; }
    .sg { margin-top: 20px; font-style: italic; opacity: .7; }
  `];
  render() {
    const c = this.c; const p = pick(c); const cp = copy(p); const pp = PAPER[opt(c.paper, 'ivory')] ?? PAPER.ivory;
    const title = L(c.title) || (p.phase === 'soon' ? t(`${cp.name} قرّب`, `${cp.name} is near`) : cp.title) || t('كل عام وأنتم بخير', 'Season’s greetings');
    const msg = L(c.message, t('كل عام وأنتم بخير، وهذي هدية صغيرة منّا لكم 💛', 'Warm wishes, and a small gift from us 💛')); const sample = !c.coupon && inEditor(); const coupon = String(c.coupon || (sample ? 'GIFT10' : ''));
    const who = this.name.trim(); const from = L(c.from_label) || storeName() || t('فريق المتجر', 'The team');
    const url = location.href.split('#')[0];
    const share = `${title}${who ? t(` يا ${who}`, `, ${who}`) : ''} ${cp.emoji}\n${msg}${coupon ? t(`\nهديتك: كود ${coupon}`, `\nYour gift: code ${coupon}`) : ''}\n— ${from}\n${url}`;
    return this.shell(html`${this.hints([sample && t('الكود GIFT10 مثال للمعاينة فقط ولن يظهر للعملاء؛ أضف «كود الهدية» من كوبونات سلة ليظهر زر «افتح هديتك».', 'GIFT10 is a preview sample only; add your Salla coupon as the gift code.')])}
      <div class="stage"><div class="card" style=${`--paper:${pp[0]};--ink:${pp[1]}`}>
        ${bool(c.stamp, true) ? html`<div class="stamp" aria-hidden="true">${cp.emoji}<small>${cp.name}</small></div>` : ''}
        <div class="to">${who ? t(`إلى: ${who}`, `To: ${who}`) : t('بطاقة تهنئة', 'Greeting card')}</div>
        <h2>${title}${who ? html` <span>${t(`يا ${who}`, who)}</span>` : ''}</h2><p class="msg">${msg}</p>
        ${bool(c.personal, true) ? html`<label class="nm">${icon('user', 20)}<input .value=${this.name} maxlength="30" placeholder=${L(c.name_placeholder, t('اكتب اسم الشخص اللي تبي تهنّيه', 'Who is this card for?'))} @input=${(e: Event) => (this.name = (e.target as HTMLInputElement).value)} /></label>` : ''}
        ${coupon ? html`<div class="gift">${this.opened
          ? html`<button class="code" @click=${() => { navigator.clipboard?.writeText(coupon); this.copied = 'code'; }}><small>${L(c.gift_text, t('خصم خاص لك ولمن تحب', 'A special discount for you'))}</small><b>${coupon}</b><small>${this.copied === 'code' ? t('تم النسخ ✓', 'Copied ✓') : t('اضغط للنسخ', 'Tap to copy')}</small></button>`
          : html`<button class="gbtn" @click=${() => (this.opened = true)}>${icon('gift', 22)} ${L(c.gift_label, t('افتح هديتك 🎁', 'Open your gift 🎁'))}</button>`}</div>` : ''}
        <div class="row">${bool(c.share, true) ? html`<a class="btn wa" target="_blank" rel="noopener" href=${`https://wa.me/?text=${encodeURIComponent(share)}`}>${icon('whatsapp', 18)} ${t('أرسلها واتساب', 'Send on WhatsApp')}</a>` : ''}
          ${bool(c.copy_link, true) ? html`<button class="btn ghost" @click=${() => { navigator.clipboard?.writeText(share); this.copied = 'link'; }}>${this.copied === 'link' ? t('تم النسخ ✓', 'Copied ✓') : t('انسخ البطاقة', 'Copy card')}</button>` : ''}</div>
        <div class="sg">— ${from}</div>
      </div></div>`, {}, '', '', false);
  }
}
