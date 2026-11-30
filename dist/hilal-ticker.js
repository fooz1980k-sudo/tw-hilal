import { LitElement as Z, nothing as j, html as p, css as q, svg as d } from "lit";
import { property as tt, state as E } from "lit/decorators.js";
const x = () => window.salla ?? window.Salla, et = async () => {
  var a, t;
  try {
    await ((t = (a = x()) == null ? void 0 : a.onReady) == null ? void 0 : t.call(a));
  } catch {
  }
}, U = () => {
  var a, t, e, n, r;
  try {
    const i = ((t = (a = x()) == null ? void 0 : a.lang) == null ? void 0 : t.locale) ?? ((r = (n = (e = x()) == null ? void 0 : e.config) == null ? void 0 : n.get) == null ? void 0 : r.call(n, "user.language_code"));
    if (typeof i == "string" && i) return i.slice(0, 2);
  } catch {
  }
  return (document.documentElement.lang || "ar").slice(0, 2);
}, V = () => U() === "en", y = (a, t) => V() ? t : a, k = (a, t = "") => {
  if (a == null) return t;
  if (typeof a == "string") {
    const e = a.trim();
    if (e.startsWith("{") && e.endsWith("}"))
      try {
        return k(JSON.parse(e), t);
      } catch {
      }
    return e || t;
  }
  if (typeof a == "number" || typeof a == "boolean") return String(a);
  if (typeof a == "object") {
    const e = a, n = e[U()] ?? e.ar ?? e.en ?? Object.values(e).find((r) => typeof r == "string" && r);
    return typeof n == "string" && n.trim() ? n : t;
  }
  return t;
}, u = (a, t = "") => {
  const e = Array.isArray(a) ? a[0] : a, n = typeof e == "object" && e ? e.value : e;
  return n == null || n === "" ? t : String(n);
}, h = (a, t = 0) => {
  const e = Number(a);
  return a === "" || a == null || !Number.isFinite(e) ? t : e;
}, m = (a, t = !1) => a == null || a === "" ? t : a === !0 || a === "true" || a === 1 || a === "1", at = (a) => Array.isArray(a) ? a : [], B = (a) => {
  var t, e;
  try {
    const n = (e = (t = x()) == null ? void 0 : t.money) == null ? void 0 : e.call(t, a);
    if (n) return String(n);
  } catch {
  }
  return `${Math.round(a * 100) / 100} ${y("ر.س", "SAR")}`;
};
async function rt(a, t = 1, e) {
  var n, r, i;
  await et();
  try {
    return await ((i = (r = (n = x()) == null ? void 0 : n.cart) == null ? void 0 : r.addItem) == null ? void 0 : i.call(r, e ? { id: a, quantity: t, notes: e } : { id: a, quantity: t })), !0;
  } catch {
    return !1;
  }
}
function nt(a, t = !0) {
  var e, n, r;
  try {
    (r = t ? (e = x()) == null ? void 0 : e.success : (n = x()) == null ? void 0 : n.error) == null || r(a);
  } catch {
  }
}
const it = (a, t) => {
  var e, n, r;
  try {
    (r = (n = (e = x()) == null ? void 0 : e.event) == null ? void 0 : n.on) == null || r.call(n, a, t);
  } catch {
  }
}, D = "tw_smart_mem_v1", R = () => ({ first: Date.now(), last: 0, visits: 0, srcFirst: "", srcLast: "", seen: {}, carted: [], prices: [], tags: {}, answers: {}, avail: {}, dismissed: {} });
function F() {
  try {
    return { ...R(), ...JSON.parse(localStorage.getItem(D) || "{}") };
  } catch {
    return R();
  }
}
function ot(a) {
  try {
    localStorage.setItem(D, JSON.stringify(a));
  } catch {
  }
}
function z(a) {
  const t = F();
  return a(t), ot(t), t;
}
function st() {
  let a = !1;
  try {
    a = !sessionStorage.getItem(D), sessionStorage.setItem(D, "1");
  } catch {
  }
  return a ? z((t) => {
    t.visits += 1, t.last = Date.now();
  }) : F();
}
const S = (a, t = 1) => z((e) => {
  e.seen[a.id] = (e.seen[a.id] || 0) + t, e.prices = [...e.prices.slice(-29), a.price], a.category && (e.tags[a.category] = (e.tags[a.category] || 0) + t);
});
let O = !1;
function ct() {
  O || (O = !0, it("cart::item.added", (a) => {
    var e;
    const t = Number(((e = a == null ? void 0 : a.data) == null ? void 0 : e.product_id) ?? 0);
    t && z((n) => {
      n.carted.includes(t) || (n.carted = [...n.carted.slice(-40), t]);
    });
  }));
}
const dt = () => {
  const a = innerWidth, t = navigator.userAgent;
  return /iPad|Tablet/i.test(t) || a >= 700 && a < 1024 && "ontouchstart" in window ? "tablet" : /Mobi|Android|iPhone/i.test(t) || a < 700 ? "mobile" : "desktop";
}, J = () => {
  try {
    return window.top !== window.self || /[?&](preview|edit_mode|theme_preview)=/.test(location.search);
  } catch {
    return !0;
  }
}, lt = () => {
  const a = new URLSearchParams(location.search).get("tw_date"), t = a ? /* @__PURE__ */ new Date(a + "T12:00:00") : null;
  return t && !isNaN(+t) ? t : /* @__PURE__ */ new Date();
};
var pt = Object.defineProperty, ht = (a, t, e, n) => {
  for (var r = void 0, i = a.length - 1, c; i >= 0; i--)
    (c = a[i]) && (r = c(t, e, r) || r);
  return r && pt(t, e, r), r;
};
const ft = { tajawal: "Tajawal", cairo: "Cairo", almarai: "Almarai", plex: "IBM Plex Sans Arabic", messiri: "El Messiri", readex: "Readex Pro", kufi: "Noto Kufi Arabic", amiri: "Amiri", rubik: "Rubik" }, L = /* @__PURE__ */ new Set();
function ut(a) {
  const t = ft[a];
  if (!t || L.has(t)) return t;
  L.add(t);
  const e = document.createElement("link");
  return e.rel = "stylesheet", e.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(t)}:wght@400;500;700;800&display=swap`, document.head.appendChild(e), t;
}
const gt = { narrow: "960px", normal: "1240px", wide: "1440px", full: "100%" }, mt = ["none", "0 6px 18px -12px #0003", "0 14px 34px -20px #0004", "0 22px 50px -26px #0005", "0 30px 70px -30px #0007", "0 40px 90px -30px #0009"], G = class G extends Z {
  get c() {
    return this.config ?? {};
  }
  connectedCallback() {
    super.connectedCallback(), ct(), st();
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
    const t = this.c, e = dt();
    return !!(m(t.s_hide_mobile) && e === "mobile" || m(t.s_hide_desktop) && e !== "mobile");
  }
  vars(t = "") {
    const e = this.c, n = [], r = (c, s) => {
      s !== "" && s != null && n.push(`${c}:${s}`);
    };
    m(e.s_custom_colors) && (r("--a", e.s_accent || ""), r("--a2", e.s_accent2 || ""), r("--bgc", e.s_bg || ""), r("--fgc", e.s_text || ""), r("--cardc", e.s_card || "")), r("--r", `${h(e.s_radius, 22)}px`), r("--gap", `${h(e.s_gap, 18)}px`), r("--ts", `${h(e.s_title_size, 38)}px`), r("--fs", `${h(e.s_text_size, 16)}px`), r("--pt", `${h(e.s_pad_top, 56)}px`), r("--pb", `${h(e.s_pad_bottom, 56)}px`), r("--maxw", gt[u(e.s_width, "normal")] ?? "1240px"), r("--sh", mt[Math.max(0, Math.min(5, h(e.s_shadow, 2)))]), r("--ms", `${h(e.s_anim_ms, 700)}ms`), r("--ov", String(h(e.s_overlay, 45) / 100)), e.s_bg_image && r("--bgimg", `url("${String(e.s_bg_image)}")`);
    const i = ut(u(e.s_font, "inherit"));
    return i && r("font-family", `'${i}', inherit`), n.join(";") + (t ? ";" + t : "");
  }
  cls() {
    const t = this.c;
    return [
      "sec",
      `th-${u(t.s_theme, "auto")}`,
      `al-${u(t.s_align, "start")}`,
      `an-${u(t.s_anim, "rise")}`,
      `pt-${u(t.s_pattern, "none")}`,
      `bs-${u(t.s_btn_style, "pill")}`,
      m(t.s_border) ? "bordered" : "",
      m(t.s_stagger, !0) ? "stagger" : "",
      t.s_bg_image ? "has-img" : ""
    ].join(" ");
  }
  /** Section shell with the optional eyebrow, title and subtitle the merchant set (defaults are smart, in both languages). */
  shell(t, e = {}, n = "", r = "", i = !0) {
    if (this.hiddenNow()) return j;
    const c = this.c, s = k(c.eyebrow, e.eyebrow ?? ""), o = k(c.title, e.title ?? ""), l = k(c.subtitle, e.sub ?? ""), g = i && m(c.s_show_head, !0) && (s || o || l);
    return p`<section class="${this.cls()} ${n}" style=${this.vars(r)} id=${String(c.s_anchor || "") || j}>
      <div class="wrap">${g ? p`<header class="head">${s ? p`<span class="eyebrow">${s}</span>` : ""}${o ? p`<h2 class="title">${o}</h2>` : ""}${l ? p`<p class="sub">${l}</p>` : ""}</header>` : ""}
      ${t}</div></section>`;
  }
  /** Setup hints for the merchant, shown only inside Salla's theme editor preview, never to shoppers. */
  hints(t) {
    const e = t.filter(Boolean);
    return !e.length || !J() || !m(this.c.s_hints, !0) ? "" : p`<aside class="hints" role="note"><b>💡 ${y("مساعد الإعداد (يظهر لك فقط)", "Setup assistant (only you see this)")}</b><ul>${e.map((n) => p`<li>${n}</li>`)}</ul></aside>`;
  }
  card(t, e = {}) {
    var n;
    return p`<article class="pc ${t.available ? "" : "oos"}">
      <a class="ph" href=${t.url} @click=${() => S(t)}><img src=${t.image} alt=${t.name} loading="lazy" />${(n = e.badges) != null && n.length ? p`<span class="badges">${e.badges}</span>` : ""}</a>
      <div class="pb"><a class="pn" href=${t.url} @click=${() => S(t)}>${t.name}</a>
        <div class="pr"><b>${B(t.price)}</b>${t.regular > t.price ? p`<s>${B(t.regular)}</s>` : ""}</div>
        ${e.rating !== !1 && t.rating > 0 ? p`<div class="rt">★ ${t.rating.toFixed(1)}${t.ratingCount ? p` <small>(${t.ratingCount})</small>` : ""}</div>` : ""}
        ${e.extra ?? ""}
        ${e.quick !== !1 ? p`<button class="btn sm" ?disabled=${!t.available} @click=${() => this.add(t)}>${t.available ? y("أضف للسلة", "Add to cart") : y("نفدت الكمية", "Sold out")}</button>` : ""}
      </div></article>`;
  }
  async add(t, e = 1, n) {
    S(t, 3), await rt(t.id, e, n) ? nt(y("تمت الإضافة للسلة", "Added to cart")) : location.href = t.url;
  }
};
G.base = q`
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
let $ = G;
ht([
  tt({ type: Object })
], $.prototype, "config");
const P = {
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
function T(a, t = 24) {
  const e = u(a, "check"), n = P[e] ?? P.check;
  return p`<svg class="ic-svg" width=${t} height=${t} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${n}</svg>`;
}
const v = {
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
}, M = 864e5, f = (a, t, e) => new Date(a, t - 1, e, 0, 0, 0), b = (a, t) => new Date(a.getFullYear(), a.getMonth(), a.getDate() + t);
let Y = null;
function bt(a) {
  try {
    Y ?? (Y = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn", { day: "numeric", month: "numeric", year: "numeric" }));
    const t = Object.fromEntries(Y.formatToParts(a).map((e) => [e.type, e.value]));
    return { y: parseInt(t.year), m: parseInt(t.month), d: parseInt(t.day) };
  } catch {
    return { y: 0, m: 0, d: 0 };
  }
}
function yt(a, t, e, n) {
  const r = [];
  for (let i = 0; i <= n; i++) {
    const c = b(e, i), s = bt(c);
    s.m === a && s.d === t && (r.push(c), i += 300);
  }
  return r;
}
function xt(a) {
  const t = f(a, 11, 30);
  for (; t.getDay() !== 5; ) t.setDate(t.getDate() - 1);
  return t;
}
function vt(a, t, e = 27, n = "before") {
  const r = f(a, t, Math.min(e, new Date(a, t, 0).getDate()));
  if (n !== "none") for (; r.getDay() === 5 || r.getDay() === 6; ) r.setDate(r.getDate() + (n === "before" ? -1 : 1));
  return r;
}
function wt(a, t = {}) {
  const e = b(a, -40), n = 440, r = [], i = (o, l, g, A) => yt(l, g, e, n).forEach((_) => r.push({ id: o, start: _, end: b(_, A) }));
  i("ramadan", 9, 1, 29), i("eid_fitr", 10, 1, 3), i("hajj", 12, 1, 7), i("arafah", 12, 9, 0), i("eid_adha", 12, 10, 3), i("hijri_new_year", 1, 1, 0);
  for (const o of [a.getFullYear() - 1, a.getFullYear(), a.getFullYear() + 1]) {
    r.push({ id: "founding", start: f(o, 2, 22), end: f(o, 2, 22) }), r.push({ id: "national", start: f(o, 9, 23), end: f(o, 9, 23) }), r.push({ id: "mothers", start: f(o, 3, 21), end: f(o, 3, 21) });
    const l = xt(o);
    r.push({ id: "white_friday", start: b(l, -(t.whiteFridayDays ?? 7)), end: b(l, 3) }), r.push({ id: "summer", start: f(o, 6, 15), end: f(o, 8, 31) }), r.push({ id: "winter", start: f(o, 12, 1), end: f(o + 1, 2, 28) });
    for (let g = 1; g <= 12; g++) {
      const A = vt(o, g, t.payDay ?? 27, t.payShift ?? "before");
      r.push({ id: "payday", start: A, end: b(A, 3) });
      const _ = f(o, g, 10);
      r.push({ id: "citizen", start: _, end: b(_, 1) });
    }
  }
  if (t.school) {
    const o = /* @__PURE__ */ new Date(t.school + "T00:00:00");
    isNaN(+o) || r.push({ id: "back_to_school", start: b(o, -14), end: o });
  }
  for (const o of r.filter((l) => l.id === "ramadan")) {
    const l = r.find((g) => g.id === "eid_fitr" && +g.start > +o.start && +g.start - +o.start < 32 * M);
    l && (o.end = b(l.start, -1));
  }
  const c = +e, s = +e + n * M;
  return r.filter((o) => +o.end >= c && +o.start <= s).sort((o, l) => +o.start - +l.start);
}
const H = (a) => +a + M - 1;
function C(a, t, e = {}) {
  const n = wt(a, e).filter((s) => !t || t.includes(s.id)), r = +a, i = n.filter((s) => r >= +s.start && r <= H(s.end)).sort((s, o) => v[o.id].pri - v[s.id].pri), c = n.filter((s) => +s.start > r);
  return {
    active: i,
    next: c,
    phase: (s) => r < +s.start ? "soon" : H(s.end) - r < 2 * M && +s.end > +s.start ? "last" : "on",
    dayOf: (s) => Math.floor((r - +s.start) / M) + 1
  };
}
const kt = ["ramadan", "eid_fitr", "hajj", "arafah", "eid_adha", "hijri_new_year", "founding", "national", "white_friday", "payday", "citizen", "mothers", "back_to_school", "summer", "winter"], _t = ["citizen", "summer", "winter", "hijri_new_year"], K = (a) => kt.filter((t) => m(a[`o_${t}`], !_t.includes(t))), X = (a) => ({ payDay: h(a.pay_day, 27), payShift: u(a.pay_shift, "before"), school: String(a.school_date || "").slice(0, 10), whiteFridayDays: h(a.wf_days, 7) }), Q = (a) => {
  const t = String(a.preview_date || "").slice(0, 10);
  if (t && (J() || window.__twDemo)) {
    const e = /* @__PURE__ */ new Date(t + "T12:00:00");
    if (!isNaN(+e)) return e;
  }
  return lt();
};
function $t(a) {
  const t = Q(a), e = K(a), n = X(a), r = C(t, e, n), i = u(a.override, "auto");
  if (i === "none") return { w: null, phase: "on", day: 0, left: 0, at: t };
  if (i !== "auto") {
    const o = C(t, [i], n), l = o.active[0] ?? o.next[0] ?? null;
    return { w: l, phase: l ? o.phase(l) : "on", day: l ? o.dayOf(l) : 0, left: l ? Math.ceil((+l.start - +t) / 864e5) : 0, at: t };
  }
  if (r.active[0]) return { w: r.active[0], phase: r.phase(r.active[0]), day: r.dayOf(r.active[0]), left: 0, at: t };
  const c = h(a.lead_days, 14), s = r.next.find((o) => (+o.start - +t) / 864e5 <= (v[o.id].pri >= 8 ? c : Math.min(c, 5)));
  return s ? { w: s, phase: "soon", day: 0, left: Math.ceil((+s.start - +t) / 864e5), at: t } : { w: null, phase: "on", day: 0, left: 0, at: t };
}
const Mt = {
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
function W(a) {
  const t = $t(a);
  if (t.w) return { w: t.w, id: t.w.id, phase: t.phase, left: t.left, at: t.at };
  const e = Q(a), n = C(e, K(a), X(a)), r = n.next.find((i) => v[i.id].pri >= 5) ?? n.next[0] ?? null;
  return { w: r, id: (r == null ? void 0 : r.id) ?? null, phase: "soon", left: r ? Math.ceil((+r.start - +e) / 864e5) : 0, at: e };
}
function At(a) {
  if (!a.id) return { title: "", sub: "", cta: "", name: "", emoji: "✨" };
  const t = V(), e = Mt[a.id], n = a.phase === "soon" ? e.soon : e.on;
  return { title: n[t ? 2 : 0], sub: n[t ? 3 : 1], cta: e.cta[t ? 1 : 0], name: v[a.id][t ? "en" : "ar"], emoji: v[a.id].emoji };
}
function jt(a, t) {
  return m(a.custom_palette) ? [String(a.color1 || "#1d1640"), String(a.color2 || "#e7c27a"), String(a.color3 || "#f6efe0")] : t.id ? v[t.id].pal : ["#1d1640", "#e7c27a", "#f6efe0"];
}
var Dt = Object.defineProperty, N = (a, t, e, n) => {
  for (var r = void 0, i = a.length - 1, c; i >= 0; i--)
    (c = a[i]) && (r = c(t, e, r) || r);
  return r && Dt(t, e, r), r;
};
const I = class I extends $ {
  constructor() {
    super(...arguments), this.idx = 0, this.closed = !1, this.copied = "";
  }
  disconnectedCallback() {
    super.disconnectedCallback(), clearInterval(this.timer);
  }
  msgs() {
    const t = this.c, e = [];
    if (m(t.auto_line, !0)) {
      const n = W(t), r = At(n);
      n.id && e.push({ ic: "sparkle", text: `${r.emoji} ${r.title}${n.phase === "soon" && n.left > 0 ? y(` · باقي ${n.left} ${n.left > 10 ? "يوم" : "أيام"}`, ` · ${n.left} days to go`) : ""}`, coupon: "", link: "" });
    }
    for (const n of at(t.messages)) k(n.text) && e.push({ ic: n.icon, text: k(n.text), coupon: String(n.coupon || ""), link: String(n.link || "") });
    return e;
  }
  willUpdate(t) {
    if (!t.has("config")) return;
    clearInterval(this.timer);
    const e = F().dismissed["hilal-ticker"];
    this.closed = !!e && Date.now() - e < h(this.c.remember_days, 1) * 864e5 && m(this.c.closable, !0), u(this.c.motion, "marquee") === "rotate" && (this.timer = window.setInterval(() => this.idx = this.idx + 1, h(this.c.rotate_every, 4) * 1e3));
  }
  one(t, e = !1) {
    const n = p`<span class="ic">${T(t.ic, 18)}</span><span>${t.text}</span>${t.coupon ? p`<button class="code" tabindex=${e ? -1 : 0} @click=${(r) => {
      var i;
      r.preventDefault(), (i = navigator.clipboard) == null || i.writeText(t.coupon), this.copied = t.coupon;
    }}>${this.copied === t.coupon ? "✓" : t.coupon}</button>` : ""}`;
    return t.link ? p`<a class="m" href=${t.link} aria-hidden=${e ? "true" : "false"}>${n}</a>` : p`<span class="m" aria-hidden=${e ? "true" : "false"}>${n}</span>`;
  }
  render() {
    const t = this.c, e = this.msgs();
    if (this.closed || this.hiddenNow()) return j;
    if (!e.length) return this.hints([y("أضف رسالة واحدة على الأقل.", "Add at least one message.")]) || j;
    const n = jt(t, W(t)), r = u(t.motion, "marquee"), i = r === "rotate" ? p`<div class="one">${[e[this.idx % e.length]].map((c) => this.one(c))}</div>` : r === "static" ? p`<div class="static">${e.map((c) => this.one(c))}</div>` : p`<div class="vp"><div class="track">${[0, 1, 2, 3].map((c) => e.map((s) => this.one(s, c > 0)))}</div></div>`;
    return p`<div class=${`bar pos-${u(t.position, "static")}`} role="region" aria-label=${y("إعلانات", "Announcements")} style=${this.vars(`--o1:${n[0]};--o2:${n[1]};--o3:${n[2]};--spd:${h(t.speed, 30)}s`)}>${i}
      ${m(t.closable, !0) ? p`<button class="x" aria-label=${y("إغلاق", "Close")} @click=${() => {
      this.closed = !0, z((c) => {
        c.dismissed["hilal-ticker"] = Date.now();
      });
    }}>${T("close", 16)}</button>` : ""}</div>`;
  }
};
I.styles = [$.base, q`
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
let w = I;
N([
  E()
], w.prototype, "idx");
N([
  E()
], w.prototype, "closed");
N([
  E()
], w.prototype, "copied");
typeof w < "u" && w.registerSallaComponent("salla-hilal-ticker");
export {
  w as default
};
