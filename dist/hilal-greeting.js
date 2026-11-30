import { LitElement as tt, nothing as R, html as h, css as U, svg as d } from "lit";
import { property as at, state as F } from "lit/decorators.js";
const v = () => window.salla ?? window.Salla, et = async () => {
  var a, t;
  try {
    await ((t = (a = v()) == null ? void 0 : a.onReady) == null ? void 0 : t.call(a));
  } catch {
  }
}, V = () => {
  var a, t, e, n, r;
  try {
    const o = ((t = (a = v()) == null ? void 0 : a.lang) == null ? void 0 : t.locale) ?? ((r = (n = (e = v()) == null ? void 0 : e.config) == null ? void 0 : n.get) == null ? void 0 : r.call(n, "user.language_code"));
    if (typeof o == "string" && o) return o.slice(0, 2);
  } catch {
  }
  return (document.documentElement.lang || "ar").slice(0, 2);
}, J = () => V() === "en", p = (a, t) => J() ? t : a, rt = (a) => {
  var t, e, n;
  try {
    return (n = (e = (t = v()) == null ? void 0 : t.config) == null ? void 0 : e.get) == null ? void 0 : n.call(e, a);
  } catch {
    return;
  }
}, x = (a, t = "") => {
  if (a == null) return t;
  if (typeof a == "string") {
    const e = a.trim();
    if (e.startsWith("{") && e.endsWith("}"))
      try {
        return x(JSON.parse(e), t);
      } catch {
      }
    return e || t;
  }
  if (typeof a == "number" || typeof a == "boolean") return String(a);
  if (typeof a == "object") {
    const e = a, n = e[V()] ?? e.ar ?? e.en ?? Object.values(e).find((r) => typeof r == "string" && r);
    return typeof n == "string" && n.trim() ? n : t;
  }
  return t;
}, b = (a, t = "") => {
  const e = Array.isArray(a) ? a[0] : a, n = typeof e == "object" && e ? e.value : e;
  return n == null || n === "" ? t : String(n);
}, u = (a, t = 0) => {
  const e = Number(a);
  return a === "" || a == null || !Number.isFinite(e) ? t : e;
}, m = (a, t = !1) => a == null || a === "" ? t : a === !0 || a === "true" || a === 1 || a === "1", B = (a) => {
  var t, e;
  try {
    const n = (e = (t = v()) == null ? void 0 : t.money) == null ? void 0 : e.call(t, a);
    if (n) return String(n);
  } catch {
  }
  return `${Math.round(a * 100) / 100} ${p("ر.س", "SAR")}`;
};
async function nt(a, t = 1, e) {
  var n, r, o;
  await et();
  try {
    return await ((o = (r = (n = v()) == null ? void 0 : n.cart) == null ? void 0 : r.addItem) == null ? void 0 : o.call(r, e ? { id: a, quantity: t, notes: e } : { id: a, quantity: t })), !0;
  } catch {
    return !1;
  }
}
function it(a, t = !0) {
  var e, n, r;
  try {
    (r = t ? (e = v()) == null ? void 0 : e.success : (n = v()) == null ? void 0 : n.error) == null || r(a);
  } catch {
  }
}
const ot = (a, t) => {
  var e, n, r;
  try {
    (r = (n = (e = v()) == null ? void 0 : e.event) == null ? void 0 : n.on) == null || r.call(n, a, t);
  } catch {
  }
}, st = () => String(rt("store.name") ?? ""), z = "tw_smart_mem_v1", O = () => ({ first: Date.now(), last: 0, visits: 0, srcFirst: "", srcLast: "", seen: {}, carted: [], prices: [], tags: {}, answers: {}, avail: {}, dismissed: {} });
function K() {
  try {
    return { ...O(), ...JSON.parse(localStorage.getItem(z) || "{}") };
  } catch {
    return O();
  }
}
function ct(a) {
  try {
    localStorage.setItem(z, JSON.stringify(a));
  } catch {
  }
}
function E(a) {
  const t = K();
  return a(t), ct(t), t;
}
function dt() {
  let a = !1;
  try {
    a = !sessionStorage.getItem(z), sessionStorage.setItem(z, "1");
  } catch {
  }
  return a ? E((t) => {
    t.visits += 1, t.last = Date.now();
  }) : K();
}
const D = (a, t = 1) => E((e) => {
  e.seen[a.id] = (e.seen[a.id] || 0) + t, e.prices = [...e.prices.slice(-29), a.price], a.category && (e.tags[a.category] = (e.tags[a.category] || 0) + t);
});
let P = !1;
function lt() {
  P || (P = !0, ot("cart::item.added", (a) => {
    var e;
    const t = Number(((e = a == null ? void 0 : a.data) == null ? void 0 : e.product_id) ?? 0);
    t && E((n) => {
      n.carted.includes(t) || (n.carted = [...n.carted.slice(-40), t]);
    });
  }));
}
const pt = () => {
  const a = innerWidth, t = navigator.userAgent;
  return /iPad|Tablet/i.test(t) || a >= 700 && a < 1024 && "ontouchstart" in window ? "tablet" : /Mobi|Android|iPhone/i.test(t) || a < 700 ? "mobile" : "desktop";
}, N = () => {
  try {
    return window.top !== window.self || /[?&](preview|edit_mode|theme_preview)=/.test(location.search);
  } catch {
    return !0;
  }
}, ht = () => {
  const a = new URLSearchParams(location.search).get("tw_date"), t = a ? /* @__PURE__ */ new Date(a + "T12:00:00") : null;
  return t && !isNaN(+t) ? t : /* @__PURE__ */ new Date();
};
var ft = Object.defineProperty, gt = (a, t, e, n) => {
  for (var r = void 0, o = a.length - 1, l; o >= 0; o--)
    (l = a[o]) && (r = l(t, e, r) || r);
  return r && ft(t, e, r), r;
};
const ut = { tajawal: "Tajawal", cairo: "Cairo", almarai: "Almarai", plex: "IBM Plex Sans Arabic", messiri: "El Messiri", readex: "Readex Pro", kufi: "Noto Kufi Arabic", amiri: "Amiri", rubik: "Rubik" }, L = /* @__PURE__ */ new Set();
function mt(a) {
  const t = ut[a];
  if (!t || L.has(t)) return t;
  L.add(t);
  const e = document.createElement("link");
  return e.rel = "stylesheet", e.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(t)}:wght@400;500;700;800&display=swap`, document.head.appendChild(e), t;
}
const bt = { narrow: "960px", normal: "1240px", wide: "1440px", full: "100%" }, xt = ["none", "0 6px 18px -12px #0003", "0 14px 34px -20px #0004", "0 22px 50px -26px #0005", "0 30px 70px -30px #0007", "0 40px 90px -30px #0009"], T = class T extends tt {
  get c() {
    return this.config ?? {};
  }
  connectedCallback() {
    super.connectedCallback(), lt(), dt();
  }
  firstUpdated() {
    if (!("IntersectionObserver" in window)) {
      this.setAttribute("in", "");
      return;
    }
    this.io = new IntersectionObserver((t) => {
      var e;
      t.some((n) => n.isIntersecting) && (this.setAttribute("in", ""), (e = this.io) == null || e.disconnect());
    }, { threshold: 0.12 }), this.io.observe(this);
  }
  disconnectedCallback() {
    var t;
    super.disconnectedCallback(), (t = this.io) == null || t.disconnect();
  }
  /** Hidden by the merchant's device rule? */
  hiddenNow() {
    const t = this.c, e = pt();
    return !!(m(t.s_hide_mobile) && e === "mobile" || m(t.s_hide_desktop) && e !== "mobile");
  }
  vars(t = "") {
    const e = this.c, n = [], r = (l, s) => {
      s !== "" && s != null && n.push(`${l}:${s}`);
    };
    m(e.s_custom_colors) && (r("--a", e.s_accent || ""), r("--a2", e.s_accent2 || ""), r("--bgc", e.s_bg || ""), r("--fgc", e.s_text || ""), r("--cardc", e.s_card || "")), r("--r", `${u(e.s_radius, 22)}px`), r("--gap", `${u(e.s_gap, 18)}px`), r("--ts", `${u(e.s_title_size, 38)}px`), r("--fs", `${u(e.s_text_size, 16)}px`), r("--pt", `${u(e.s_pad_top, 56)}px`), r("--pb", `${u(e.s_pad_bottom, 56)}px`), r("--maxw", bt[b(e.s_width, "normal")] ?? "1240px"), r("--sh", xt[Math.max(0, Math.min(5, u(e.s_shadow, 2)))]), r("--ms", `${u(e.s_anim_ms, 700)}ms`), r("--ov", String(u(e.s_overlay, 45) / 100)), e.s_bg_image && r("--bgimg", `url("${String(e.s_bg_image)}")`);
    const o = mt(b(e.s_font, "inherit"));
    return o && r("font-family", `'${o}', inherit`), n.join(";") + (t ? ";" + t : "");
  }
  cls() {
    const t = this.c;
    return [
      "sec",
      `th-${b(t.s_theme, "auto")}`,
      `al-${b(t.s_align, "start")}`,
      `an-${b(t.s_anim, "rise")}`,
      `pt-${b(t.s_pattern, "none")}`,
      `bs-${b(t.s_btn_style, "pill")}`,
      m(t.s_border) ? "bordered" : "",
      m(t.s_stagger, !0) ? "stagger" : "",
      t.s_bg_image ? "has-img" : ""
    ].join(" ");
  }
  /** Section shell with the optional eyebrow, title and subtitle the merchant set (defaults are smart, in both languages). */
  shell(t, e = {}, n = "", r = "", o = !0) {
    if (this.hiddenNow()) return R;
    const l = this.c, s = x(l.eyebrow, e.eyebrow ?? ""), i = x(l.title, e.title ?? ""), c = x(l.subtitle, e.sub ?? ""), f = o && m(l.s_show_head, !0) && (s || i || c);
    return h`<section class="${this.cls()} ${n}" style=${this.vars(r)} id=${String(l.s_anchor || "") || R}>
      <div class="wrap">${f ? h`<header class="head">${s ? h`<span class="eyebrow">${s}</span>` : ""}${i ? h`<h2 class="title">${i}</h2>` : ""}${c ? h`<p class="sub">${c}</p>` : ""}</header>` : ""}
      ${t}</div></section>`;
  }
  /** Setup hints for the merchant, shown only inside Salla's theme editor preview, never to shoppers. */
  hints(t) {
    const e = t.filter(Boolean);
    return !e.length || !N() || !m(this.c.s_hints, !0) ? "" : h`<aside class="hints" role="note"><b>💡 ${p("مساعد الإعداد (يظهر لك فقط)", "Setup assistant (only you see this)")}</b><ul>${e.map((n) => h`<li>${n}</li>`)}</ul></aside>`;
  }
  card(t, e = {}) {
    var n;
    return h`<article class="pc ${t.available ? "" : "oos"}">
      <a class="ph" href=${t.url} @click=${() => D(t)}><img src=${t.image} alt=${t.name} loading="lazy" />${(n = e.badges) != null && n.length ? h`<span class="badges">${e.badges}</span>` : ""}</a>
      <div class="pb"><a class="pn" href=${t.url} @click=${() => D(t)}>${t.name}</a>
        <div class="pr"><b>${B(t.price)}</b>${t.regular > t.price ? h`<s>${B(t.regular)}</s>` : ""}</div>
        ${e.rating !== !1 && t.rating > 0 ? h`<div class="rt">★ ${t.rating.toFixed(1)}${t.ratingCount ? h` <small>(${t.ratingCount})</small>` : ""}</div>` : ""}
        ${e.extra ?? ""}
        ${e.quick !== !1 ? h`<button class="btn sm" ?disabled=${!t.available} @click=${() => this.add(t)}>${t.available ? p("أضف للسلة", "Add to cart") : p("نفدت الكمية", "Sold out")}</button>` : ""}
      </div></article>`;
  }
  async add(t, e = 1, n) {
    D(t, 3), await nt(t.id, e, n) ? it(p("تمت الإضافة للسلة", "Added to cart")) : location.href = t.url;
  }
};
T.base = U`
  :host { display: block; font-family: inherit; direction: inherit;
    --A: var(--a, var(--color-primary, #b88a44)); --A2: var(--a2, color-mix(in srgb, var(--A) 55%, #000)); --BG: var(--bgc, transparent); --FG: var(--fgc, inherit); --CARD: var(--cardc, #fff); --LINE: color-mix(in srgb, currentColor 14%, transparent); }
  :host([hidden]) { display: none; }
  *, *::before, *::after { box-sizing: border-box; }
  .sec { position: relative; background: var(--BG); color: var(--FG); font-size: var(--fs, 16px); overflow: hidden; isolation: isolate; }
  .sec.has-img::before { content: ''; position: absolute; inset: 0; z-index: -2; background: var(--bgimg) center/cover no-repeat; }
  .sec.has-img::after { content: ''; position: absolute; inset: 0; z-index: -1; background: #000; opacity: var(--ov, .45); }
  .th-light { --BG: var(--bgc, #fff); --FG: var(--fgc, #17140f); --CARD: var(--cardc, #faf8f4); }
  .th-ivory { --BG: var(--bgc, #f7f2e9); --FG: var(--fgc, #1d160c); --CARD: var(--cardc, #fffdf8); }
  .th-dark { --BG: var(--bgc, #111014); --FG: var(--fgc, #f4efe6); --CARD: var(--cardc, #1c1b22); }
  .th-midnight { --BG: var(--bgc, radial-gradient(900px 500px at 85% -10%, #2c1d55 0, transparent 60%), #0f0c18); --FG: var(--fgc, #f6f1e7); --CARD: var(--cardc, #19142d); }
  .th-glass { --BG: var(--bgc, linear-gradient(135deg, color-mix(in srgb, var(--A) 14%, #fff), #fff 60%)); --FG: var(--fgc, #15130f); --CARD: var(--cardc, rgba(255,255,255,.6)); }
  .th-glass .pc, .th-glass .panel { backdrop-filter: blur(14px); }
  .th-accent { --BG: var(--bgc, linear-gradient(135deg, var(--A), var(--A2))); --FG: var(--fgc, #fff); --CARD: var(--cardc, rgba(255,255,255,.12)); }
  .th-dark, .th-midnight, .th-accent { --LINE: rgba(255,255,255,.14); }
  /* On dark themes a dark store colour disappears; lift it so icons, prices and buttons stay readable. */
  .th-dark, .th-midnight { --A: color-mix(in srgb, var(--a, var(--color-primary, #b88a44)) 62%, #fff); } .th-dark .btn:not(.ghost), .th-midnight .btn:not(.ghost) { color: #111; } .th-dark .bdg:not(.alt):not(.ok):not(.warn):not(.soft), .th-midnight .bdg:not(.alt):not(.ok):not(.warn):not(.soft) { color: #111; }
  .pt-dots { background-image: radial-gradient(color-mix(in srgb, currentColor 12%, transparent) 1px, transparent 1.4px), var(--BG); background-size: 18px 18px, auto; }
  .pt-grid { background-image: linear-gradient(var(--LINE) 1px, transparent 1px), linear-gradient(90deg, var(--LINE) 1px, transparent 1px), var(--BG); background-size: 36px 36px, 36px 36px, auto; }
  .pt-arabesque { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='56'%3E%3Cpath d='M28 4l7 17 17 7-17 7-7 17-7-17-17-7 17-7z' fill='none' stroke='%23999' stroke-opacity='.18'/%3E%3C/svg%3E"), var(--BG); }
  .pt-waves { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='20'%3E%3Cpath d='M0 10q20-10 40 0t40 0' fill='none' stroke='%23999' stroke-opacity='.2'/%3E%3C/svg%3E"), var(--BG); }
  .wrap { max-width: var(--maxw, 1240px); margin: 0 auto; padding: var(--pt, 56px) clamp(16px, 4vw, 32px) var(--pb, 56px); }
  .head { margin-bottom: calc(var(--gap, 18px) * 1.4); }
  .al-center .head { text-align: center; } .al-center .head .sub { margin-inline: auto; } .al-end .head { text-align: end; }
  .eyebrow { display: inline-block; letter-spacing: .2em; font-size: 12px; font-weight: 700; text-transform: uppercase; color: var(--A); margin-bottom: 10px; }
  .th-accent .eyebrow { color: inherit; opacity: .85; }
  h2.title { margin: 0 0 8px; font-size: clamp(22px, calc(var(--ts, 38px) * .62 + 1.2vw), var(--ts, 38px)); line-height: 1.25; font-weight: 800; }
  .sub { margin: 0; opacity: .72; line-height: 1.8; max-width: 720px; }
  .btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; border: 0; cursor: pointer; text-decoration: none; font: inherit; font-weight: 700;
    padding: 13px 24px; border-radius: 999px; background: var(--A); color: #fff; transition: transform .25s, box-shadow .25s, opacity .2s; }
  .btn:hover { transform: translateY(-2px); box-shadow: 0 14px 30px -12px var(--A); } .btn[disabled] { opacity: .45; cursor: not-allowed; transform: none; box-shadow: none; }
  .btn.ghost { background: transparent; color: inherit; border: 1.5px solid currentColor; } .btn.sm { padding: 9px 16px; font-size: 14px; }
  .th-accent .btn:not(.ghost) { background: #fff; color: var(--A2); }
  .bs-rounded .btn { border-radius: 12px; } .bs-square .btn { border-radius: 0; } .bs-outline .btn:not(.ghost) { background: transparent; color: var(--A); border: 1.5px solid var(--A); }
  .bs-underline .btn { background: none; color: var(--A); padding-inline: 0; border-radius: 0; border-bottom: 2px solid var(--A); }
  .bordered .pc, .bordered .panel { border: 1px solid var(--LINE); }
  .panel { background: var(--CARD); border-radius: var(--r, 22px); box-shadow: var(--sh); padding: clamp(16px, 2.4vw, 28px); }
  .grid { display: grid; gap: var(--gap, 18px); grid-template-columns: repeat(var(--cols, 4), minmax(0, 1fr)); }
  @media (max-width: 860px) { .grid { grid-template-columns: repeat(var(--mcols, 2), minmax(0, 1fr)); } }
  .rail { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(220px, calc((100% - var(--gap) * (var(--cols, 4) - 1)) / var(--cols, 4))); gap: var(--gap, 18px); overflow-x: auto; scroll-snap-type: x mandatory; padding-bottom: 8px; scrollbar-width: thin; }
  @media (max-width: 860px) { .rail { grid-auto-columns: calc((100% - var(--gap)) / var(--mcols, 2) - 8px); } }
  .rail > * { scroll-snap-align: start; }
  .pc { position: relative; display: flex; flex-direction: column; background: var(--CARD); border-radius: var(--r, 22px); overflow: hidden; box-shadow: var(--sh); transition: transform .35s; color: inherit; }
  .pc:hover { transform: translateY(-4px); } .pc.oos { opacity: .55; }
  .ph { position: relative; display: block; aspect-ratio: var(--ratio, 1); background: color-mix(in srgb, currentColor 6%, transparent); }
  .ph img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .badges { position: absolute; inset: 10px 10px auto 10px; display: flex; flex-wrap: wrap; gap: 6px; }
  .bdg { font-size: 11px; font-weight: 800; padding: 4px 9px; border-radius: 999px; background: var(--A); color: #fff; line-height: 1.4; }
  .bdg.alt { background: #111; } .bdg.ok { background: #15803d; } .bdg.warn { background: #b45309; } .bdg.soft { background: #fff; color: #111; }
  .pb { padding: 12px 14px 14px; display: grid; gap: 6px; flex: 1; align-content: start; }
  .pn { color: inherit; text-decoration: none; font-weight: 700; line-height: 1.5; font-size: .95em; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
  .pr { display: flex; gap: 8px; align-items: baseline; flex-wrap: wrap; } .pr b { color: var(--A); } .th-accent .pr b { color: inherit; } .pr s { opacity: .5; font-size: .85em; }
  .rt { font-size: 13px; color: #d4a017; } .rt small { opacity: .7; color: inherit; }
  .pb .btn { margin-top: auto; width: 100%; }
  .chip { display: inline-flex; align-items: center; gap: 6px; padding: 9px 16px; border-radius: 999px; border: 1.5px solid var(--LINE); background: var(--CARD); color: inherit; font: inherit; font-size: 14px; cursor: pointer; transition: all .25s; }
  .chip:hover { border-color: var(--A); } .chip.on { background: var(--A); border-color: var(--A); color: #fff; }
  .muted { opacity: .65; } .center { text-align: center; }
  .skel { background: linear-gradient(90deg, #8881 0, #8882 50%, #8881 100%); background-size: 200% 100%; animation: sk 1.4s infinite; border-radius: var(--r, 22px); min-height: 220px; }
  @keyframes sk { to { background-position: -200% 0; } }
  .hints { margin: 0 0 18px; padding: 14px 18px; border-radius: 14px; background: #fff8e1; color: #5b4300; border: 1px dashed #e0b84a; font-size: 13px; line-height: 1.8; }
  .hints ul { margin: 6px 0 0; padding-inline-start: 18px; }
  /* reveal motion */
  .sec .wrap > * { transition: opacity var(--ms, .7s) ease, transform var(--ms, .7s) cubic-bezier(.2,.7,.2,1), filter var(--ms, .7s); }
  :host(:not([in])) .an-fade .wrap > * { opacity: 0; }
  :host(:not([in])) .an-rise .wrap > * { opacity: 0; transform: translateY(28px); }
  :host(:not([in])) .an-zoom .wrap > * { opacity: 0; transform: scale(.94); }
  :host(:not([in])) .an-blur .wrap > * { opacity: 0; filter: blur(12px); }
  :host(:not([in])) .an-slide .wrap > * { opacity: 0; transform: translateX(40px); }
  .stagger .wrap > *:nth-child(2) { transition-delay: .08s; } .stagger .wrap > *:nth-child(3) { transition-delay: .16s; } .stagger .wrap > *:nth-child(4) { transition-delay: .24s; }
  @media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } :host .sec .wrap > * { opacity: 1 !important; transform: none !important; filter: none !important; } }
  `;
let A = T;
gt([
  at({ type: Object })
], A.prototype, "config");
const W = {
  truck: d`<path d="M3 6h11v9H3zM14 9h4l3 3v3h-7z"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17.5" cy="17.5" r="1.8"/>`,
  return: d`<path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>`,
  lock: d`<rect x="4" y="10" width="16" height="11" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/><circle cx="12" cy="15.5" r="1.3"/>`,
  chat: d`<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8M8 13h5"/>`,
  shield: d`<path d="M12 3 4 6v6c0 4.5 3.4 8.2 8 9 4.6-.8 8-4.5 8-9V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>`,
  star: d`<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>`,
  gift: d`<rect x="3" y="8" width="18" height="5" rx="1"/><path d="M5 13v8h14v-8M12 8v13M12 8c-2-4-6-4-6-1.5S10 8 12 8zm0 0c2-4 6-4 6-1.5S14 8 12 8z"/>`,
  clock: d`<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>`,
  check: d`<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>`,
  card: d`<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3 10h18M7 15h4"/>`,
  award: d`<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 7 5-3 5 3-1.5-7"/>`,
  phone: d`<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>`,
  box: d`<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/>`,
  heart: d`<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>`,
  tag: d`<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/>`,
  leaf: d`<path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15"/><path d="M5 19c3-4 6-6 10-8"/>`,
  medal: d`<circle cx="12" cy="14" r="6"/><path d="M8 3h8l-2 6h-4z"/><path d="m12 11 1 2 2 .3-1.5 1.4.4 2.1-1.9-1-1.9 1 .4-2.1L9 13.3l2-.3z"/>`,
  sparkle: d`<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/>`,
  ruler: d`<rect x="3" y="8" width="18" height="8" rx="1.5"/><path d="M7 8v3M11 8v4M15 8v3M19 8v4"/>`,
  wallet: d`<path d="M4 7h15a1 1 0 0 1 1 1v11H4a1 1 0 0 1-1-1V6a2 2 0 0 1 2-2h11v3"/><circle cx="16" cy="13.5" r="1.3"/>`,
  user: d`<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>`,
  map: d`<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>`,
  bolt: d`<path d="M13 3 5 14h6l-1 7 8-11h-6z"/>`,
  question: d`<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01"/>`,
  search: d`<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>`,
  play: d`<circle cx="12" cy="12" r="9"/><path d="m10 8.5 5 3.5-5 3.5z"/>`,
  plus: d`<path d="M12 5v14M5 12h14"/>`,
  close: d`<path d="M6 6l12 12M18 6 6 18"/>`,
  arrow: d`<path d="M5 12h14M13 6l6 6-6 6"/>`,
  whatsapp: d`<path d="M4 20l1.3-4A8 8 0 1 1 8 18.8z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 1c-1-.5-1.9-1.4-2.4-2.4l1-1-1-2z"/>`
};
function S(a, t = 24) {
  const e = b(a, "check"), n = W[e] ?? W.check;
  return h`<svg class="ic-svg" width=${t} height=${t} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${n}</svg>`;
}
const M = {
  ramadan: { ar: "رمضان", en: "Ramadan", emoji: "🌙", pal: ["#0f2a3f", "#d9b25f", "#f7efd9"], pri: 9 },
  eid_fitr: { ar: "عيد الفطر", en: "Eid al-Fitr", emoji: "🎉", pal: ["#3b1f5e", "#f2c14e", "#fff6e0"], pri: 10 },
  hajj: { ar: "عشر ذي الحجة", en: "First ten of Dhul-Hijjah", emoji: "🕋", pal: ["#1d2b24", "#c9a45c", "#f4efe2"], pri: 6 },
  arafah: { ar: "يوم عرفة", en: "Day of Arafah", emoji: "🤲", pal: ["#1d2b24", "#e7c873", "#f6f1e2"], pri: 8 },
  eid_adha: { ar: "عيد الأضحى", en: "Eid al-Adha", emoji: "🐑", pal: ["#14361f", "#e2b857", "#fbf5e4"], pri: 10 },
  hijri_new_year: { ar: "رأس السنة الهجرية", en: "Hijri New Year", emoji: "✨", pal: ["#1c1c2e", "#b9a26a", "#f3eee0"], pri: 4 },
  founding: { ar: "يوم التأسيس", en: "Founding Day", emoji: "🏰", pal: ["#4a2c17", "#c8a165", "#f7ecd9"], pri: 8 },
  national: { ar: "اليوم الوطني", en: "Saudi National Day", emoji: "🇸🇦", pal: ["#0b5d3b", "#ffffff", "#e8f5ee"], pri: 9 },
  white_friday: { ar: "الجمعة البيضاء", en: "White Friday", emoji: "🏷️", pal: ["#0d0d0f", "#ffffff", "#f2f2f2"], pri: 9 },
  payday: { ar: "موسم الرواتب", en: "Payday", emoji: "💸", pal: ["#103b2c", "#3ddc97", "#ecfff6"], pri: 5 },
  citizen: { ar: "حساب المواطن", en: "Citizen Account day", emoji: "🏦", pal: ["#0e3a4a", "#58c4dd", "#eaf8fc"], pri: 3 },
  mothers: { ar: "يوم الأم", en: "Mother's Day", emoji: "💐", pal: ["#5a1f3a", "#f2a7c3", "#fff0f6"], pri: 6 },
  back_to_school: { ar: "العودة للمدارس", en: "Back to school", emoji: "🎒", pal: ["#1e2f6b", "#ffcc33", "#eef2ff"], pri: 6 },
  summer: { ar: "الصيف", en: "Summer", emoji: "☀️", pal: ["#0f4c5c", "#ffb703", "#fff8e6"], pri: 1 },
  winter: { ar: "الشتاء", en: "Winter", emoji: "❄️", pal: ["#1b263b", "#9ad1ff", "#eef6ff"], pri: 1 }
}, j = 864e5, g = (a, t, e) => new Date(a, t - 1, e, 0, 0, 0), y = (a, t) => new Date(a.getFullYear(), a.getMonth(), a.getDate() + t);
let Y = null;
function yt(a) {
  try {
    Y ?? (Y = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn", { day: "numeric", month: "numeric", year: "numeric" }));
    const t = Object.fromEntries(Y.formatToParts(a).map((e) => [e.type, e.value]));
    return { y: parseInt(t.year), m: parseInt(t.month), d: parseInt(t.day) };
  } catch {
    return { y: 0, m: 0, d: 0 };
  }
}
function vt(a, t, e, n) {
  const r = [];
  for (let o = 0; o <= n; o++) {
    const l = y(e, o), s = yt(l);
    s.m === a && s.d === t && (r.push(l), o += 300);
  }
  return r;
}
function wt(a) {
  const t = g(a, 11, 30);
  for (; t.getDay() !== 5; ) t.setDate(t.getDate() - 1);
  return t;
}
function kt(a, t, e = 27, n = "before") {
  const r = g(a, t, Math.min(e, new Date(a, t, 0).getDate()));
  if (n !== "none") for (; r.getDay() === 5 || r.getDay() === 6; ) r.setDate(r.getDate() + (n === "before" ? -1 : 1));
  return r;
}
function $t(a, t = {}) {
  const e = y(a, -40), n = 440, r = [], o = (i, c, f, _) => vt(c, f, e, n).forEach((w) => r.push({ id: i, start: w, end: y(w, _) }));
  o("ramadan", 9, 1, 29), o("eid_fitr", 10, 1, 3), o("hajj", 12, 1, 7), o("arafah", 12, 9, 0), o("eid_adha", 12, 10, 3), o("hijri_new_year", 1, 1, 0);
  for (const i of [a.getFullYear() - 1, a.getFullYear(), a.getFullYear() + 1]) {
    r.push({ id: "founding", start: g(i, 2, 22), end: g(i, 2, 22) }), r.push({ id: "national", start: g(i, 9, 23), end: g(i, 9, 23) }), r.push({ id: "mothers", start: g(i, 3, 21), end: g(i, 3, 21) });
    const c = wt(i);
    r.push({ id: "white_friday", start: y(c, -(t.whiteFridayDays ?? 7)), end: y(c, 3) }), r.push({ id: "summer", start: g(i, 6, 15), end: g(i, 8, 31) }), r.push({ id: "winter", start: g(i, 12, 1), end: g(i + 1, 2, 28) });
    for (let f = 1; f <= 12; f++) {
      const _ = kt(i, f, t.payDay ?? 27, t.payShift ?? "before");
      r.push({ id: "payday", start: _, end: y(_, 3) });
      const w = g(i, f, 10);
      r.push({ id: "citizen", start: w, end: y(w, 1) });
    }
  }
  if (t.school) {
    const i = /* @__PURE__ */ new Date(t.school + "T00:00:00");
    isNaN(+i) || r.push({ id: "back_to_school", start: y(i, -14), end: i });
  }
  for (const i of r.filter((c) => c.id === "ramadan")) {
    const c = r.find((f) => f.id === "eid_fitr" && +f.start > +i.start && +f.start - +i.start < 32 * j);
    c && (i.end = y(c.start, -1));
  }
  const l = +e, s = +e + n * j;
  return r.filter((i) => +i.end >= l && +i.start <= s).sort((i, c) => +i.start - +c.start);
}
const H = (a) => +a + j - 1;
function C(a, t, e = {}) {
  const n = $t(a, e).filter((s) => !t || t.includes(s.id)), r = +a, o = n.filter((s) => r >= +s.start && r <= H(s.end)).sort((s, i) => M[i.id].pri - M[s.id].pri), l = n.filter((s) => +s.start > r);
  return {
    active: o,
    next: l,
    phase: (s) => r < +s.start ? "soon" : H(s.end) - r < 2 * j && +s.end > +s.start ? "last" : "on",
    dayOf: (s) => Math.floor((r - +s.start) / j) + 1
  };
}
const _t = ["ramadan", "eid_fitr", "hajj", "arafah", "eid_adha", "hijri_new_year", "founding", "national", "white_friday", "payday", "citizen", "mothers", "back_to_school", "summer", "winter"], Mt = ["citizen", "summer", "winter", "hijri_new_year"], X = (a) => _t.filter((t) => m(a[`o_${t}`], !Mt.includes(t))), Q = (a) => ({ payDay: u(a.pay_day, 27), payShift: b(a.pay_shift, "before"), school: String(a.school_date || "").slice(0, 10), whiteFridayDays: u(a.wf_days, 7) }), Z = (a) => {
  const t = String(a.preview_date || "").slice(0, 10);
  if (t && (N() || window.__twDemo)) {
    const e = /* @__PURE__ */ new Date(t + "T12:00:00");
    if (!isNaN(+e)) return e;
  }
  return ht();
};
function At(a) {
  const t = Z(a), e = X(a), n = Q(a), r = C(t, e, n), o = b(a.override, "auto");
  if (o === "none") return { w: null, phase: "on", day: 0, left: 0, at: t };
  if (o !== "auto") {
    const i = C(t, [o], n), c = i.active[0] ?? i.next[0] ?? null;
    return { w: c, phase: c ? i.phase(c) : "on", day: c ? i.dayOf(c) : 0, left: c ? Math.ceil((+c.start - +t) / 864e5) : 0, at: t };
  }
  if (r.active[0]) return { w: r.active[0], phase: r.phase(r.active[0]), day: r.dayOf(r.active[0]), left: 0, at: t };
  const l = u(a.lead_days, 14), s = r.next.find((i) => (+i.start - +t) / 864e5 <= (M[i.id].pri >= 8 ? l : Math.min(l, 5)));
  return s ? { w: s, phase: "soon", day: 0, left: Math.ceil((+s.start - +t) / 864e5), at: t } : { w: null, phase: "on", day: 0, left: 0, at: t };
}
const jt = {
  ramadan: { soon: ["رمضان على الأبواب", "جهّز سفرتك وهداياك قبل الزحمة", "Ramadan is near", "Get ready before the rush"], on: ["رمضان كريم", "كل احتياجات الشهر الفضيل في مكان واحد", "Ramadan Kareem", "Everything for the holy month"], cta: ["تسوّق رمضان", "Shop Ramadan"] },
  eid_fitr: { soon: ["العيد قرّب", "كمّل تجهيزات العيد قبل لا يخلص الوقت", "Eid is coming", "Finish your Eid shopping in time"], on: ["عيدكم مبارك", "كل عام وأنتم بخير، فرحة العيد تكمل معنا", "Eid Mubarak", "Celebrate with us"], cta: ["هدايا العيد", "Eid gifts"] },
  hajj: { soon: ["عشر ذي الحجة", "أيام مباركة قادمة", "Dhul-Hijjah", "Blessed days ahead"], on: ["أيام عشر ذي الحجة", "خير الأيام، وأجمل الهدايا", "The best ten days", "The best days, the finest gifts"], cta: ["تسوّق الآن", "Shop now"] },
  arafah: { soon: ["يوم عرفة", "يوم الدعاء قريب", "Day of Arafah", "The day of prayer is near"], on: ["يوم عرفة", "تقبّل الله منا ومنكم", "Day of Arafah", "May Allah accept from us and you"], cta: ["تجهيزات العيد", "Eid essentials"] },
  eid_adha: { soon: ["عيد الأضحى قرّب", "جهّز إطلالة العيد وهداياه", "Eid al-Adha is near", "Prepare your Eid look and gifts"], on: ["عيد أضحى مبارك", "أيام فرح وعطاء، معكم بكل جديد", "Eid al-Adha Mubarak", "Days of joy and giving"], cta: ["تسوّق العيد", "Shop Eid"] },
  hijri_new_year: { soon: ["عام هجري جديد", "بداية جديدة قريبة", "New Hijri year", "A new beginning"], on: ["كل عام وأنتم بخير", "عام هجري سعيد", "Happy Hijri New Year", "Wishing you a blessed year"], cta: ["اكتشف الجديد", "Discover"] },
  founding: { soon: ["يوم التأسيس", "من 1727… والحكاية مستمرة", "Founding Day", "Since 1727, the story continues"], on: ["يوم بدينا", "نحتفي بإرثنا بتشكيلة تليق", "The day we began", "Celebrating our heritage"], cta: ["تشكيلة التأسيس", "Founding collection"] },
  national: { soon: ["اليوم الوطني قرّب 🇸🇦", "جهّز أخضرك", "National Day is near 🇸🇦", "Get your green ready"], on: ["همة حتى القمة 🇸🇦", "نحتفل باليوم الوطني بعروض تليق", "Saudi National Day 🇸🇦", "Celebrating with offers worthy of the day"], cta: ["عروض اليوم الوطني", "National Day offers"] },
  white_friday: { soon: ["الجمعة البيضاء قرّبت", "جهّز قائمتك من الحين", "White Friday is coming", "Prepare your list now"], on: ["الجمعة البيضاء", "أقوى عروض السنة بدأت", "White Friday", "The biggest deals of the year are on"], cta: ["تسوّق العروض", "Shop deals"] },
  payday: { soon: ["الراتب قرّب", "جهّز سلتك من الحين", "Payday is near", "Fill your cart now"], on: ["نزل الراتب 🎉", "وقت تدلّل نفسك", "Payday 🎉", "Time to treat yourself"], cta: ["دلّل نفسك", "Treat yourself"] },
  citizen: { soon: ["حساب المواطن قريب", "خطط لمشترياتك", "Citizen Account soon", "Plan your shopping"], on: ["نزل حساب المواطن", "اختيارات ذكية بأسعار تناسبك", "Citizen Account paid", "Smart picks at good prices"], cta: ["تسوّق الآن", "Shop now"] },
  mothers: { soon: ["يوم الأم قريب", "هدية تليق بأغلى الناس", "Mother's Day is near", "A gift worthy of her"], on: ["كل عام وأمهاتنا بخير", "لأنها تستاهل الأجمل", "Happy Mother's Day", "Because she deserves the best"], cta: ["هدايا الأم", "Gifts for mom"] },
  back_to_school: { soon: ["العودة للمدارس", "جهّز كل شي قبل أول يوم", "Back to school", "Ready before day one"], on: ["العودة للمدارس", "بداية سنة بكل ما يحتاجونه", "Back to school", "Everything they need"], cta: ["تجهيزات المدارس", "School essentials"] },
  summer: { soon: ["الصيف جاي", "جهّز نفسك للإجازة", "Summer is coming", "Get vacation-ready"], on: ["صيفكم أحلى", "اختيارات الصيف والسفر", "Summer vibes", "Summer and travel picks"], cta: ["تسوّق الصيف", "Shop summer"] },
  winter: { soon: ["الشتاء قرّب", "دفّ نفسك بأجمل الاختيارات", "Winter is near", "Stay warm in style"], on: ["أجواء الشتاء", "دفء وأناقة", "Winter mood", "Warm and elegant"], cta: ["تسوّق الشتاء", "Shop winter"] }
};
function zt(a) {
  const t = At(a);
  if (t.w) return { w: t.w, id: t.w.id, phase: t.phase, left: t.left, at: t.at };
  const e = Z(a), n = C(e, X(a), Q(a)), r = n.next.find((o) => M[o.id].pri >= 5) ?? n.next[0] ?? null;
  return { w: r, id: (r == null ? void 0 : r.id) ?? null, phase: "soon", left: r ? Math.ceil((+r.start - +e) / 864e5) : 0, at: e };
}
function Dt(a) {
  if (!a.id) return { title: "", sub: "", cta: "", name: "", emoji: "✨" };
  const t = J(), e = jt[a.id], n = a.phase === "soon" ? e.soon : e.on;
  return { title: n[t ? 2 : 0], sub: n[t ? 3 : 1], cta: e.cta[t ? 1 : 0], name: M[a.id][t ? "en" : "ar"], emoji: M[a.id].emoji };
}
var St = Object.defineProperty, G = (a, t, e, n) => {
  for (var r = void 0, o = a.length - 1, l; o >= 0; o--)
    (l = a[o]) && (r = l(t, e, r) || r);
  return r && St(t, e, r), r;
};
const q = { ivory: ["#fffaf0", "#c9a45c"], rose: ["#fff3f5", "#d97a95"], mint: ["#f1fbf6", "#3f9b74"], sky: ["#f2f8ff", "#4c84c4"] }, I = class I extends A {
  constructor() {
    super(...arguments), this.name = "", this.opened = !1, this.copied = "";
  }
  render() {
    const t = this.c, e = zt(t), n = Dt(e), r = q[b(t.paper, "ivory")] ?? q.ivory, o = x(t.title) || (e.phase === "soon" ? p(`${n.name} قرّب`, `${n.name} is near`) : n.title) || p("كل عام وأنتم بخير", "Season’s greetings"), l = x(t.message, p("كل عام وأنتم بخير، وهذي هدية صغيرة منّا لكم 💛", "Warm wishes, and a small gift from us 💛")), s = !t.coupon && N(), i = String(t.coupon || (s ? "GIFT10" : "")), c = this.name.trim(), f = x(t.from_label) || st() || p("فريق المتجر", "The team"), _ = location.href.split("#")[0], w = `${o}${c ? p(` يا ${c}`, `, ${c}`) : ""} ${n.emoji}
${l}${i ? p(`
هديتك: كود ${i}`, `
Your gift: code ${i}`) : ""}
— ${f}
${_}`;
    return this.shell(h`${this.hints([s && p("الكود GIFT10 مثال للمعاينة فقط ولن يظهر للعملاء؛ أضف «كود الهدية» من كوبونات سلة ليظهر زر «افتح هديتك».", "GIFT10 is a preview sample only; add your Salla coupon as the gift code.")])}
      <div class="stage"><div class="card" style=${`--paper:${r[0]};--ink:${r[1]}`}>
        ${m(t.stamp, !0) ? h`<div class="stamp" aria-hidden="true">${n.emoji}<small>${n.name}</small></div>` : ""}
        <div class="to">${c ? p(`إلى: ${c}`, `To: ${c}`) : p("بطاقة تهنئة", "Greeting card")}</div>
        <h2>${o}${c ? h` <span>${p(`يا ${c}`, c)}</span>` : ""}</h2><p class="msg">${l}</p>
        ${m(t.personal, !0) ? h`<label class="nm">${S("user", 20)}<input .value=${this.name} maxlength="30" placeholder=${x(t.name_placeholder, p("اكتب اسم الشخص اللي تبي تهنّيه", "Who is this card for?"))} @input=${(k) => this.name = k.target.value} /></label>` : ""}
        ${i ? h`<div class="gift">${this.opened ? h`<button class="code" @click=${() => {
      var k;
      (k = navigator.clipboard) == null || k.writeText(i), this.copied = "code";
    }}><small>${x(t.gift_text, p("خصم خاص لك ولمن تحب", "A special discount for you"))}</small><b>${i}</b><small>${this.copied === "code" ? p("تم النسخ ✓", "Copied ✓") : p("اضغط للنسخ", "Tap to copy")}</small></button>` : h`<button class="gbtn" @click=${() => this.opened = !0}>${S("gift", 22)} ${x(t.gift_label, p("افتح هديتك 🎁", "Open your gift 🎁"))}</button>`}</div>` : ""}
        <div class="row">${m(t.share, !0) ? h`<a class="btn wa" target="_blank" rel="noopener" href=${`https://wa.me/?text=${encodeURIComponent(w)}`}>${S("whatsapp", 18)} ${p("أرسلها واتساب", "Send on WhatsApp")}</a>` : ""}
          ${m(t.copy_link, !0) ? h`<button class="btn ghost" @click=${() => {
      var k;
      (k = navigator.clipboard) == null || k.writeText(w), this.copied = "link";
    }}>${this.copied === "link" ? p("تم النسخ ✓", "Copied ✓") : p("انسخ البطاقة", "Copy card")}</button>` : ""}</div>
        <div class="sg">— ${f}</div>
      </div></div>`, {}, "", "", !1);
  }
};
I.styles = [A.base, U`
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
let $ = I;
G([
  F()
], $.prototype, "name");
G([
  F()
], $.prototype, "opened");
G([
  F()
], $.prototype, "copied");
typeof $ < "u" && $.registerSallaComponent("salla-hilal-greeting");
export {
  $ as default
};
