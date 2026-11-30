import { LitElement as rt, nothing as P, html as d, css as B, svg as j } from "lit";
import { property as nt, state as it } from "lit/decorators.js";
const w = () => window.salla ?? window.Salla, G = async () => {
  var t, a;
  try {
    await ((a = (t = w()) == null ? void 0 : t.onReady) == null ? void 0 : a.call(t));
  } catch {
  }
}, K = () => {
  var t, a, e, n, r;
  try {
    const i = ((a = (t = w()) == null ? void 0 : t.lang) == null ? void 0 : a.locale) ?? ((r = (n = (e = w()) == null ? void 0 : e.config) == null ? void 0 : n.get) == null ? void 0 : r.call(n, "user.language_code"));
    if (typeof i == "string" && i) return i.slice(0, 2);
  } catch {
  }
  return (document.documentElement.lang || "ar").slice(0, 2);
}, X = () => K() === "en", y = (t, a) => X() ? a : t, x = (t, a = "") => {
  if (t == null) return a;
  if (typeof t == "string") {
    const e = t.trim();
    if (e.startsWith("{") && e.endsWith("}"))
      try {
        return x(JSON.parse(e), a);
      } catch {
      }
    return e || a;
  }
  if (typeof t == "number" || typeof t == "boolean") return String(t);
  if (typeof t == "object") {
    const e = t, n = e[K()] ?? e.ar ?? e.en ?? Object.values(e).find((r) => typeof r == "string" && r);
    return typeof n == "string" && n.trim() ? n : a;
  }
  return a;
}, b = (t, a = "") => {
  const e = Array.isArray(t) ? t[0] : t, n = typeof e == "object" && e ? e.value : e;
  return n == null || n === "" ? a : String(n);
}, p = (t, a = 0) => {
  const e = Number(t);
  return t === "" || t == null || !Number.isFinite(e) ? a : e;
}, m = (t, a = !1) => t == null || t === "" ? a : t === !0 || t === "true" || t === 1 || t === "1", $ = (t) => {
  const a = typeof t == "object" && t ? t.amount : t, e = Number(a);
  return Number.isFinite(e) ? e : 0;
}, ot = (t) => {
  if (!t) return null;
  const a = typeof t == "number" ? t < 1e12 ? t * 1e3 : t : Date.parse(String(t).replace(" ", "T"));
  return Number.isFinite(a) && a > Date.now() ? a : null;
};
function Q(t) {
  var s, o, l, f, h, u, k, R, L;
  const a = $(t == null ? void 0 : t.sale_price), e = $((t == null ? void 0 : t.regular_price) ?? (t == null ? void 0 : t.price)), n = a && a < e ? a : $(t == null ? void 0 : t.price) || e, r = Math.max($(t == null ? void 0 : t.regular_price), $(t == null ? void 0 : t.price), n), i = (Array.isArray(t == null ? void 0 : t.images) ? t.images : []).map((C) => String((C == null ? void 0 : C.url) ?? C ?? "")).filter(Boolean), c = (t == null ? void 0 : t.sold_quantity) ?? (t == null ? void 0 : t.sold);
  return {
    id: Number(t == null ? void 0 : t.id),
    name: String((t == null ? void 0 : t.name) ?? ""),
    url: String((t == null ? void 0 : t.url) ?? "#"),
    image: String(((s = t == null ? void 0 : t.image) == null ? void 0 : s.url) ?? (t == null ? void 0 : t.main_image) ?? (t == null ? void 0 : t.thumbnail) ?? i[0] ?? ""),
    images: i,
    price: n,
    regular: r,
    discount: r > n ? Math.round((1 - n / r) * 100) : 0,
    rating: $(((o = t == null ? void 0 : t.rating) == null ? void 0 : o.stars) ?? ((l = t == null ? void 0 : t.rating) == null ? void 0 : l.rate) ?? (t == null ? void 0 : t.rating)),
    ratingCount: $((f = t == null ? void 0 : t.rating) == null ? void 0 : f.count),
    qty: (t == null ? void 0 : t.quantity) == null || t != null && t.unlimited_quantity ? null : $(t == null ? void 0 : t.quantity),
    available: (t == null ? void 0 : t.is_available) !== !1 && (t == null ? void 0 : t.status) !== "out" && !((t == null ? void 0 : t.quantity) === 0 && !(t != null && t.unlimited_quantity)),
    sold: c == null || c === "" || !Number.isFinite(Number(c)) ? null : Number(c),
    endsAt: ot((t == null ? void 0 : t.discount_ends) ?? (t == null ? void 0 : t.sale_end) ?? (t == null ? void 0 : t.discount_end)),
    category: String(((h = t == null ? void 0 : t.category) == null ? void 0 : h.name) ?? ((k = (u = t == null ? void 0 : t.categories) == null ? void 0 : u[0]) == null ? void 0 : k.name) ?? ""),
    brand: String(((R = t == null ? void 0 : t.brand) == null ? void 0 : R.name) ?? ""),
    promo: String(((L = t == null ? void 0 : t.promotion) == null ? void 0 : L.title) ?? (t == null ? void 0 : t.promotion_title) ?? "")
  };
}
const st = (t) => (Array.isArray(t) ? t : []).map((a) => Number(typeof a == "object" && a ? a.value : a)).filter((a) => Number.isFinite(a) && a > 0), A = /* @__PURE__ */ new Map();
async function ct(t) {
  var n, r, i;
  const a = (n = w()) == null ? void 0 : n.product;
  if (!a) return null;
  const e = a.getDetails ? a.getDetails.bind(a) : (i = (r = a.api) == null ? void 0 : r.getDetails) == null ? void 0 : i.bind(a.api);
  if (!e) return null;
  try {
    const c = await e(t, ["images", "sold_quantity", "category"]), s = Q((c == null ? void 0 : c.data) ?? c);
    return s.name ? s : null;
  } catch {
    return null;
  }
}
async function lt(t) {
  await G();
  const a = "ids:" + t.join(",");
  return A.has(a) || A.set(a, Promise.all(t.map(ct)).then((e) => e.filter((n) => !!n))), A.get(a);
}
async function q(t, a = [], e = 12) {
  await G();
  const n = `src:${t}:${a.join(",")}:${e}`;
  return A.has(n) || A.set(n, (async () => {
    var c, s, o, l;
    const r = (c = w()) == null ? void 0 : c.product, i = r != null && r.fetch ? r.fetch.bind(r) : (o = (s = r == null ? void 0 : r.api) == null ? void 0 : s.fetch) == null ? void 0 : o.bind(r.api);
    if (!i) return [];
    try {
      const f = { source: t, per_page: e };
      a.length && (f.source_value = a);
      const h = await i(f);
      return (Array.isArray(h == null ? void 0 : h.data) ? h.data : Array.isArray(h) ? h : ((l = h == null ? void 0 : h.data) == null ? void 0 : l.products) ?? []).map(Q).filter((k) => k.name).slice(0, e);
    } catch {
      return [];
    }
  })()), A.get(n);
}
async function dt(t, a = "best_selling", e = 12) {
  const n = st(t);
  if (n.length) return { items: (await lt(n)).slice(0, e), auto: !1 };
  let r = await q(a, [], e);
  return !r.length && a !== "latest" && (r = await q("latest", [], e)), { items: r, auto: !0 };
}
const E = (t) => {
  var a, e;
  try {
    const n = (e = (a = w()) == null ? void 0 : a.money) == null ? void 0 : e.call(a, t);
    if (n) return String(n);
  } catch {
  }
  return `${Math.round(t * 100) / 100} ${y("ر.س", "SAR")}`;
};
async function ft(t, a = 1, e) {
  var n, r, i;
  await G();
  try {
    return await ((i = (r = (n = w()) == null ? void 0 : n.cart) == null ? void 0 : r.addItem) == null ? void 0 : i.call(r, e ? { id: t, quantity: a, notes: e } : { id: t, quantity: a })), !0;
  } catch {
    return !1;
  }
}
function ht(t, a = !0) {
  var e, n, r;
  try {
    (r = a ? (e = w()) == null ? void 0 : e.success : (n = w()) == null ? void 0 : n.error) == null || r(t);
  } catch {
  }
}
const ut = (t, a) => {
  var e, n, r;
  try {
    (r = (n = (e = w()) == null ? void 0 : e.event) == null ? void 0 : n.on) == null || r.call(n, t, a);
  } catch {
  }
}, F = "tw_smart_mem_v1", Y = () => ({ first: Date.now(), last: 0, visits: 0, srcFirst: "", srcLast: "", seen: {}, carted: [], prices: [], tags: {}, answers: {}, avail: {}, dismissed: {} });
function V() {
  try {
    return { ...Y(), ...JSON.parse(localStorage.getItem(F) || "{}") };
  } catch {
    return Y();
  }
}
function pt(t) {
  try {
    localStorage.setItem(F, JSON.stringify(t));
  } catch {
  }
}
function I(t) {
  const a = V();
  return t(a), pt(a), a;
}
function gt() {
  let t = !1;
  try {
    t = !sessionStorage.getItem(F), sessionStorage.setItem(F, "1");
  } catch {
  }
  return t ? I((a) => {
    a.visits += 1, a.last = Date.now();
  }) : V();
}
const N = (t, a = 1) => I((e) => {
  e.seen[t.id] = (e.seen[t.id] || 0) + a, e.prices = [...e.prices.slice(-29), t.price], t.category && (e.tags[t.category] = (e.tags[t.category] || 0) + a);
});
let W = !1;
function mt() {
  W || (W = !0, ut("cart::item.added", (t) => {
    var e;
    const a = Number(((e = t == null ? void 0 : t.data) == null ? void 0 : e.product_id) ?? 0);
    a && I((n) => {
      n.carted.includes(a) || (n.carted = [...n.carted.slice(-40), a]);
    });
  }));
}
const bt = () => {
  const t = innerWidth, a = navigator.userAgent;
  return /iPad|Tablet/i.test(a) || t >= 700 && t < 1024 && "ontouchstart" in window ? "tablet" : /Mobi|Android|iPhone/i.test(a) || t < 700 ? "mobile" : "desktop";
}, Z = () => {
  try {
    return window.top !== window.self || /[?&](preview|edit_mode|theme_preview)=/.test(location.search);
  } catch {
    return !0;
  }
}, yt = () => {
  const t = new URLSearchParams(location.search).get("tw_date"), a = t ? /* @__PURE__ */ new Date(t + "T12:00:00") : null;
  return a && !isNaN(+a) ? a : /* @__PURE__ */ new Date();
};
var xt = Object.defineProperty, wt = (t, a, e, n) => {
  for (var r = void 0, i = t.length - 1, c; i >= 0; i--)
    (c = t[i]) && (r = c(a, e, r) || r);
  return r && xt(a, e, r), r;
};
const vt = { tajawal: "Tajawal", cairo: "Cairo", almarai: "Almarai", plex: "IBM Plex Sans Arabic", messiri: "El Messiri", readex: "Readex Pro", kufi: "Noto Kufi Arabic", amiri: "Amiri", rubik: "Rubik" }, H = /* @__PURE__ */ new Set();
function $t(t) {
  const a = vt[t];
  if (!a || H.has(a)) return a;
  H.add(a);
  const e = document.createElement("link");
  return e.rel = "stylesheet", e.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(a)}:wght@400;500;700;800&display=swap`, document.head.appendChild(e), a;
}
const _t = { narrow: "960px", normal: "1240px", wide: "1440px", full: "100%" }, kt = ["none", "0 6px 18px -12px #0003", "0 14px 34px -20px #0004", "0 22px 50px -26px #0005", "0 30px 70px -30px #0007", "0 40px 90px -30px #0009"], T = class T extends rt {
  get c() {
    return this.config ?? {};
  }
  connectedCallback() {
    super.connectedCallback(), mt(), gt();
  }
  firstUpdated() {
    if (!("IntersectionObserver" in window)) {
      this.setAttribute("in", "");
      return;
    }
    this.io = new IntersectionObserver((a) => {
      var e;
      a.some((n) => n.isIntersecting) && (this.setAttribute("in", ""), (e = this.io) == null || e.disconnect());
    }, { threshold: 0.12 }), this.io.observe(this);
  }
  disconnectedCallback() {
    var a;
    super.disconnectedCallback(), (a = this.io) == null || a.disconnect();
  }
  /** Hidden by the merchant's device rule? */
  hiddenNow() {
    const a = this.c, e = bt();
    return !!(m(a.s_hide_mobile) && e === "mobile" || m(a.s_hide_desktop) && e !== "mobile");
  }
  vars(a = "") {
    const e = this.c, n = [], r = (c, s) => {
      s !== "" && s != null && n.push(`${c}:${s}`);
    };
    m(e.s_custom_colors) && (r("--a", e.s_accent || ""), r("--a2", e.s_accent2 || ""), r("--bgc", e.s_bg || ""), r("--fgc", e.s_text || ""), r("--cardc", e.s_card || "")), r("--r", `${p(e.s_radius, 22)}px`), r("--gap", `${p(e.s_gap, 18)}px`), r("--ts", `${p(e.s_title_size, 38)}px`), r("--fs", `${p(e.s_text_size, 16)}px`), r("--pt", `${p(e.s_pad_top, 56)}px`), r("--pb", `${p(e.s_pad_bottom, 56)}px`), r("--maxw", _t[b(e.s_width, "normal")] ?? "1240px"), r("--sh", kt[Math.max(0, Math.min(5, p(e.s_shadow, 2)))]), r("--ms", `${p(e.s_anim_ms, 700)}ms`), r("--ov", String(p(e.s_overlay, 45) / 100)), e.s_bg_image && r("--bgimg", `url("${String(e.s_bg_image)}")`);
    const i = $t(b(e.s_font, "inherit"));
    return i && r("font-family", `'${i}', inherit`), n.join(";") + (a ? ";" + a : "");
  }
  cls() {
    const a = this.c;
    return [
      "sec",
      `th-${b(a.s_theme, "auto")}`,
      `al-${b(a.s_align, "start")}`,
      `an-${b(a.s_anim, "rise")}`,
      `pt-${b(a.s_pattern, "none")}`,
      `bs-${b(a.s_btn_style, "pill")}`,
      m(a.s_border) ? "bordered" : "",
      m(a.s_stagger, !0) ? "stagger" : "",
      a.s_bg_image ? "has-img" : ""
    ].join(" ");
  }
  /** Section shell with the optional eyebrow, title and subtitle the merchant set (defaults are smart, in both languages). */
  shell(a, e = {}, n = "", r = "", i = !0) {
    if (this.hiddenNow()) return P;
    const c = this.c, s = x(c.eyebrow, e.eyebrow ?? ""), o = x(c.title, e.title ?? ""), l = x(c.subtitle, e.sub ?? ""), f = i && m(c.s_show_head, !0) && (s || o || l);
    return d`<section class="${this.cls()} ${n}" style=${this.vars(r)} id=${String(c.s_anchor || "") || P}>
      <div class="wrap">${f ? d`<header class="head">${s ? d`<span class="eyebrow">${s}</span>` : ""}${o ? d`<h2 class="title">${o}</h2>` : ""}${l ? d`<p class="sub">${l}</p>` : ""}</header>` : ""}
      ${a}</div></section>`;
  }
  /** Setup hints for the merchant, shown only inside Salla's theme editor preview, never to shoppers. */
  hints(a) {
    const e = a.filter(Boolean);
    return !e.length || !Z() || !m(this.c.s_hints, !0) ? "" : d`<aside class="hints" role="note"><b>💡 ${y("مساعد الإعداد (يظهر لك فقط)", "Setup assistant (only you see this)")}</b><ul>${e.map((n) => d`<li>${n}</li>`)}</ul></aside>`;
  }
  card(a, e = {}) {
    var n;
    return d`<article class="pc ${a.available ? "" : "oos"}">
      <a class="ph" href=${a.url} @click=${() => N(a)}><img src=${a.image} alt=${a.name} loading="lazy" />${(n = e.badges) != null && n.length ? d`<span class="badges">${e.badges}</span>` : ""}</a>
      <div class="pb"><a class="pn" href=${a.url} @click=${() => N(a)}>${a.name}</a>
        <div class="pr"><b>${E(a.price)}</b>${a.regular > a.price ? d`<s>${E(a.regular)}</s>` : ""}</div>
        ${e.rating !== !1 && a.rating > 0 ? d`<div class="rt">★ ${a.rating.toFixed(1)}${a.ratingCount ? d` <small>(${a.ratingCount})</small>` : ""}</div>` : ""}
        ${e.extra ?? ""}
        ${e.quick !== !1 ? d`<button class="btn sm" ?disabled=${!a.available} @click=${() => this.add(a)}>${a.available ? y("أضف للسلة", "Add to cart") : y("نفدت الكمية", "Sold out")}</button>` : ""}
      </div></article>`;
  }
  async add(a, e = 1, n) {
    N(a, 3), await ft(a.id, e, n) ? ht(y("تمت الإضافة للسلة", "Added to cart")) : location.href = a.url;
  }
};
T.base = B`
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
let S = T;
wt([
  nt({ type: Object })
], S.prototype, "config");
const _ = {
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
}, D = 864e5, g = (t, a, e) => new Date(t, a - 1, e, 0, 0, 0), v = (t, a) => new Date(t.getFullYear(), t.getMonth(), t.getDate() + a);
let U = null;
function At(t) {
  try {
    U ?? (U = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn", { day: "numeric", month: "numeric", year: "numeric" }));
    const a = Object.fromEntries(U.formatToParts(t).map((e) => [e.type, e.value]));
    return { y: parseInt(a.year), m: parseInt(a.month), d: parseInt(a.day) };
  } catch {
    return { y: 0, m: 0, d: 0 };
  }
}
const jt = (t, a = !1) => {
  try {
    return new Intl.DateTimeFormat(a ? "en-u-ca-islamic-umalqura" : "ar-SA-u-ca-islamic-umalqura-nu-latn", { day: "numeric", month: "long", year: "numeric" }).format(t);
  } catch {
    return "";
  }
}, St = (t, a = !1) => new Intl.DateTimeFormat(a ? "en-GB" : "ar-SA-u-ca-gregory-nu-latn", { day: "numeric", month: "long" }).format(t);
function Dt(t, a, e, n) {
  const r = [];
  for (let i = 0; i <= n; i++) {
    const c = v(e, i), s = At(c);
    s.m === t && s.d === a && (r.push(c), i += 300);
  }
  return r;
}
function zt(t) {
  const a = g(t, 11, 30);
  for (; a.getDay() !== 5; ) a.setDate(a.getDate() - 1);
  return a;
}
function Ct(t, a, e = 27, n = "before") {
  const r = g(t, a, Math.min(e, new Date(t, a, 0).getDate()));
  if (n !== "none") for (; r.getDay() === 5 || r.getDay() === 6; ) r.setDate(r.getDate() + (n === "before" ? -1 : 1));
  return r;
}
function Ft(t, a = {}) {
  const e = v(t, -40), n = 440, r = [], i = (o, l, f, h) => Dt(l, f, e, n).forEach((u) => r.push({ id: o, start: u, end: v(u, h) }));
  i("ramadan", 9, 1, 29), i("eid_fitr", 10, 1, 3), i("hajj", 12, 1, 7), i("arafah", 12, 9, 0), i("eid_adha", 12, 10, 3), i("hijri_new_year", 1, 1, 0);
  for (const o of [t.getFullYear() - 1, t.getFullYear(), t.getFullYear() + 1]) {
    r.push({ id: "founding", start: g(o, 2, 22), end: g(o, 2, 22) }), r.push({ id: "national", start: g(o, 9, 23), end: g(o, 9, 23) }), r.push({ id: "mothers", start: g(o, 3, 21), end: g(o, 3, 21) });
    const l = zt(o);
    r.push({ id: "white_friday", start: v(l, -(a.whiteFridayDays ?? 7)), end: v(l, 3) }), r.push({ id: "summer", start: g(o, 6, 15), end: g(o, 8, 31) }), r.push({ id: "winter", start: g(o, 12, 1), end: g(o + 1, 2, 28) });
    for (let f = 1; f <= 12; f++) {
      const h = Ct(o, f, a.payDay ?? 27, a.payShift ?? "before");
      r.push({ id: "payday", start: h, end: v(h, 3) });
      const u = g(o, f, 10);
      r.push({ id: "citizen", start: u, end: v(u, 1) });
    }
  }
  if (a.school) {
    const o = /* @__PURE__ */ new Date(a.school + "T00:00:00");
    isNaN(+o) || r.push({ id: "back_to_school", start: v(o, -14), end: o });
  }
  for (const o of r.filter((l) => l.id === "ramadan")) {
    const l = r.find((f) => f.id === "eid_fitr" && +f.start > +o.start && +f.start - +o.start < 32 * D);
    l && (o.end = v(l.start, -1));
  }
  const c = +e, s = +e + n * D;
  return r.filter((o) => +o.end >= c && +o.start <= s).sort((o, l) => +o.start - +l.start);
}
const J = (t) => +t + D - 1;
function M(t, a, e = {}) {
  const n = Ft(t, e).filter((s) => !a || a.includes(s.id)), r = +t, i = n.filter((s) => r >= +s.start && r <= J(s.end)).sort((s, o) => _[o.id].pri - _[s.id].pri), c = n.filter((s) => +s.start > r);
  return {
    active: i,
    next: c,
    phase: (s) => r < +s.start ? "soon" : J(s.end) - r < 2 * D && +s.end > +s.start ? "last" : "on",
    dayOf: (s) => Math.floor((r - +s.start) / D) + 1
  };
}
const Nt = ["ramadan", "eid_fitr", "hajj", "arafah", "eid_adha", "hijri_new_year", "founding", "national", "white_friday", "payday", "citizen", "mothers", "back_to_school", "summer", "winter"], Et = ["citizen", "summer", "winter", "hijri_new_year"], tt = (t) => Nt.filter((a) => m(t[`o_${a}`], !Et.includes(a))), at = (t) => ({ payDay: p(t.pay_day, 27), payShift: b(t.pay_shift, "before"), school: String(t.school_date || "").slice(0, 10), whiteFridayDays: p(t.wf_days, 7) }), et = (t) => {
  const a = String(t.preview_date || "").slice(0, 10);
  if (a && (Z() || window.__twDemo)) {
    const e = /* @__PURE__ */ new Date(a + "T12:00:00");
    if (!isNaN(+e)) return e;
  }
  return yt();
};
function Mt(t) {
  const a = et(t), e = tt(t), n = at(t), r = M(a, e, n), i = b(t.override, "auto");
  if (i === "none") return { w: null, phase: "on", day: 0, left: 0, at: a };
  if (i !== "auto") {
    const o = M(a, [i], n), l = o.active[0] ?? o.next[0] ?? null;
    return { w: l, phase: l ? o.phase(l) : "on", day: l ? o.dayOf(l) : 0, left: l ? Math.ceil((+l.start - +a) / 864e5) : 0, at: a };
  }
  if (r.active[0]) return { w: r.active[0], phase: r.phase(r.active[0]), day: r.dayOf(r.active[0]), left: 0, at: a };
  const c = p(t.lead_days, 14), s = r.next.find((o) => (+o.start - +a) / 864e5 <= (_[o.id].pri >= 8 ? c : Math.min(c, 5)));
  return s ? { w: s, phase: "soon", day: 0, left: Math.ceil((+s.start - +a) / 864e5), at: a } : { w: null, phase: "on", day: 0, left: 0, at: a };
}
function Bt(t, a = "deco") {
  const e = "var(--o2, #d9b25f)";
  return t === "ramadan" || t === "hajj" || t === "arafah" || t === "hijri_new_year" ? d`<svg class=${a} viewBox="0 0 400 220" aria-hidden="true">${[40, 110, 300, 360].map((n, r) => j`<g transform=${`translate(${n} 0)`} class="sw" style=${`animation-delay:${r * 0.4}s`}><line x1="0" y1="0" x2="0" y2=${50 + r * 18} stroke=${e} stroke-width="1.5"/><g transform=${`translate(0 ${50 + r * 18})`}><path d="M-12 0h24l-4 8h-16z" fill=${e}/><rect x="-10" y="8" width="20" height="30" rx="6" fill=${e} opacity=".9"/><rect x="-6" y="12" width="12" height="22" rx="4" fill="#fff6d8" opacity=".85"/><path d="M-10 38h20l-4 6h-12z" fill=${e}/></g></g>`)}
      <path d="M215 40a38 38 0 1 0 30 62 32 32 0 1 1-30-62z" fill=${e}/><circle cx="262" cy="52" r="3" fill=${e}/><circle cx="180" cy="30" r="2" fill=${e}/></svg>` : t === "eid_fitr" || t === "eid_adha" || t === "mothers" ? d`<svg class=${a} viewBox="0 0 400 220" aria-hidden="true">${Array.from({ length: 14 }, (n, r) => j`<path class="tw" style=${`animation-delay:${r % 5 * 0.3}s`} transform=${`translate(${r * 53 % 390} ${r * 37 % 200}) scale(${0.5 + r % 3 * 0.3})`} d="M0-10l2.6 7.4L10 0l-7.4 2.6L0 10l-2.6-7.4L-10 0l7.4-2.6z" fill=${e}/>`)}
      ${[60, 330].map((n, r) => j`<g class="sw" style=${`animation-delay:${r}s`}><line x1=${n} y1="0" x2=${n} y2="70" stroke=${e}/><circle cx=${n} cy="86" r="16" fill=${r ? "#f28fad" : e}/></g>`)}</svg>` : t === "national" || t === "founding" ? d`<svg class=${a} viewBox="0 0 400 220" aria-hidden="true"><path d="M0 0h400v14c-30 10-50 10-80 0s-50-10-80 0-50 10-80 0-50-10-80 0-50 10-80 0z" fill=${t === "national" ? "#0b6b43" : "#7a4a22"}/>
      ${Array.from({ length: 9 }, (n, r) => j`<path class="sw" style=${`animation-delay:${r * 0.2}s`} transform=${`translate(${20 + r * 45} 14)`} d="M0 0h26l-13 22z" fill=${r % 2 ? t === "national" ? "#fff" : "#c8a165" : t === "national" ? "#0b6b43" : "#4a2c17"}/>`)}</svg>` : t === "white_friday" || t === "payday" || t === "citizen" ? d`<svg class=${a} viewBox="0 0 400 220" aria-hidden="true">${Array.from({ length: 10 }, (n, r) => j`<g class="fall" style=${`animation-delay:${r * 0.5}s;transform-origin:${30 + r * 38}px 0`}><rect x=${20 + r * 38} y=${10 + r % 4 * 30} width="26" height="16" rx="4" fill=${r % 2 ? e : "currentColor"} opacity=".7" transform=${`rotate(${r % 5 * 12 - 24} ${30 + r * 38} ${18 + r % 4 * 30})`}/></g>`)}</svg>` : d``;
}
const Gt = B`
  .deco { position: absolute; inset: 0 0 auto 0; width: 100%; height: auto; max-height: 100%; pointer-events: none; z-index: 0; color: var(--o1); opacity: .5; } @media (max-width: 760px) { .deco { opacity: .32; } }
  .sw { animation: sw 4s ease-in-out infinite alternate; transform-box: fill-box; transform-origin: top center; } @keyframes sw { from { transform: rotate(-4deg); } to { transform: rotate(4deg); } }
  .tw { animation: tw 2.4s ease-in-out infinite alternate; transform-box: fill-box; transform-origin: center; } @keyframes tw { to { opacity: .25; } }
  .fall { animation: fl 6s linear infinite; } @keyframes fl { from { transform: translateY(-30px); opacity: 0; } 15% { opacity: 1; } to { transform: translateY(220px); opacity: 0; } }
`, It = {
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
function Tt(t) {
  const a = Mt(t);
  if (a.w) return { w: a.w, id: a.w.id, phase: a.phase, left: a.left, at: a.at };
  const e = et(t), n = M(e, tt(t), at(t)), r = n.next.find((i) => _[i.id].pri >= 5) ?? n.next[0] ?? null;
  return { w: r, id: (r == null ? void 0 : r.id) ?? null, phase: "soon", left: r ? Math.ceil((+r.start - +e) / 864e5) : 0, at: e };
}
function Ot(t) {
  if (!t.id) return { title: "", sub: "", cta: "", name: "", emoji: "✨" };
  const a = X(), e = It[t.id], n = t.phase === "soon" ? e.soon : e.on;
  return { title: n[a ? 2 : 0], sub: n[a ? 3 : 1], cta: e.cta[a ? 1 : 0], name: _[t.id][a ? "en" : "ar"], emoji: _[t.id].emoji };
}
function Rt(t, a) {
  return m(t.custom_palette) ? [String(t.color1 || "#1d1640"), String(t.color2 || "#e7c27a"), String(t.color3 || "#f6efe0")] : a.id ? _[a.id].pal : ["#1d1640", "#e7c27a", "#f6efe0"];
}
var Lt = Object.defineProperty, Pt = (t, a, e, n) => {
  for (var r = void 0, i = t.length - 1, c; i >= 0; i--)
    (c = t[i]) && (r = c(a, e, r) || r);
  return r && Lt(a, e, r), r;
};
const O = class O extends S {
  constructor() {
    super(...arguments), this.prods = [];
  }
  willUpdate(a) {
    a.has("config") && m(this.c.show_products, !0) && dt(this.c.products, b(this.c.auto_source, "offers"), 3).then((e) => this.prods = e.items);
  }
  render() {
    var h;
    const a = this.c, e = Tt(a), n = Ot(e), r = y("a", "b") === "b", i = Rt(a, e), c = x(a.title) || n.title || y("عروض المواسم", "Seasonal offers"), s = c.split(" "), o = x(a.subtitle) || n.sub, l = [];
    e.id && l.push(`${n.emoji} ${n.name}`), e.phase === "soon" && e.left > 0 && m(a.chip_days, !0) && l.push(y(`باقي ${e.left} ${e.left > 10 ? "يوم" : "أيام"}`, `${e.left} days to go`)), e.w && m(a.chip_date, !0) && l.push(`${jt(e.phase === "soon" ? e.w.start : e.at, r)} · ${St(e.phase === "soon" ? e.w.start : e.at, r)}`);
    const f = String(a.image || ((h = this.prods[0]) == null ? void 0 : h.image) || "");
    return this.shell(d`${this.hints([y("المناسبة تتبدل تلقائياً حسب التقويم. للمعاينة اختر مناسبة من «المناسبة» أو أضف ?tw_date=2027-03-10 للرابط.", "The occasion follows the calendar; pick one in «Occasion» to preview.")])}
      <div class="hero" style=${`--o1:${i[0]};--o2:${i[1]};--o3:${i[2]};--h:${p(a.height, 520)}px;--hs:${p(a.headline_size, 64)}px`}>
        ${m(a.decor, !0) ? Bt(e.id ?? void 0) : ""}
        <div class="txt">${l.length ? d`<div class="chips">${l.map((u) => d`<span>${u}</span>`)}</div>` : ""}
          <span class="eb">${x(a.eyebrow) || `✦ ${n.name || y("مختارات المواسم", "Seasonal picks")}`}</span>
          <h1>${s.length > 1 ? d`${s.slice(0, -1).join(" ")} <em>${s[s.length - 1]}</em>` : c}</h1>${o ? d`<p class="lead">${o}</p>` : ""}
          <div class="cta"><a class="btn" href=${String(a.link || "/")}>${x(a.button) || n.cta || y("تسوّق الآن", "Shop now")}</a>${x(a.button2) ? d`<a class="btn ghost" href=${String(a.link2 || "/")}>${x(a.button2)}</a>` : ""}</div></div>
        <div class=${`art fr-${b(a.frame, "arch")}`}>${f ? d`<div class="fr"><img src=${f} alt="" fetchpriority="high" /></div>` : ""}
          ${this.prods.slice(0, 3).map((u, k) => d`<a class=${`pp p${k}`} href=${u.url}><img src=${u.image} alt="" /><span>${u.name}<b>${E(u.price)}</b></span></a>`)}</div>
      </div>`, {}, b(a.s_width, "normal") === "full" ? "full" : "", "", !1);
  }
};
O.styles = [S.base, Gt, B`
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
let z = O;
Pt([
  it()
], z.prototype, "prods");
typeof z < "u" && z.registerSallaComponent("salla-hilal-hero");
export {
  z as default
};
