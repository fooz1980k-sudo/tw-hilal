import { LitElement as nt, nothing as E, html as l, css as X } from "lit";
import { property as it, state as B } from "lit/decorators.js";
const y = () => window.salla ?? window.Salla, I = async () => {
  var t, e;
  try {
    await ((e = (t = y()) == null ? void 0 : t.onReady) == null ? void 0 : e.call(t));
  } catch {
  }
}, Q = () => {
  var t, e, a, n, r;
  try {
    const o = ((e = (t = y()) == null ? void 0 : t.lang) == null ? void 0 : e.locale) ?? ((r = (n = (a = y()) == null ? void 0 : a.config) == null ? void 0 : n.get) == null ? void 0 : r.call(n, "user.language_code"));
    if (typeof o == "string" && o) return o.slice(0, 2);
  } catch {
  }
  return (document.documentElement.lang || "ar").slice(0, 2);
}, V = () => Q() === "en", m = (t, e) => V() ? e : t, _ = (t, e = "") => {
  if (t == null) return e;
  if (typeof t == "string") {
    const a = t.trim();
    if (a.startsWith("{") && a.endsWith("}"))
      try {
        return _(JSON.parse(a), e);
      } catch {
      }
    return a || e;
  }
  if (typeof t == "number" || typeof t == "boolean") return String(t);
  if (typeof t == "object") {
    const a = t, n = a[Q()] ?? a.ar ?? a.en ?? Object.values(a).find((r) => typeof r == "string" && r);
    return typeof n == "string" && n.trim() ? n : e;
  }
  return e;
}, b = (t, e = "") => {
  const a = Array.isArray(t) ? t[0] : t, n = typeof a == "object" && a ? a.value : a;
  return n == null || n === "" ? e : String(n);
}, h = (t, e = 0) => {
  const a = Number(t);
  return t === "" || t == null || !Number.isFinite(a) ? e : a;
}, g = (t, e = !1) => t == null || t === "" ? e : t === !0 || t === "true" || t === 1 || t === "1", v = (t) => {
  const e = typeof t == "object" && t ? t.amount : t, a = Number(e);
  return Number.isFinite(a) ? a : 0;
}, ot = (t) => {
  if (!t) return null;
  const e = typeof t == "number" ? t < 1e12 ? t * 1e3 : t : Date.parse(String(t).replace(" ", "T"));
  return Number.isFinite(e) && e > Date.now() ? e : null;
};
function Z(t) {
  var s, i, d, f, u, x, C, q, L;
  const e = v(t == null ? void 0 : t.sale_price), a = v((t == null ? void 0 : t.regular_price) ?? (t == null ? void 0 : t.price)), n = e && e < a ? e : v(t == null ? void 0 : t.price) || a, r = Math.max(v(t == null ? void 0 : t.regular_price), v(t == null ? void 0 : t.price), n), o = (Array.isArray(t == null ? void 0 : t.images) ? t.images : []).map((N) => String((N == null ? void 0 : N.url) ?? N ?? "")).filter(Boolean), c = (t == null ? void 0 : t.sold_quantity) ?? (t == null ? void 0 : t.sold);
  return {
    id: Number(t == null ? void 0 : t.id),
    name: String((t == null ? void 0 : t.name) ?? ""),
    url: String((t == null ? void 0 : t.url) ?? "#"),
    image: String(((s = t == null ? void 0 : t.image) == null ? void 0 : s.url) ?? (t == null ? void 0 : t.main_image) ?? (t == null ? void 0 : t.thumbnail) ?? o[0] ?? ""),
    images: o,
    price: n,
    regular: r,
    discount: r > n ? Math.round((1 - n / r) * 100) : 0,
    rating: v(((i = t == null ? void 0 : t.rating) == null ? void 0 : i.stars) ?? ((d = t == null ? void 0 : t.rating) == null ? void 0 : d.rate) ?? (t == null ? void 0 : t.rating)),
    ratingCount: v((f = t == null ? void 0 : t.rating) == null ? void 0 : f.count),
    qty: (t == null ? void 0 : t.quantity) == null || t != null && t.unlimited_quantity ? null : v(t == null ? void 0 : t.quantity),
    available: (t == null ? void 0 : t.is_available) !== !1 && (t == null ? void 0 : t.status) !== "out" && !((t == null ? void 0 : t.quantity) === 0 && !(t != null && t.unlimited_quantity)),
    sold: c == null || c === "" || !Number.isFinite(Number(c)) ? null : Number(c),
    endsAt: ot((t == null ? void 0 : t.discount_ends) ?? (t == null ? void 0 : t.sale_end) ?? (t == null ? void 0 : t.discount_end)),
    category: String(((u = t == null ? void 0 : t.category) == null ? void 0 : u.name) ?? ((C = (x = t == null ? void 0 : t.categories) == null ? void 0 : x[0]) == null ? void 0 : C.name) ?? ""),
    brand: String(((q = t == null ? void 0 : t.brand) == null ? void 0 : q.name) ?? ""),
    promo: String(((L = t == null ? void 0 : t.promotion) == null ? void 0 : L.title) ?? (t == null ? void 0 : t.promotion_title) ?? "")
  };
}
const st = (t) => (Array.isArray(t) ? t : []).map((e) => Number(typeof e == "object" && e ? e.value : e)).filter((e) => Number.isFinite(e) && e > 0), A = /* @__PURE__ */ new Map();
async function ct(t) {
  var n, r, o;
  const e = (n = y()) == null ? void 0 : n.product;
  if (!e) return null;
  const a = e.getDetails ? e.getDetails.bind(e) : (o = (r = e.api) == null ? void 0 : r.getDetails) == null ? void 0 : o.bind(e.api);
  if (!a) return null;
  try {
    const c = await a(t, ["images", "sold_quantity", "category"]), s = Z((c == null ? void 0 : c.data) ?? c);
    return s.name ? s : null;
  } catch {
    return null;
  }
}
async function dt(t) {
  await I();
  const e = "ids:" + t.join(",");
  return A.has(e) || A.set(e, Promise.all(t.map(ct)).then((a) => a.filter((n) => !!n))), A.get(e);
}
async function W(t, e = [], a = 12) {
  await I();
  const n = `src:${t}:${e.join(",")}:${a}`;
  return A.has(n) || A.set(n, (async () => {
    var c, s, i, d;
    const r = (c = y()) == null ? void 0 : c.product, o = r != null && r.fetch ? r.fetch.bind(r) : (i = (s = r == null ? void 0 : r.api) == null ? void 0 : s.fetch) == null ? void 0 : i.bind(r.api);
    if (!o) return [];
    try {
      const f = { source: t, per_page: a };
      e.length && (f.source_value = e);
      const u = await o(f);
      return (Array.isArray(u == null ? void 0 : u.data) ? u.data : Array.isArray(u) ? u : ((d = u == null ? void 0 : u.data) == null ? void 0 : d.products) ?? []).map(Z).filter((C) => C.name).slice(0, a);
    } catch {
      return [];
    }
  })()), A.get(n);
}
async function lt(t, e = "best_selling", a = 12) {
  const n = st(t);
  if (n.length) return { items: (await dt(n)).slice(0, a), auto: !1 };
  let r = await W(e, [], a);
  return !r.length && e !== "latest" && (r = await W("latest", [], a)), { items: r, auto: !0 };
}
const M = (t) => {
  var e, a;
  try {
    const n = (a = (e = y()) == null ? void 0 : e.money) == null ? void 0 : a.call(e, t);
    if (n) return String(n);
  } catch {
  }
  return `${Math.round(t * 100) / 100} ${m("ر.س", "SAR")}`;
};
async function ft(t, e = 1, a) {
  var n, r, o;
  await I();
  try {
    return await ((o = (r = (n = y()) == null ? void 0 : n.cart) == null ? void 0 : r.addItem) == null ? void 0 : o.call(r, a ? { id: t, quantity: e, notes: a } : { id: t, quantity: e })), !0;
  } catch {
    return !1;
  }
}
function ut(t, e = !0) {
  var a, n, r;
  try {
    (r = e ? (a = y()) == null ? void 0 : a.success : (n = y()) == null ? void 0 : n.error) == null || r(t);
  } catch {
  }
}
const ht = (t, e) => {
  var a, n, r;
  try {
    (r = (n = (a = y()) == null ? void 0 : a.event) == null ? void 0 : n.on) == null || r.call(n, t, e);
  } catch {
  }
}, z = "tw_smart_mem_v1", Y = () => ({ first: Date.now(), last: 0, visits: 0, srcFirst: "", srcLast: "", seen: {}, carted: [], prices: [], tags: {}, answers: {}, avail: {}, dismissed: {} });
function S() {
  try {
    return { ...Y(), ...JSON.parse(localStorage.getItem(z) || "{}") };
  } catch {
    return Y();
  }
}
function gt(t) {
  try {
    localStorage.setItem(z, JSON.stringify(t));
  } catch {
  }
}
function R(t) {
  const e = S();
  return t(e), gt(e), e;
}
function pt() {
  let t = !1;
  try {
    t = !sessionStorage.getItem(z), sessionStorage.setItem(z, "1");
  } catch {
  }
  return t ? R((e) => {
    e.visits += 1, e.last = Date.now();
  }) : S();
}
const F = (t, e = 1) => R((a) => {
  a.seen[t.id] = (a.seen[t.id] || 0) + e, a.prices = [...a.prices.slice(-29), t.price], t.category && (a.tags[t.category] = (a.tags[t.category] || 0) + e);
});
function mt() {
  const t = [...S().prices].sort((e, a) => e - a);
  return t.length >= 3 ? t[Math.floor(t.length / 2)] : 0;
}
function bt(t, e = S()) {
  let a = (e.seen[t.id] || 0) * 2 + (e.carted.includes(t.id) ? 4 : 0) + (t.category && e.tags[t.category] || 0);
  const n = mt();
  return n && (a += Math.max(0, 2 - Math.abs(t.price - n) / n * 2)), a;
}
const yt = (t, e = !0) => {
  if (!e) return t;
  const a = S();
  return t.map((n, r) => ({ p: n, i: r, s: bt(n, a) })).sort((n, r) => r.s - n.s || n.i - r.i).map((n) => n.p);
};
let H = !1;
function xt() {
  H || (H = !0, ht("cart::item.added", (t) => {
    var a;
    const e = Number(((a = t == null ? void 0 : t.data) == null ? void 0 : a.product_id) ?? 0);
    e && R((n) => {
      n.carted.includes(e) || (n.carted = [...n.carted.slice(-40), e]);
    });
  }));
}
const wt = () => {
  const t = innerWidth, e = navigator.userAgent;
  return /iPad|Tablet/i.test(e) || t >= 700 && t < 1024 && "ontouchstart" in window ? "tablet" : /Mobi|Android|iPhone/i.test(e) || t < 700 ? "mobile" : "desktop";
}, tt = () => {
  try {
    return window.top !== window.self || /[?&](preview|edit_mode|theme_preview)=/.test(location.search);
  } catch {
    return !0;
  }
}, vt = () => {
  const t = new URLSearchParams(location.search).get("tw_date"), e = t ? /* @__PURE__ */ new Date(t + "T12:00:00") : null;
  return e && !isNaN(+e) ? e : /* @__PURE__ */ new Date();
};
var _t = Object.defineProperty, kt = (t, e, a, n) => {
  for (var r = void 0, o = t.length - 1, c; o >= 0; o--)
    (c = t[o]) && (r = c(e, a, r) || r);
  return r && _t(e, a, r), r;
};
const $t = { tajawal: "Tajawal", cairo: "Cairo", almarai: "Almarai", plex: "IBM Plex Sans Arabic", messiri: "El Messiri", readex: "Readex Pro", kufi: "Noto Kufi Arabic", amiri: "Amiri", rubik: "Rubik" }, U = /* @__PURE__ */ new Set();
function At(t) {
  const e = $t[t];
  if (!e || U.has(e)) return e;
  U.add(e);
  const a = document.createElement("link");
  return a.rel = "stylesheet", a.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(e)}:wght@400;500;700;800&display=swap`, document.head.appendChild(a), e;
}
const jt = { narrow: "960px", normal: "1240px", wide: "1440px", full: "100%" }, Dt = ["none", "0 6px 18px -12px #0003", "0 14px 34px -20px #0004", "0 22px 50px -26px #0005", "0 30px 70px -30px #0007", "0 40px 90px -30px #0009"], T = class T extends nt {
  get c() {
    return this.config ?? {};
  }
  connectedCallback() {
    super.connectedCallback(), xt(), pt();
  }
  firstUpdated() {
    if (!("IntersectionObserver" in window)) {
      this.setAttribute("in", "");
      return;
    }
    this.io = new IntersectionObserver((e) => {
      var a;
      e.some((n) => n.isIntersecting) && (this.setAttribute("in", ""), (a = this.io) == null || a.disconnect());
    }, { threshold: 0.12 }), this.io.observe(this);
  }
  disconnectedCallback() {
    var e;
    super.disconnectedCallback(), (e = this.io) == null || e.disconnect();
  }
  /** Hidden by the merchant's device rule? */
  hiddenNow() {
    const e = this.c, a = wt();
    return !!(g(e.s_hide_mobile) && a === "mobile" || g(e.s_hide_desktop) && a !== "mobile");
  }
  vars(e = "") {
    const a = this.c, n = [], r = (c, s) => {
      s !== "" && s != null && n.push(`${c}:${s}`);
    };
    g(a.s_custom_colors) && (r("--a", a.s_accent || ""), r("--a2", a.s_accent2 || ""), r("--bgc", a.s_bg || ""), r("--fgc", a.s_text || ""), r("--cardc", a.s_card || "")), r("--r", `${h(a.s_radius, 22)}px`), r("--gap", `${h(a.s_gap, 18)}px`), r("--ts", `${h(a.s_title_size, 38)}px`), r("--fs", `${h(a.s_text_size, 16)}px`), r("--pt", `${h(a.s_pad_top, 56)}px`), r("--pb", `${h(a.s_pad_bottom, 56)}px`), r("--maxw", jt[b(a.s_width, "normal")] ?? "1240px"), r("--sh", Dt[Math.max(0, Math.min(5, h(a.s_shadow, 2)))]), r("--ms", `${h(a.s_anim_ms, 700)}ms`), r("--ov", String(h(a.s_overlay, 45) / 100)), a.s_bg_image && r("--bgimg", `url("${String(a.s_bg_image)}")`);
    const o = At(b(a.s_font, "inherit"));
    return o && r("font-family", `'${o}', inherit`), n.join(";") + (e ? ";" + e : "");
  }
  cls() {
    const e = this.c;
    return [
      "sec",
      `th-${b(e.s_theme, "auto")}`,
      `al-${b(e.s_align, "start")}`,
      `an-${b(e.s_anim, "rise")}`,
      `pt-${b(e.s_pattern, "none")}`,
      `bs-${b(e.s_btn_style, "pill")}`,
      g(e.s_border) ? "bordered" : "",
      g(e.s_stagger, !0) ? "stagger" : "",
      e.s_bg_image ? "has-img" : ""
    ].join(" ");
  }
  /** Section shell with the optional eyebrow, title and subtitle the merchant set (defaults are smart, in both languages). */
  shell(e, a = {}, n = "", r = "", o = !0) {
    if (this.hiddenNow()) return E;
    const c = this.c, s = _(c.eyebrow, a.eyebrow ?? ""), i = _(c.title, a.title ?? ""), d = _(c.subtitle, a.sub ?? ""), f = o && g(c.s_show_head, !0) && (s || i || d);
    return l`<section class="${this.cls()} ${n}" style=${this.vars(r)} id=${String(c.s_anchor || "") || E}>
      <div class="wrap">${f ? l`<header class="head">${s ? l`<span class="eyebrow">${s}</span>` : ""}${i ? l`<h2 class="title">${i}</h2>` : ""}${d ? l`<p class="sub">${d}</p>` : ""}</header>` : ""}
      ${e}</div></section>`;
  }
  /** Setup hints for the merchant, shown only inside Salla's theme editor preview, never to shoppers. */
  hints(e) {
    const a = e.filter(Boolean);
    return !a.length || !tt() || !g(this.c.s_hints, !0) ? "" : l`<aside class="hints" role="note"><b>💡 ${m("مساعد الإعداد (يظهر لك فقط)", "Setup assistant (only you see this)")}</b><ul>${a.map((n) => l`<li>${n}</li>`)}</ul></aside>`;
  }
  card(e, a = {}) {
    var n;
    return l`<article class="pc ${e.available ? "" : "oos"}">
      <a class="ph" href=${e.url} @click=${() => F(e)}><img src=${e.image} alt=${e.name} loading="lazy" />${(n = a.badges) != null && n.length ? l`<span class="badges">${a.badges}</span>` : ""}</a>
      <div class="pb"><a class="pn" href=${e.url} @click=${() => F(e)}>${e.name}</a>
        <div class="pr"><b>${M(e.price)}</b>${e.regular > e.price ? l`<s>${M(e.regular)}</s>` : ""}</div>
        ${a.rating !== !1 && e.rating > 0 ? l`<div class="rt">★ ${e.rating.toFixed(1)}${e.ratingCount ? l` <small>(${e.ratingCount})</small>` : ""}</div>` : ""}
        ${a.extra ?? ""}
        ${a.quick !== !1 ? l`<button class="btn sm" ?disabled=${!e.available} @click=${() => this.add(e)}>${e.available ? m("أضف للسلة", "Add to cart") : m("نفدت الكمية", "Sold out")}</button>` : ""}
      </div></article>`;
  }
  async add(e, a = 1, n) {
    F(e, 3), await ft(e.id, a, n) ? ut(m("تمت الإضافة للسلة", "Added to cart")) : location.href = e.url;
  }
};
T.base = X`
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
let j = T;
kt([
  it({ type: Object })
], j.prototype, "config");
const k = {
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
}, D = 864e5, p = (t, e, a) => new Date(t, e - 1, a, 0, 0, 0), w = (t, e) => new Date(t.getFullYear(), t.getMonth(), t.getDate() + e);
let J = null;
function St(t) {
  try {
    J ?? (J = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn", { day: "numeric", month: "numeric", year: "numeric" }));
    const e = Object.fromEntries(J.formatToParts(t).map((a) => [a.type, a.value]));
    return { y: parseInt(e.year), m: parseInt(e.month), d: parseInt(e.day) };
  } catch {
    return { y: 0, m: 0, d: 0 };
  }
}
function Ct(t, e, a, n) {
  const r = [];
  for (let o = 0; o <= n; o++) {
    const c = w(a, o), s = St(c);
    s.m === t && s.d === e && (r.push(c), o += 300);
  }
  return r;
}
function Nt(t) {
  const e = p(t, 11, 30);
  for (; e.getDay() !== 5; ) e.setDate(e.getDate() - 1);
  return e;
}
function zt(t, e, a = 27, n = "before") {
  const r = p(t, e, Math.min(a, new Date(t, e, 0).getDate()));
  if (n !== "none") for (; r.getDay() === 5 || r.getDay() === 6; ) r.setDate(r.getDate() + (n === "before" ? -1 : 1));
  return r;
}
function Ft(t, e = {}) {
  const a = w(t, -40), n = 440, r = [], o = (i, d, f, u) => Ct(d, f, a, n).forEach((x) => r.push({ id: i, start: x, end: w(x, u) }));
  o("ramadan", 9, 1, 29), o("eid_fitr", 10, 1, 3), o("hajj", 12, 1, 7), o("arafah", 12, 9, 0), o("eid_adha", 12, 10, 3), o("hijri_new_year", 1, 1, 0);
  for (const i of [t.getFullYear() - 1, t.getFullYear(), t.getFullYear() + 1]) {
    r.push({ id: "founding", start: p(i, 2, 22), end: p(i, 2, 22) }), r.push({ id: "national", start: p(i, 9, 23), end: p(i, 9, 23) }), r.push({ id: "mothers", start: p(i, 3, 21), end: p(i, 3, 21) });
    const d = Nt(i);
    r.push({ id: "white_friday", start: w(d, -(e.whiteFridayDays ?? 7)), end: w(d, 3) }), r.push({ id: "summer", start: p(i, 6, 15), end: p(i, 8, 31) }), r.push({ id: "winter", start: p(i, 12, 1), end: p(i + 1, 2, 28) });
    for (let f = 1; f <= 12; f++) {
      const u = zt(i, f, e.payDay ?? 27, e.payShift ?? "before");
      r.push({ id: "payday", start: u, end: w(u, 3) });
      const x = p(i, f, 10);
      r.push({ id: "citizen", start: x, end: w(x, 1) });
    }
  }
  if (e.school) {
    const i = /* @__PURE__ */ new Date(e.school + "T00:00:00");
    isNaN(+i) || r.push({ id: "back_to_school", start: w(i, -14), end: i });
  }
  for (const i of r.filter((d) => d.id === "ramadan")) {
    const d = r.find((f) => f.id === "eid_fitr" && +f.start > +i.start && +f.start - +i.start < 32 * D);
    d && (i.end = w(d.start, -1));
  }
  const c = +a, s = +a + n * D;
  return r.filter((i) => +i.end >= c && +i.start <= s).sort((i, d) => +i.start - +d.start);
}
const K = (t) => +t + D - 1;
function G(t, e, a = {}) {
  const n = Ft(t, a).filter((s) => !e || e.includes(s.id)), r = +t, o = n.filter((s) => r >= +s.start && r <= K(s.end)).sort((s, i) => k[i.id].pri - k[s.id].pri), c = n.filter((s) => +s.start > r);
  return {
    active: o,
    next: c,
    phase: (s) => r < +s.start ? "soon" : K(s.end) - r < 2 * D && +s.end > +s.start ? "last" : "on",
    dayOf: (s) => Math.floor((r - +s.start) / D) + 1
  };
}
const Et = ["ramadan", "eid_fitr", "hajj", "arafah", "eid_adha", "hijri_new_year", "founding", "national", "white_friday", "payday", "citizen", "mothers", "back_to_school", "summer", "winter"], Mt = ["citizen", "summer", "winter", "hijri_new_year"], et = (t) => Et.filter((e) => g(t[`o_${e}`], !Mt.includes(e))), at = (t) => ({ payDay: h(t.pay_day, 27), payShift: b(t.pay_shift, "before"), school: String(t.school_date || "").slice(0, 10), whiteFridayDays: h(t.wf_days, 7) }), rt = (t) => {
  const e = String(t.preview_date || "").slice(0, 10);
  if (e && (tt() || window.__twDemo)) {
    const a = /* @__PURE__ */ new Date(e + "T12:00:00");
    if (!isNaN(+a)) return a;
  }
  return vt();
};
function Gt(t) {
  const e = rt(t), a = et(t), n = at(t), r = G(e, a, n), o = b(t.override, "auto");
  if (o === "none") return { w: null, phase: "on", day: 0, left: 0, at: e };
  if (o !== "auto") {
    const i = G(e, [o], n), d = i.active[0] ?? i.next[0] ?? null;
    return { w: d, phase: d ? i.phase(d) : "on", day: d ? i.dayOf(d) : 0, left: d ? Math.ceil((+d.start - +e) / 864e5) : 0, at: e };
  }
  if (r.active[0]) return { w: r.active[0], phase: r.phase(r.active[0]), day: r.dayOf(r.active[0]), left: 0, at: e };
  const c = h(t.lead_days, 14), s = r.next.find((i) => (+i.start - +e) / 864e5 <= (k[i.id].pri >= 8 ? c : Math.min(c, 5)));
  return s ? { w: s, phase: "soon", day: 0, left: Math.ceil((+s.start - +e) / 864e5), at: e } : { w: null, phase: "on", day: 0, left: 0, at: e };
}
const Bt = {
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
function It(t) {
  const e = Gt(t);
  if (e.w) return { w: e.w, id: e.w.id, phase: e.phase, left: e.left, at: e.at };
  const a = rt(t), n = G(a, et(t), at(t)), r = n.next.find((o) => k[o.id].pri >= 5) ?? n.next[0] ?? null;
  return { w: r, id: (r == null ? void 0 : r.id) ?? null, phase: "soon", left: r ? Math.ceil((+r.start - +a) / 864e5) : 0, at: a };
}
function Rt(t) {
  if (!t.id) return { title: "", sub: "", cta: "", name: "", emoji: "✨" };
  const e = V(), a = Bt[t.id], n = t.phase === "soon" ? a.soon : a.on;
  return { title: n[e ? 2 : 0], sub: n[e ? 3 : 1], cta: a.cta[e ? 1 : 0], name: k[t.id][e ? "en" : "ar"], emoji: k[t.id].emoji };
}
function Ot(t, e) {
  return g(t.custom_palette) ? [String(t.color1 || "#1d1640"), String(t.color2 || "#e7c27a"), String(t.color3 || "#f6efe0")] : e.id ? k[e.id].pal : ["#1d1640", "#e7c27a", "#f6efe0"];
}
var Tt = Object.defineProperty, O = (t, e, a, n) => {
  for (var r = void 0, o = t.length - 1, c; o >= 0; o--)
    (c = t[o]) && (r = c(e, a, r) || r);
  return r && Tt(e, a, r), r;
};
const P = class P extends j {
  constructor() {
    super(...arguments), this.prods = [], this.tab = "all", this.loaded = !1;
  }
  willUpdate(e) {
    e.has("config") && lt(this.c.products, b(this.c.auto_source, "offers"), h(this.c.limit, 8)).then((a) => {
      this.prods = yt(a.items.filter((n) => !g(this.c.hide_oos, !0) || n.available), g(this.c.personalize, !0)), this.loaded = !0;
    });
  }
  render() {
    const e = this.c, a = It(e), n = Rt(a), r = Ot(e, a);
    if (!this.loaded) return this.shell(l`<div class="skel"></div>`);
    if (!this.prods.length) return this.hints([m("لا توجد منتجات مخفّضة الآن؛ اختر منتجات يدوياً أو غيّر المصدر التلقائي.", "No discounted products now; pick products or change the source.")]) || E;
    let o = [...this.prods];
    this.tab === "disc" && o.sort((i, d) => d.regular - d.price - (i.regular - i.price)), this.tab === "cheap" && o.sort((i, d) => i.price - d.price), o = o.slice(0, h(e.limit, 8));
    const c = b(e.layout, "grid"), s = _(e.ribbon);
    return this.shell(l`<div style=${`--o1:${r[0]};--o2:${r[1]}`}>
      ${g(e.tabs, !0) ? l`<div class="tabs">${[["all", m("الكل", "All")], ["disc", m("الأكبر خصماً", "Biggest discount")], ["cheap", m("الأقل سعراً", "Lowest price")]].map(([i, d]) => l`<button class="chip ${this.tab === i ? "on" : ""}" @click=${() => this.tab = i}>${d}</button>`)}</div>` : ""}
      <div class=${c === "rail" ? "rail" : "grid"} style=${`--cols:${h(e.cols, 4)};--mcols:${h(e.mcols, 2)}`}>${o.map((i) => l`<div style="position:relative;overflow:hidden;border-radius:var(--r)">${s && i.discount ? l`<span class="rib" style="position:absolute;top:14px;inset-inline-end:-38px;transform:rotate(${document.documentElement.dir === "ltr" ? 45 : -45}deg);background:var(--o1);color:var(--o2);font-size:10.5px;font-weight:800;padding:4px 44px;z-index:2">${s}</span>` : ""}
        ${this.card(i, { quick: g(e.quick_add, !0), badges: i.discount ? [l`<span class="bdg">-${i.discount}%</span>`] : [], extra: g(e.show_saving, !0) && i.regular > i.price ? l`<span class="save">${m("وفّرت", "You save")} ${M(i.regular - i.price)}</span>` : "" })}</div>`)}</div>
      ${_(e.button) ? l`<div class="more"><a class="btn" href=${String(e.link || "/")}>${_(e.button)}</a></div>` : ""}
    </div>`, { eyebrow: _(e.eyebrow) || (n.name ? `${n.emoji} ${m(`عروض ${n.name}`, `${n.name} offers`)}` : m("عروض المواسم", "Seasonal offers")), title: m("مختارات المناسبة", "Occasion picks") });
  }
};
P.styles = [j.base, X`
    .rb { display: inline-flex; align-items: center; gap: 8px; padding: 6px 14px; border-radius: 999px; background: var(--o1); color: var(--o2); font-weight: 800; font-size: 13px; margin-bottom: 10px; }
    .tabs { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 16px; }
    .pc .rib { position: absolute; top: 12px; inset-inline-end: -34px; transform: rotate(45deg); background: var(--o1); color: var(--o2); font-size: 10.5px; font-weight: 800; padding: 4px 40px; z-index: 1; }
    :host-context([dir=rtl]) .pc .rib { transform: rotate(-45deg); }
    .save { font-size: 12.5px; font-weight: 700; color: #15803d; }
    .more { text-align: center; margin-top: 22px; }
  `];
let $ = P;
O([
  B()
], $.prototype, "prods");
O([
  B()
], $.prototype, "tab");
O([
  B()
], $.prototype, "loaded");
typeof $ < "u" && $.registerSallaComponent("salla-hilal-offers");
export {
  $ as default
};
