// Tonsa — لوحة المحل على المتصفح
// نفس السيرفر اللي يستخدمه التطبيق: أي تعديل هنا يطلع في التطبيق والعكس
(() => {
"use strict";
const FN = "https://mqwtgwqyohrrvfjqwtgm.supabase.co/functions/v1/";
const KEY = "sb_publishable_Dudu901qJs-L-_JqynRQ6Q_dYUVj0vX";
const WA = "966505484034";
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const AR = (x) => String(x).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]);
const latin = (v) => String(v ?? "").replace(/[٠-٩]/g, (d) => d.charCodeAt(0) - 0x660).replace(/[۰-۹]/g, (d) => d.charCodeAt(0) - 0x6f0).trim();
const money = (n) => AR(Math.round(n).toLocaleString("en-US"));
const mins = (ms) => Math.max(0, Math.round(ms / 60000));

// ===== أيقونات (خطوط بسيطة بنفس سماكة النص) =====
const P = {
  orders: '<path d="M4 7a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v2a2 2 0 0 0 0 4v4a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-4a2 2 0 0 0 0-4z"/><path d="M14 4v16" stroke-dasharray="2 2.5"/>',
  loyalty: '<rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="8" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="16" cy="12" r="1.6"/>',
  reports: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  design: '<path d="M12 3a9 9 0 1 0 0 18c1.1 0 2-.9 2-2 0-.5-.2-1-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1.1.9-2 2-2h2.3A4.7 4.7 0 0 0 21 9.8C21 6 17 3 12 3z"/><circle cx="7.5" cy="11" r="1.2"/><circle cx="10" cy="7" r="1.2"/><circle cx="15" cy="7" r="1.2"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
  bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  chev: '<path d="M15 6l-6 6 6 6"/>',
  home: '<path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  plan: '<path d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17l-6.1 3.4 1.5-6.8L2.2 9l6.9-.7z"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  bell: '<path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
  qr: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 20h4v-3"/>',
  more: '<circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  check: '<path d="M4 12.5l5 5L20 6.5"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  cup: '<path d="M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 2v3M12 2v3"/>',
  car: '<path d="M5 17h14M5 17a2 2 0 1 1-4 0v-4l2.5-6h17l2.5 6v4a2 2 0 1 1-4 0"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>',
  gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5"/>',
  out: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
  copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  play: '<path d="M7 4v16l13-8z"/>',
  sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>',
  undo: '<path d="M9 14L4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-1"/>',
  print: '<path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  star: '<path d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17l-6.1 3.4 1.5-6.8L2.2 9l6.9-.7z"/>',
  screens: '<rect x="2" y="4" width="14" height="10" rx="2"/><path d="M6 18h6M9 14v4"/><rect x="17" y="8" width="5" height="10" rx="1.2"/>',
  tv: '<rect x="2" y="5" width="20" height="13" rx="2"/><path d="M8 21h8"/><path d="M10 9.5v5l4-2.5z"/>',
  chef: '<path d="M6 13.9V20h12v-6.1A4 4 0 0 0 17 6a5 5 0 0 0-10 0 4 4 0 0 0-1 7.9z"/><path d="M6 17h12"/>',
  tablet: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M11 18h2"/>',
  trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>',
};
const I = (n, cls = "i") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || ""}</svg>`;

// ===== الجلسة والسيرفر =====
const S = {
  session: null, cafe: null, orders: [], today: 0, services: null, loy: null,
  timer: null, seen: new Set(), drawn: new Set(), sadSeen: new Set(), first: true, pending: new Map(), lane: "received",
};
try { S.session = JSON.parse(localStorage.getItem("tonsa.web") || "null"); } catch {}
const save = () => { try { S.session ? localStorage.setItem("tonsa.web", JSON.stringify(S.session)) : localStorage.removeItem("tonsa.web"); } catch {} };

async function call(fn, action, extra = {}, auth = true) {
  const body = auth ? { action, code: S.session?.code, pin: S.session?.pin, ...extra } : { ...extra };
  let r;
  try {
    r = await fetch(FN + fn, { method: "POST", headers: { "content-type": "application/json", apikey: KEY, authorization: "Bearer " + KEY }, body: JSON.stringify(body) });
  } catch { throw new Error("ما فيه اتصال بالنت. جرّب مرة ثانية."); }
  let j = {};
  try { j = await r.json(); } catch {}
  if (r.status === 401 && auth && action !== "login") { logout(); throw new Error(j.error || "سجّل دخول مرة ثانية"); }
  if (!r.ok || j.error) { const e = new Error(j.error || "صار خطأ، جرّب مرة ثانية"); e.code = j.code; e.status = r.status; throw e; }
  return j;
}
const staff = (a, x) => call("staff", a, x);
const loyalty = (a, x) => call("loyalty", a, x);

// ===== أدوات الواجهة =====
let toastT;
function toast(msg, action, ms = 3200) {
  const t = $("#toast");
  clearTimeout(toastT);
  t.innerHTML = `<span>${esc(msg)}</span>${action ? `<button type="button">${esc(action.label)}</button>` : ""}`;
  t.hidden = false;
  if (action) $("button", t).onclick = () => { t.hidden = true; action.run(); };
  toastT = setTimeout(() => (t.hidden = true), ms);
}
function modal(html, onMount) {
  const m = document.createElement("div");
  m.className = "modal";
  m.innerHTML = `<div class="sheet" role="dialog" aria-modal="true">${html}</div>`;
  const close = () => { m.remove(); document.removeEventListener("keydown", key); prev?.focus?.(); };
  const key = (e) => e.key === "Escape" && close();
  const prev = document.activeElement;
  m.addEventListener("click", (e) => { if (e.target === m || e.target.closest("[data-close]")) close(); });
  document.addEventListener("keydown", key);
  document.body.appendChild(m);
  ($("[autofocus]", m) || $("button,input", m))?.focus();
  onMount?.(m, close);
  return close;
}
const sheetHead = (t) => `<div class="sheet-h"><h3>${esc(t)}</h3><button class="btn icon ghost" data-close aria-label="إغلاق">${I("x")}</button></div>`;
function busy(btn, on) { if (!btn) return; btn.disabled = on; if (on) { btn.dataset.t = btn.innerHTML; btn.innerHTML = "لحظة…"; } else if (btn.dataset.t) btn.innerHTML = btn.dataset.t; }
async function act(btn, fn, okMsg) {
  busy(btn, true);
  try { const r = await fn(); if (okMsg) toast(okMsg); return r; }
  catch (e) { toast(e.message); if (e.code === "pro") location.hash = "#plan"; }
  finally { busy(btn, false); }
}
function qrSVG(text) { if (!window.qrcode) return ""; const q = qrcode(0, "M"); q.addData(text); q.make(); return q.createSvgTag({ cellSize: 6, margin: 0, scalable: true }); }
function readImage(file, max = 512, type = "image/png") {
  return new Promise((res, rej) => {
    const img = new Image();
    img.onload = () => {
      const k = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement("canvas"); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      res(c.toDataURL(type, 0.85)); URL.revokeObjectURL(img.src);
    };
    img.onerror = () => rej(new Error("ما قدرنا نقرأ الصورة"));
    img.src = URL.createObjectURL(file);
  });
}
let actx;
function ding() {
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    const t = actx.currentTime;
    [880, 1320].forEach((f, i) => {
      const o = actx.createOscillator(), g = actx.createGain();
      o.frequency.value = f; o.type = "sine";
      g.gain.setValueAtTime(0.0001, t + i * 0.14); g.gain.exponentialRampToValueAtTime(0.25, t + i * 0.14 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.14 + 0.5);
      o.connect(g).connect(actx.destination); o.start(t + i * 0.14); o.stop(t + i * 0.14 + 0.55);
    });
  } catch {}
}

// ===== حالة المحل =====
const C = () => S.cafe || {};
const isWash = () => C().kind === "carwash";
const isLoyaltyOnly = () => C().kind === "loyalty";
const isPro = () => C().plan?.tier === "pro";
const isManager = () => C().role === "manager";
const expired = () => C().plan?.tier === "none";
const planLabel = () => {
  const p = C().plan || {};
  if (isLoyaltyOnly()) { const lp = C().loyalty_plan || {}; return lp.active ? { t: "بطاقة الولاء", s: lp.until ? "لين " + date(lp.until) : "" } : { t: "الاشتراك منتهي", s: "جدّده من الباقة", bad: true }; }
  if (p.status === "trial") return { t: "تجربة الاحترافية", s: "باقي " + AR(Math.max(0, Math.ceil((Date.parse(p.until) - Date.now()) / 864e5))) + " يوم" };
  if (p.status === "active") return { t: p.tier === "pro" ? "الاحترافية" : "الأساسية", s: "لين " + date(p.until) };
  return { t: "الاشتراك منتهي", s: "جدّده من الباقة", bad: true };
};
const date = (d) => d ? new Date(d).toLocaleDateString("ar-SA-u-ca-gregory-nu-arab", { day: "numeric", month: "long", year: "numeric" }) : "";
const clock = (d) => new Date(d).toLocaleTimeString("ar-SA-u-nu-arab", { hour: "numeric", minute: "2-digit" });

// ===== التنقل =====
const ROUTES = [
  { id: "home", t: () => "الرئيسية", icon: "home", show: () => true },
  { id: "orders", t: () => isWash() ? "السيارات" : "الطلبات", icon: "orders", show: () => !isLoyaltyOnly() },
  { id: "screens", t: () => "الشاشات", icon: "screens", show: () => !isLoyaltyOnly() },
  { id: "loyalty", t: () => "الولاء", icon: "loyalty", show: () => true },
  { id: "reports", t: () => "التقارير", icon: "reports", show: () => isManager() && !isLoyaltyOnly() },
  { id: "design", t: () => "التصميم", icon: "design", show: () => isManager() },
  { id: "settings", t: () => "الإعدادات", icon: "settings", show: () => true },
  { id: "plan", t: () => "الباقة", icon: "plan", show: () => isManager() },
];
function route() {
  if (!S.session) {
    if (/^#\/?(login|signup)$/.test(location.hash)) { ensureBot("site"); return renderAuth(location.hash.includes("signup") ? "signup" : "login"); }
    stopPoll(); window.scrollTo(0, 0);
    window.renderWelcome({ I, AR, esc, STEPS, PRICES, PLAN_INFO, $, $$ }, /^#\/?loyalty$/.test(location.hash) ? "loyalty" : "home");
    ensureBot("site"); return window.TonsaBot?.setContext(/^#\/?loyalty$/.test(location.hash) ? "site-loyalty" : "site-home");
  }
  if (!S.cafe) return boot();
  const want = (location.hash.match(/^#\/?(\w+)/) || [])[1];
  if (want === "kitchen" && !isLoyaltyOnly()) return renderKitchen();
  const avail = ROUTES.filter((r) => r.show());
  const r = avail.find((x) => x.id === want) || avail[0];
  if (r.id !== want) { history.replaceState(null, "", "#" + r.id); }
  renderShell(r.id);
}
window.addEventListener("hashchange", route);

async function boot() {
  $("#root").innerHTML = '<div class="spin" role="progressbar" aria-label="يحمّل"></div>';
  try { const j = await staff("login"); S.cafe = j.cafe; route(); }
  catch (e) { if (S.session) { $("#root").innerHTML = `<div class="empty"><p>${esc(e.message)}</p><button class="btn red" onclick="location.reload()">جرّب مرة ثانية</button></div>`; } }
}
function logout() { S.session = null; S.cafe = null; S.orders = []; S.loy = null; S.services = null; stopPoll(); save(); location.hash = "#login"; route(); }

// ===== الدخول والتسجيل =====
function renderAuth(mode) {
  stopPoll();
  const art = `<section class="auth-art">
    <a class="brand" href="#"><span class="tw-logo" aria-hidden="true"><i></i></span><span dir="ltr">Tonsa</span></a>
    <div class="pitch"><h1>${mode === "signup" ? "محلك جاهز<br>خلال دقيقة." : "كل محلك<br>في شاشة وحدة."}</h1>
    <p>الطلبات، بطاقة الولاء، التقارير وشكل شاشتك. اللي تعدّله هنا يتعدّل في التطبيق على طول.</p></div>
    <div class="auth-ticket" aria-hidden="true"><small>طلبك رقم</small><b>${AR(27)}</b><div>${I("check")} جاهز، تفضّل استلمه</div></div>
  </section>`;
  const login = `<form class="auth-card" id="f" novalidate>
    <a class="tw-brand" href="#" style="padding:0"><span class="tw-logo" aria-hidden="true"><i></i></span><span dir="ltr">Tonsa</span></a>
    <h2>أهلًا من جديد</h2><p class="sub">ادخل برمز المحل والرقم السري (نفسها اللي في التطبيق).</p>
    <div class="field"><label for="code">رمز المحل</label><input class="input" id="code" inputmode="numeric" autocomplete="username" required autofocus></div>
    <div class="field"><label for="pin">الرقم السري</label><input class="input pin-input" id="pin" type="password" inputmode="numeric" autocomplete="current-password" maxlength="6" required></div>
    <div class="err" id="err" hidden></div>
    <button class="btn red lg block" type="submit">دخول</button>
    <p class="switch-auth">ما عندك حساب؟<button type="button" data-go="signup">جرّبه مجانًا ٧ أيام</button></p>
    <a class="btn sm" href="#" style="justify-self:start">رجوع للموقع</a>
  </form>`;
  let wantKind = "cafe"; try { wantKind = sessionStorage.getItem("tonsa.kind") || "cafe"; } catch {}
  const kinds = [["cafe", "كوفي أو مطعم", "cup"], ["carwash", "مغسلة سيارات", "car"], ["loyalty", "بطاقة ولاء بس", "loyalty"]];
  const signup = `<form class="auth-card" id="f" novalidate>
    <a class="tw-brand" href="#" style="padding:0"><span class="tw-logo" aria-hidden="true"><i></i></span><span dir="ltr">Tonsa</span></a>
    <div class="setup-top"><span class="setup-n">١ من ٢</span><div class="setup-bar"><i style="width:50%"></i></div></div>
    <h2>جرّب ٧ أيام مجانًا</h2><p class="sub">كل مميزات الاحترافية. ما نطلب بطاقة.</p>
    <fieldset class="field" style="border:0;padding:0;margin:0"><legend class="label" style="margin-bottom:6px">وش نوع محلك؟</legend>
    <div class="kinds">${kinds.map(([v, t, ic]) => `<label><input type="radio" name="kind" value="${v}"${v === wantKind ? " checked" : ""}>${I(ic)}${t}</label>`).join("")}</div></fieldset>
    <div class="field"><label for="name">اسم المحل</label><input class="input" id="name" maxlength="40" required autofocus></div>
    <div class="field"><label for="phone">جوالك</label><input class="input" id="phone" inputmode="tel" placeholder="05xxxxxxxx" dir="ltr" style="text-align:right" maxlength="10" required><p class="hint">نتواصل معك عليه بس لو احتجت مساعدة.</p></div>
    <div class="field"><label for="pin">اختر رقم سري (٤ إلى ٦ أرقام)</label><input class="input pin-input" id="pin" type="password" inputmode="numeric" autocomplete="new-password" maxlength="6" required></div>
    <div class="err" id="err" hidden></div>
    <button class="btn red lg block" type="submit">التالي</button>
    <p class="switch-auth">عندك حساب؟<button type="button" data-go="login">دخول</button></p>
    <a class="btn sm" href="#" style="justify-self:start">رجوع للموقع</a>
  </form>`;
  $("#root").innerHTML = `<main class="auth">${art}<section class="auth-form">${mode === "signup" ? signup : login}</section></main>`;
  $$("[data-go]").forEach((b) => (b.onclick = () => { location.hash = "#" + b.dataset.go; }));
  const err = (m) => { const e = $("#err"); e.textContent = m; e.hidden = !m; };
  $("#f").onsubmit = async (ev) => {
    ev.preventDefault(); err("");
    const btn = $("button[type=submit]");
    const pin = latin($("#pin").value);
    if (mode === "login") {
      const code = latin($("#code").value);
      if (!code || !pin) return err("اكتب رمز المحل والرقم السري");
      busy(btn, true);
      S.session = { code, pin };
      try { const j = await staff("login"); S.cafe = j.cafe; save(); location.hash = "#"; route(); }
      catch (e) { S.session = null; err(e.message); busy(btn, false); }
      return;
    }
    const name = $("#name").value.trim(), phone = latin($("#phone").value).replace(/\D/g, ""), kind = $("input[name=kind]:checked").value;
    if (!name) return err("اكتب اسم المحل");
    if (!/^05\d{8}$/.test(phone)) return err("اكتب رقم جوال سعودي يبدأ بـ 05");
    if (!/^\d{4,6}$/.test(pin)) return err("الرقم السري من ٤ إلى ٦ أرقام");
    setupStep({ name, kind, phone, pin });
  };
}

// ===== تجهيز المحل (بعد بيانات الدخول): أسئلة سريعة تساعدنا نجهّز لك كل شي =====
// رسومات صغيرة لكل نشاط (خط واحد، نفس سماكة أيقونات اللوحة)
const OB_ART = {
  cafe: '<path d="M7 11h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M20 12.5h1.5a2.5 2.5 0 0 1 0 5H19"/><path d="M11 4c-1 1.5 1 2.5 0 4M15 4c-1 1.5 1 2.5 0 4"/>',
  restaurant: '<path d="M8 4v8a2 2 0 0 0 4 0V4M10 4v20"/><path d="M20 24V4c-2.5 1.5-4 4-4 8s1.5 5 4 5"/>',
  bakery: '<path d="M5 18c0-6 4-10 9-10s9 4 9 10z"/><path d="M10 9l1.5 9M18 9l-1.5 9M14 8v10"/><path d="M5 18h18"/>',
  juice: '<path d="M8 9h12l-1.5 15h-9z"/><path d="M14 9l3-6h3"/><path d="M9 14h10"/>',
  truck: '<path d="M3 8h13v11H3zM16 12h5l3 4v3h-8"/><circle cx="8" cy="21" r="2"/><circle cx="19" cy="21" r="2"/>',
  other: '<rect x="5" y="5" width="8" height="8" rx="2"/><rect x="15" y="5" width="8" height="8" rx="2"/><rect x="5" y="15" width="8" height="8" rx="2"/><path d="M19 15v8M15 19h8"/>',
  wash: '<path d="M5 18l2-6a2 2 0 0 1 2-1.4h10a2 2 0 0 1 2 1.4l2 6v3H5z"/><circle cx="9" cy="21" r="1.6"/><circle cx="19" cy="21" r="1.6"/><path d="M10 6c0-1.5 1-2.5 1-2.5S12 4.5 12 6a1 1 0 0 1-2 0zM16 7c0-1.5 1-2.5 1-2.5S18 5.5 18 7a1 1 0 0 1-2 0z"/>',
  wash_cafe: '<path d="M4 20l1.5-4.5A1.5 1.5 0 0 1 7 14.5h7a1.5 1.5 0 0 1 1.4 1L17 20v2H4z"/><path d="M15 6h8v3a4 4 0 0 1-4 4 4 4 0 0 1-4-4z"/>',
  detail: '<path d="M14 3l2.2 5.8L22 11l-5.8 2.2L14 19l-2.2-5.8L6 11l5.8-2.2z"/><path d="M22 19l.8 2.2L25 22l-2.2.8L22 25l-.8-2.2L19 22l2.2-.8z"/>',
};
const obArt = (k) => `<svg viewBox="0 0 28 28" width="34" height="34" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${OB_ART[k] || OB_ART.other}</svg>`;
const obBars = (n) => `<svg viewBox="0 0 30 22" width="34" height="24" aria-hidden="true">${[0, 1, 2].map((i) => `<rect x="${i * 11}" y="${16 - i * 7}" width="8" height="${6 + i * 7}" rx="2" fill="currentColor" opacity="${i < n ? 1 : .18}"/>`).join("")}</svg>`;
const obShops = (n) => `<svg viewBox="0 0 34 22" width="38" height="24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true">${[0, 1, 2].map((i) => `<path opacity="${i < n ? 1 : .18}" d="M${2 + i * 11} 9h9v11h-9zM${1 + i * 11} 9l2-5h7l2 5"/>`).join("")}</svg>`;

function setupStep(base) {
  const wash = base.kind === "carwash", loy = base.kind === "loyalty";
  const types = wash ? [["wash", "مغسلة"], ["wash_cafe", "مغسلة وكوفي"], ["detail", "تلميع وعناية"]]
    : loy ? [["cafe", "كوفي"], ["restaurant", "مطعم"], ["bakery", "مخبز وحلويات"], ["wash", "مغسلة"], ["juice", "عصيرات"], ["other", "غير ذلك"]]
    : [["cafe", "كوفي"], ["restaurant", "مطعم"], ["bakery", "مخبز وحلويات"], ["juice", "عصيرات"], ["truck", "فود ترك"], ["other", "غير ذلك"]];
  const unit = wash ? "سيارة" : loy ? "عميل" : "طلب";
  const tiles = (nm, list, cls = "") => `<div class="ob-tiles ${cls}">${list.map(([v, t, art, sub], i) => `<label class="ob-tile"><input type="radio" name="${nm}" value="${v}"${i === 0 ? " checked" : ""}><span class="ob-art">${art}</span><b>${t}</b>${sub ? `<small>${sub}</small>` : ""}</label>`).join("")}</div>`;
  const q = (n, t, body) => `<fieldset class="ob-q"><legend><span class="ob-qn">${n}</span>${t}</legend>${body}</fieldset>`;
  const cities = ["حائل", "الرياض", "جدة", "الدمام", "القصيم", "مكة", "المدينة"];
  const sources = [["instagram", "انستقرام"], ["tiktok", "تيك توك"], ["snapchat", "سناب"], ["x", "إكس"], ["friend", "صديق أو محل"], ["visit", "زرناك"], ["google", "قوقل"], ["other", "غير ذلك"]];
  $(".auth-form").innerHTML = `<form class="auth-card ob" id="f2" novalidate>
    <div class="setup-top"><span class="setup-n">٢ من ٢</span><div class="setup-bar"><i style="width:100%"></i></div></div>
    <div class="ob-ticket" aria-live="polite">
      <span class="ob-ticket-art" id="obArt">${obArt(types[0][0])}</span>
      <div><small>محلك على Tonsa</small><b>${esc(base.name)}</b><span id="obLine">${types[0][1]}</span></div>
      <i class="ob-punch" aria-hidden="true"></i>
    </div>
    <h2>نجهّزه على مقاسك</h2><p class="sub">أربعة أسئلة، وكل شي بعدها يكون مرتّب لنوع محلك.</p>
    ${q("١", "وش نشاطك بالضبط؟", tiles("type", types.map(([v, t]) => [v, t, obArt(v)]), "g3"))}
    ${q("٢", `كم ${unit} يجيك باليوم تقريبًا؟`, tiles("volume", [["lt30", "أقل من ٣٠", obBars(1), "بداية هادية"], ["30_100", "٣٠ إلى ١٠٠", obBars(2), "زحمة معقولة"], ["gt100", "أكثر من ١٠٠", obBars(3), "ما توقف"]], "g3"))}
    ${q("٣", "كم فرع عندك؟", tiles("branches", [["1", "فرع واحد", obShops(1)], ["2_5", "٢ إلى ٥", obShops(2)], ["gt5", "أكثر من ٥", obShops(3)]], "g3") + `<p class="hint">عندك أكثر من فرع؟ نربطها لك ببعض وتقارن بينها.</p>`)}
    ${q("٤", "وين محلك، وكيف عرفتنا؟", `<div class="ob-pills" id="obCities">${cities.map((c) => `<button type="button" class="ob-pill" data-city="${c}">${c}</button>`).join("")}</div>
      <input class="input" id="city" maxlength="30" placeholder="أو اكتب مدينتك" autocomplete="address-level2" aria-label="المدينة">
      <p class="label" style="margin:14px 0 8px">كيف عرفت Tonsa؟</p>
      <div class="ob-pills" role="radiogroup">${sources.map(([v, t]) => `<label class="ob-pill"><input type="radio" name="src" value="${v}">${t}</label>`).join("")}</div>`)}
    <div class="err" id="err" hidden></div>
    <button class="btn red lg block" type="submit">جهّز محلي</button>
    <button class="btn sm" type="button" id="back" style="justify-self:start">${I("chev")} رجوع</button>
  </form>`;
  // التذكرة فوق تتغير مع اختيارك
  const line = () => {
    const t = $("#f2 input[name=type]:checked"), v = $("#f2 input[name=volume]:checked"), c = $("#city").value.trim();
    const tl = types.find(([x]) => x === t?.value) || types[0];
    $("#obArt").innerHTML = obArt(tl[0]);
    $("#obLine").textContent = [tl[1], c, v && v.closest(".ob-tile").querySelector("b").textContent + " " + unit + " باليوم"].filter(Boolean).join(" · ");
  };
  $("#f2").addEventListener("change", line);
  $("#city").addEventListener("input", () => { $$("#obCities .ob-pill").forEach((b) => b.setAttribute("aria-pressed", b.dataset.city === $("#city").value.trim())); line(); });
  $$("#obCities .ob-pill").forEach((b) => (b.onclick = () => { $("#city").value = b.dataset.city; $("#city").dispatchEvent(new Event("input")); }));
  const err = (m) => { const e = $("#err"); e.textContent = m; e.hidden = !m; };
  $("#back").onclick = () => renderAuth("signup");
  $("#f2").onsubmit = async (ev) => {
    ev.preventDefault(); err("");
    const btn = $("#f2 button[type=submit]");
    const val = (n) => $(`#f2 input[name=${n}]:checked`)?.value ?? "";
    const onboarding = { type: val("type"), volume: val("volume"), branches: val("branches"), city: $("#city").value.trim().slice(0, 30), source: val("src") };
    const { name, kind, phone, pin } = base;
    busy(btn, true);
    try {
      const j = await call("signup", null, { name, kind, phone, pin, onboarding }, false);
      try { localStorage.setItem("tonsa.setup." + j.code, JSON.stringify({ at: Date.now(), done: [], type: onboarding.type })); } catch {}
      S.session = { code: j.code, pin }; save();
      const w = await staff("login"); S.cafe = w.cafe;
      $(".auth-form").innerHTML = `<div class="auth-card"><div class="welcome">
        <h2 style="font:700 28px/1.2 var(--display);margin:0">محلك جاهز 🎉</h2>
        <p class="hint">هذا رمز محلك. احفظه، تدخل فيه من التطبيق ومن هنا.</p>
        <div class="code" dir="ltr">${esc(j.code)}</div>
        <button class="btn line sm" id="cp" style="justify-self:center">${I("copy")} انسخ الرمز</button>
        <button class="btn red lg block" id="go">ابدأ التجهيز</button>
      </div></div>`;
      $("#cp").onclick = () => navigator.clipboard?.writeText(j.code).then(() => toast("انسخ الرمز"));
      $("#go").onclick = () => { location.hash = "#"; route(); };
    } catch (e) { S.session = null; save(); err(e.message); busy(btn, false); }
  };
}

// ===== الهيكل =====
function shopBadge() {
  const c = C(), logo = c.theme?.logo;
  return `<div class="shop"><span class="logo">${logo ? `<img src="${esc(logo)}" alt="">` : esc((c.name || "T").trim().charAt(0))}</span>
    <div class="grow"><b>${esc(c.name)}</b><small>رمز المحل <bdi>${esc(c.code)}</bdi> · ${isManager() ? "مدير" : "كاشير"}</small></div></div>`;
}
// شريط الجوال: ٤ أقسام أساسية، والباقي تحت «المزيد»
function tabbar(avail, id) {
  const main = avail.filter((r) => ["home", "orders", "loyalty", "reports"].includes(r.id)).slice(0, 4);
  const rest = avail.filter((r) => !main.includes(r));
  if (rest.length <= 1) return avail.slice(0, 5).map((r) => `<a href="#${r.id}"${r.id === id ? ' aria-current="page"' : ""}>${I(r.icon)}<span>${r.t()}</span></a>`).join("");
  const inRest = rest.some((r) => r.id === id);
  return main.map((r) => `<a href="#${r.id}"${r.id === id ? ' aria-current="page"' : ""}>${I(r.icon)}<span>${r.t()}</span></a>`).join("")
    + `<button type="button" id="moreBtn" aria-haspopup="true" aria-expanded="false"${inRest ? ' aria-current="page"' : ""}>${I("more")}<span>المزيد</span></button>`;
}
function moreSheet(avail, id) {
  const main = ["home", "orders", "loyalty", "reports"];
  const rest = avail.filter((r) => !main.includes(r.id));
  modal(sheetHead("المزيد") + `<div class="more-list">${rest.map((r) => `<a href="#${r.id}" data-close${r.id === id ? ' aria-current="page"' : ""}>${I(r.icon)}<span>${r.t()}</span>${r.lock?.() ? I("lock", "i lock") : I("chev", "i chev")}</a>`).join("")}
    <button type="button" class="danger" id="moreOut">${I("out")}<span>خروج</span></button></div>`, (m, close) => ($("#moreOut", m).onclick = () => { close(); logout(); }));
}
// المساعد: في الموقع يجاوب الزوار، وداخل اللوحة يساعد صاحب المحل
function ensureBot(ctx) {
  if (!window.TonsaBot) return;
  const b = document.getElementById("tbot");
  if (b && b.classList.contains("in-app") !== (ctx === "app")) b.remove();
  window.TonsaBot.mount({ context: ctx });
}
function renderShell(id) {
  const avail = ROUTES.filter((r) => r.show());
  const nav = avail.map((r) => `<a href="#${r.id}"${r.id === id ? ' aria-current="page"' : ""}>${I(r.icon)}<span>${r.t()}</span>${r.lock?.() ? I("lock", "i lock") : ""}</a>`).join("");
  const pl = planLabel();
  $("#root").innerHTML = `<div class="shell">
    <aside class="side" aria-label="القائمة">
      <a class="brand" href="#"><span class="tw-logo" aria-hidden="true"><i></i></span><span dir="ltr">Tonsa</span></a>
      ${shopBadge()}
      <nav class="nav">${nav}</nav>
      <div class="foot">
        ${isManager() ? `<a class="plan-pill${pl.bad ? " bad" : ""}" href="#plan"><b>${esc(pl.t)}</b><span>${esc(pl.s)}</span></a>` : ""}
        <button class="btn ghost block" id="logout">${I("out")} خروج</button>
      </div>
    </aside>
    <div class="col"><div class="renew-slot" id="renewSlot"></div><main class="main" id="main" tabindex="-1"></main></div>
    <nav class="tabbar" aria-label="القائمة">${tabbar(avail, id)}</nav>
  </div>`;
  $("#logout").onclick = logout;
  $("#moreBtn") && ($("#moreBtn").onclick = () => moreSheet(avail, id));
  ensureBot("app");
  window.TonsaBot?.setContext("app-" + id);
  stopPoll();
  renewBar();
  ({ home: viewHome, orders: viewOrders, screens: viewScreens, loyalty: viewLoyalty, reports: viewReports, design: viewDesign, settings: viewSettings, plan: viewPlan })[id]();
}
// تذكير قبل ما يخلص الاشتراك بـ ٥ أيام (للمدير بس)
function renewBar() {
  if (!isManager()) return;
  const left = (d) => d ? Math.ceil((Date.parse(d) - Date.now()) / 864e5) : null;
  const items = [];
  const p = C().plan || {};
  if (!isLoyaltyOnly() && ["active", "trial"].includes(p.status)) { const n = left(p.until); if (n != null && n <= 5) items.push([n, p.status === "trial" ? "تجربتك المجانية" : "اشتراكك"]); }
  const lp = C().loyalty_plan || {};
  if (lp.active && lp.until) { const n = left(lp.until); if (n != null && n <= 5) items.push([n, "اشتراك بطاقة الولاء"]); }
  if (!items.length) return;
  const [n, what] = items.sort((x, y) => x[0] - y[0])[0];
  const key = "tonsa.renew." + new Date().toDateString();
  try { if (sessionStorage.getItem(key)) return; } catch {}
  const bar = document.createElement("div");
  bar.className = "renew"; bar.setAttribute("role", "status");
  bar.innerHTML = `${I("clock", "i")}<span><b>${what} ${n <= 0 ? "يخلص اليوم" : n === 1 ? "يخلص بكرة" : `باقي عليه ${AR(n)} أيام`}.</b> جدّده عشان ما يوقف التنبيه عن عملائك.</span><a class="btn sm red" href="#plan">جدّد الحين</a><button class="btn icon sm ghost" aria-label="إخفاء">${I("x")}</button>`;
  $("button", bar).onclick = () => { bar.remove(); try { sessionStorage.setItem(key, "1"); } catch {} };
  $("#renewSlot").appendChild(bar);
}
const top = (title, sub, actions = "") => `<div class="mtop">${shopBadge()}</div><header class="top"><div><h1>${esc(title)}</h1>${sub ? `<p class="sub">${sub}</p>` : ""}</div><div class="actions">${actions}</div></header>`;
const lockCard = (t, d, plan = true) => `<div class="lockcard">${I("lock")}<div><b>${esc(t)}</b><p>${esc(d)}</p></div>${plan && isManager() ? '<a class="btn saffron" href="#plan">شوف الباقات</a>' : ""}</div>`;

// ===== الرئيسية =====
const STEPS = {
  cafe: [["cafe1", "اكتب رقم الطلب", "من الكمبيوتر أو الآيباد، بضغطة وحدة."], ["cafe2", "العميل يمسح الباركود", "بكاميرا جواله، بدون ما يحمّل تطبيق."], ["cafe3", "يوصله: طلبك جاهز", "تنبيه حتى لو جواله مقفل، فما يزحم الكاونتر."], ["cafe4", "يقيّم ويرجع لك", "تعرف رضاه، والراضي نطلب منه تقييم قوقل."]],
  carwash: [["wash1", "يمسح باركود المغسلة", "لوحة تعلّقها عند المدخل."], ["wash2", "يسجّل سيارته وخدماته", "اللوحة واللون والخدمات، والمجموع يطلع لك."], ["wash3", "يوصله: سيارتك جاهزة", "يرتاح في الانتظار بدل ما يوقف عند العامل."], ["wash4", "نذكّره يرجع", "بعد أسبوعين يوصله تذكير يغسل مرة ثانية."]],
  loyalty: [["loy1", "يحفظ بطاقته في جواله", "يمسح باركود محلك، وتنحفظ عنده."], ["loy2", "ختم مع كل طلب", "تختم من هنا أو من التطبيق بضغطة."], ["loy3", "يكمّل ويستلم مكافأته", "ويرجع لك عشان يجمع من جديد."]],
};
const greet = () => { const h = new Date().getHours(); return h < 12 ? "صباح الخير" : h < 17 ? "يومك سعيد" : "مساء الخير"; };
// ===== جهّز محلك: ٣ خطوات لأول يوم (تختفي لما تخلص أو تقفلها) =====
const STORE_URL = "https://apps.apple.com/sa/app/tonsa/id6838883741?l=ar";
function setupState() { try { return JSON.parse(localStorage.getItem("tonsa.setup." + C().code) || "null"); } catch { return null; } }
function setupSave(st) { try { localStorage.setItem("tonsa.setup." + C().code, JSON.stringify(st)); } catch {} }
function setupItems() {
  if (isLoyaltyOnly()) return [
    ["design", "صمّم بطاقتك", "ألوانك وشعارك وكم ختم للمكافأة.", "صمّم البطاقة", "#loyalty"],
    ["poster", "اطبع ملصق الكاشير", "العميل يمسحه ويطلع له بطاقته على جواله.", "الملصق", "#loyalty"],
    ["try", "جرّب ختم بطاقة", "امسح بطاقتك أنت وشوف الختم يوصل.", "جرّب", "#loyalty"],
  ];
  if (isWash()) return [
    ["sign", "اطبع باركود المغسلة", "حطه عند المدخل، والعميل يسجّل سيارته بنفسه.", "الباركود", "sign"],
    ["services", "حط خدماتك وأسعارك", "غسيل خارجي، داخلي، تلميع… وأسعارك.", "الخدمات", "#settings"],
    ["try", "سجّل سيارة تجريبية", "امسح الباركود من جوالك وجرّب التنبيه.", "جرّب", "#orders"],
  ];
  return [
    ["screen", "شغّل شاشة العميل", "حمّل تطبيق Tonsa على آيباد أو جوال قدام الكاشير، وادخل برمز محلك.", "حمّل التطبيق", STORE_URL],
    ["try", "سوّ طلب تجريبي", "اكتب رقم أي طلب، وامسح الكود بجوالك، واضغط جاهز.", "جرّب", "#orders"],
    ["design", "حط شعارك وألوانك", "عشان العميل يشوف محلك على التذكرة.", "التصميم", "#design"],
  ];
}
function setupCard() {
  const st = setupState();
  if (!st || st.hidden || !isManager()) return "";
  const items = setupItems(), done = new Set(st.done || []);
  if (items.every(([k]) => done.has(k))) return "";
  const n = items.filter(([k]) => done.has(k)).length, left = items.length - n;
  const lvl = n / items.length, nextK = items.find(([k]) => !done.has(k))?.[0];
  // كوب يتعبّى مع كل خطوة (نفس فكرة تذكرة العميل)
  const cup = `<svg class="setup-cup" viewBox="0 0 120 120" aria-hidden="true">
    <defs><clipPath id="cupIn"><path d="M26 38h60v34a30 30 0 0 1-30 30 30 30 0 0 1-30-30z"/></clipPath></defs>
    <rect x="20" y="${102 - 64 * lvl}" width="72" height="${64 * lvl + 2}" fill="var(--saffron)" clip-path="url(#cupIn)" class="setup-cup-fill"/>
    <path d="M26 38h60v34a30 30 0 0 1-30 30 30 30 0 0 1-30-30z" fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/>
    <path d="M86 48h6a12 12 0 0 1 0 24h-7" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>
    <path d="M44 12c-4 6 4 9 0 16M60 8c-4 6 4 9 0 16M76 12c-4 6 4 9 0 16" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" opacity="${n ? 1 : .25}"/>
  </svg>`;
  return `<section class="setup" id="setup" aria-label="جهّز محلك">
    <div class="setup-hero">${cup}
      <div class="grow"><p class="setup-kicker">${AR(n)} من ${AR(items.length)}</p><h2>جهّز محلك</h2>
      <p>${left === items.length ? "ثلاث خطوات، وأول عميل يوصله تنبيه." : left === 1 ? "باقي خطوة وحدة ويصير محلك جاهز." : `باقي ${AR(left)} خطوات.`}</p></div>
      <button class="btn icon sm ghost setup-x" id="setupX" aria-label="اقفل جهّز محلك">${I("x")}</button></div>
    <ol class="setup-list">${items.map(([k, t, d, b, href], i) => `<li class="${done.has(k) ? "done" : k === nextK ? "next" : ""}">
      <button class="setup-check" data-k="${k}" aria-pressed="${done.has(k)}" aria-label="${done.has(k) ? "تم" : "علّمها تم"}: ${t}">${done.has(k) ? I("check") : AR(i + 1)}</button>
      <div class="grow"><b>${t}</b><p>${d}</p></div>
      ${done.has(k) ? "" : href === "sign" ? `<button class="btn ${k === nextK ? "red" : "line"} sm" id="setupSign">${b}</button>` : `<a class="btn ${k === nextK ? "red" : "line"} sm" href="${href}"${href.startsWith("http") ? ' target="_blank" rel="noopener"' : ""} data-k="${k}">${b}</a>`}</li>`).join("")}</ol>
  </section>`;
}
function bindSetup() {
  const box = $("#setup"); if (!box) return;
  const st = setupState() || { done: [] };
  const redraw = () => { box.outerHTML = setupCard() || ""; bindSetup(); };
  $("#setupX").onclick = () => { st.hidden = true; setupSave(st); box.remove(); };
  $$(".setup-check", box).forEach((b) => (b.onclick = () => {
    const k = b.dataset.k, d = new Set(st.done || []);
    d.has(k) ? d.delete(k) : d.add(k); st.done = [...d]; setupSave(st);
    if (setupItems().every(([x]) => d.has(x))) toast("محلك جاهز 🎉");
    redraw();
  }));
  $$("a[data-k]", box).forEach((a) => a.addEventListener("click", () => { const d = new Set(st.done || []); d.add(a.dataset.k); st.done = [...d]; setupSave(st); }));
  $("#setupSign") && ($("#setupSign").onclick = () => { const d = new Set(st.done || []); d.add("sign"); st.done = [...d]; setupSave(st); showSignQR(); });
}

async function viewHome() {
  const main = $("#main"), c = C(), wash = isWash(), loyOnly = isLoyaltyOnly();
  const steps = STEPS[loyOnly ? "loyalty" : wash ? "carwash" : "cafe"];
  const today = new Date().toLocaleDateString("ar-SA-u-ca-gregory-nu-arab", { weekday: "long", day: "numeric", month: "long" });
  const pl = planLabel();
  const tiles = [
    !loyOnly && ["orders", wash ? "السيارات" : "الطلبات", wash ? "اللي تنغسل الحين واللي جاهزة" : "أضف طلب وتابع وش جاهز", wash ? "wash3" : "cafe1"],
    ["loyalty", "بطاقة الولاء", "ختم، مكافأة، وتصميم البطاقة", "loy2"],
    isManager() && !loyOnly && ["reports", "التقارير", "الزحمة، الرضا، والدخل", "reports"],
    isManager() && !loyOnly && ["design", "التصميم", "شعارك وألوانك على تذكرة العميل", "design"],
    isManager() && ["plan", "الباقة", pl.t + (pl.s ? " · " + pl.s : ""), "plan"],
  ].filter(Boolean);
  main.innerHTML = `<div class="mtop">${shopBadge()}</div>
    ${setupCard()}
    <section class="hero">
      <div class="hero-txt"><p class="hero-date">${esc(today)}</p><h1>${greet()}،<br>${esc(c.name)}</h1>
        <p class="hero-sub">${loyOnly ? "عملاؤك يجمعون أختام ويرجعون لك." : wash ? "كل سيارات اليوم قدامك، والعميل يوصله تنبيه لما تجهز." : "اكتب رقم الطلب، والعميل يوصله تنبيه لما يجهز."}</p>
        <div class="hero-act">${loyOnly ? `<a class="btn saffron lg" href="#loyalty">${I("check")} اختم بطاقة</a>` : `<a class="btn saffron lg" href="#orders">${I("plus")} ${wash ? "شوف السيارات" : "طلب جديد"}</a>`}${wash ? `<button class="btn glass lg" id="hSign">${I("qr")} باركود المغسلة</button>` : loyOnly ? "" : `<a class="btn glass lg" href="#loyalty">${I("loyalty")} الولاء</a>`}</div></div>
      <div class="hero-stat" id="hStat"><div class="ring"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52" class="ring-bg"/><circle cx="60" cy="60" r="52" class="ring-fg" id="hRing" stroke-dasharray="0 400"/></svg><div><b id="hToday">—</b><small>${loyOnly ? "بطاقة" : wash ? "سيارة اليوم" : "طلب اليوم"}</small></div></div><p id="hGoal"></p></div>
    </section>
    <div class="grid g4" id="hKpi" style="margin-top:18px"></div>
    <section class="how"><div class="how-h"><h2>كيف يشتغل Tonsa؟</h2><p class="hint">${steps.length} خطوات، وعميلك ما يحتاج يحمّل شي.</p></div>
      <ol class="steps">${steps.map(([k, t, d], i) => `<li class="step"><div class="step-art">${Art.scene(k)}</div><span class="step-n">${AR(i + 1)}</span><h3>${t}</h3><p>${d}</p></li>`).join("")}</ol></section>
    <section class="tiles">${tiles.map(([id, t, d, a]) => `<a class="tile" href="#${id}"><div class="tile-art">${Art.scene(a)}</div><div><b>${t}</b><span>${esc(d)}</span></div>${I("chev", "i chev")}</a>`).join("")}</section>`;
  $("#hSign") && ($("#hSign").onclick = showSignQR);
  bindSetup();
  const kpi = (t, v, s, tone = "") => `<div class="kpi ${tone}"><small>${t}</small><b>${v}</b><span>${s}</span></div>`;
  if (loyOnly) {
    try {
      const st = await loyalty("loyalty_stats");
      $("#hToday").textContent = AR(st.cards); $("#hGoal").textContent = `${AR(st.returned)} رجعوا مرة ثانية`;
      ring(st.cards ? st.returned / st.cards : 0);
      $("#hKpi").innerHTML = kpi("أختام آخر ٣٠ يوم", AR(st.stamps_30d), "ختم") + kpi("مكافآت تنتظر", AR(st.pending), "عميل عنده هدية", "warm") + kpi("انصرفت", AR(st.redeemed), "مكافأة") + kpi("رجعوا", AR(st.returned), "مرة ثانية أو أكثر");
    } catch (e) { $("#hKpi").innerHTML = `<p class="hint">${esc(e.message)}</p>`; }
    return;
  }
  try {
    const j = await staff("list", { tz_offset: -new Date().getTimezoneOffset() });
    S.cafe = j.cafe; S.orders = j.orders; S.today = j.today;
    j.orders.forEach((o) => S.seen.add(o.id));
    const goal = C().daily_goal || 0, o = j.orders;
    $("#hToday").textContent = AR(j.today);
    $("#hGoal").textContent = goal ? (j.today >= goal ? "وصلت هدفك اليوم 🎉" : `باقي ${AR(goal - j.today)} على هدفك`) : "";
    ring(goal ? j.today / goal : Math.min(1, j.today / 50));
    const waiting = o.filter((x) => ["received", "preparing"].includes(x.status)).length, ready = o.filter((x) => x.status === "ready").length;
    const r = o.filter((x) => x.ready_at), avg = r.length ? mins(r.reduce((a, x) => a + (Date.parse(x.ready_at) - Date.parse(x.created_at)), 0) / r.length) : null;
    const rated = o.filter((x) => x.rating), rate = rated.length ? rated.reduce((a, x) => a + x.rating, 0) / rated.length : null;
    $("#hKpi").innerHTML = kpi(wash ? "تنغسل الحين" : "تحت التحضير", AR(waiting), wash ? "سيارة" : "طلب")
      + kpi("جاهز وينتظر", AR(ready), ready ? `<a href="#orders">نادهم</a>` : "ولا واحد", ready ? "warm" : "")
      + kpi("متوسط الانتظار", avg != null ? AR(avg) + " د" : "—", "اليوم")
      + kpi("رضا العملاء", rate != null ? AR(rate.toFixed(1)) + " " + ["", "😞", "😕", "😐", "🙂", "😍"][Math.round(rate)] : "—", `${AR(rated.length)} تقييم`);
  } catch (e) { $("#hKpi").innerHTML = `<p class="hint">${esc(e.message)}</p>`; }
}
function ring(f) { const el = $("#hRing"); if (el) requestAnimationFrame(() => el.setAttribute("stroke-dasharray", `${Math.max(0.02, Math.min(1, f)) * 326.7} 400`)); }

// ===== الطلبات =====
function stopPoll() { clearInterval(S.timer); S.timer = null; }
async function refresh() {
  try {
    const j = await staff("list", { tz_offset: -new Date().getTimezoneOffset() });
    S.cafe = j.cafe; S.today = j.today;
    const fresh = j.orders.filter((o) => o.status === "received" && !S.seen.has(o.id));
    j.orders.forEach((o) => S.seen.add(o.id));
    if (!S.first && fresh.length && C().prefs?.new_order_sound !== false) ding();
    // تنبيه المدير لو عميل زعلان (الاحترافية)
    const sad = j.orders.filter((o) => o.rating && o.rating <= 2 && !S.sadSeen.has(o.id));
    sad.forEach((o) => S.sadSeen.add(o.id));
    if (!S.first && sad.length && isManager() && isPro() && C().prefs?.sad_alert !== false) { ding(); toast(`عميل زعلان ${["", "😞", "😕"][sad[0].rating]} من ${isWash() && sad[0].plate_num ? "السيارة " + sad[0].plate_num : "الطلب " + sad[0].number}. كلّمه قبل لا يمشي.`, null, 9000); }
    S.first = false;
    // الطلبات اللي ننتظر نرسل "جاهز" لها (مهلة التراجع) تبقى جاهزة عندنا
    S.orders = j.orders.map((o) => S.pending.has(o.id) ? { ...o, status: "ready" } : o);
    if ($("#board")) drawBoard(fresh.map((o) => o.id)); else if ($("#kboard")) drawKitchen(fresh.map((o) => o.id));
  } catch (e) { if ($("#board") && !S.orders.length) $("#board").innerHTML = `<div class="empty">${esc(e.message)}</div>`; }
}
function viewOrders() {
  const wash = isWash(), main = $("#main");
  const actions = `<button class="btn line" id="rush" aria-pressed="${!!C().prefs?.rush}">${I("bolt")} وضع الزحمة</button><button class="btn line" id="callAll">${I("bell")} نداء للجاهزين</button>${wash ? `<button class="btn line" id="signQR">${I("print")} باركود المغسلة</button>` : ""}`;
  main.innerHTML = top(wash ? "السيارات" : "الطلبات", wash ? "العميل يسجّل سيارته من باركود المغسلة، وتطلع هنا على طول." : "اكتب رقم الطلب، وخل العميل يمسح الباركود.", actions)
    + (expired() ? lockCard("انتهى اشتراكك", "تقدر تشوف الطلبات، بس ما تقدر تضيف جديد لين تجدد.") : "")
    + (C().prefs?.closed ? `<div class="closed-bar">${I("lock")}<span class="grow">الفرع موقوف، ما تنضاف طلبات جديدة.</span>${isManager() ? '<a class="btn sm ink" href="#settings">شغّله</a>' : ""}</div>` : "")
    + (wash ? "" : `<form class="compose" id="compose"><label class="sr" for="num">رقم الطلب</label><input class="input" id="num" inputmode="numeric" placeholder="رقم الطلب" maxlength="12" autocomplete="off" ${expired() ? "disabled" : "autofocus"}><button class="btn red" type="submit" ${expired() ? "disabled" : ""}>${I("plus")} أضف</button></form>`)
    + `<div class="strip" id="strip"></div>
    <div class="seg lanes-seg" role="group" aria-label="المرحلة">${[["received", "جديد"], ["preparing", wash ? "نغسل" : "نحضّر"], ["ready", "جاهز"]].map(([k, t]) => `<button type="button" data-lane="${k}" aria-pressed="${S.lane === k}">${t}</button>`).join("")}</div>
    <div id="board" class="board${C().prefs?.rush ? " rush" : ""}"><div class="spin"></div></div><div id="done"></div>`;
  $("#callAll").onclick = (e) => act(e.currentTarget, async () => { const r = await staff("call_all"); toast(r.orders ? `ناديت ${AR(r.orders)} ${r.orders > 2 ? "طلبات" : "طلب"}` : "ما فيه طلبات جاهزة"); });
  $("#signQR") && ($("#signQR").onclick = showSignQR);
  $("#rush").onclick = (e) => { const on = !C().prefs?.rush; S.cafe.prefs = { ...(C().prefs || {}), rush: on }; e.currentTarget.setAttribute("aria-pressed", on); $("#board").classList.toggle("rush", on); toast(on ? "وضع الزحمة: كروت أصغر وأزرار أكبر" : "رجعنا للوضع العادي"); staff("prefs", { prefs: { rush: on } }).catch(() => {}); };
  $$("[data-lane]").forEach((b) => (b.onclick = () => { S.lane = b.dataset.lane; $$("[data-lane]").forEach((x) => x.setAttribute("aria-pressed", x === b)); drawBoard(); }));
  const f = $("#compose");
  if (f) f.onsubmit = async (ev) => {
    ev.preventDefault();
    const n = latin($("#num").value); if (!n) return;
    const btn = $("button", f);
    const create = async (force) => {
      const r = await staff("create", { number: n, force });
      if (r.duplicate) {
        modal(sheetHead("الرقم مكرر") + `<p>فيه طلب رقم <b>${esc(AR(n))}</b> مفتوح اليوم. تبي تضيفه مرة ثانية؟</p><div class="row"><button class="btn red grow" id="y">أضفه</button><button class="btn line grow" data-close>لا</button></div>`,
          (m, close) => ($("#y", m).onclick = async () => { close(); await act(null, () => create(true)); }));
        return;
      }
      $("#num").value = "";
      await refresh();
      showQR(r.order, r.link);
    };
    await act(btn, () => create(false));
    $("#num")?.focus();
  };
  S.first = !S.orders.length;
  if (S.orders.length) drawBoard();
  refresh();
  S.timer = setInterval(() => { if (!document.hidden && !$(".modal")) refresh(); }, 4000);
}
function showQR(o, link) {
  const wash = isWash();
  modal(sheetHead("خل العميل يمسح الباركود") + `<div class="qr-ticket"><small class="hint">${wash ? "سيارة" : "طلب رقم"}</small><div class="no">${esc(AR(o.number))}</div>
    <div class="qr" role="img" aria-label="باركود الطلب">${qrSVG(link)}</div>
    <p class="hint">يطلع له إشعار أول ما يصير جاهز، بدون تطبيق.</p>
    <div class="row"><button class="btn line sm" id="cp">${I("copy")} انسخ الرابط</button><button class="btn red sm" data-close>تم</button></div></div>`,
    (m) => ($("#cp", m).onclick = () => navigator.clipboard?.writeText(link).then(() => toast("انسخ الرابط"))));
}
function showSignQR() {
  const link = `https://tonsa-app.github.io/w/?c=${encodeURIComponent(C().code)}`;
  modal(sheetHead("باركود المغسلة") + `<div class="qr-ticket"><p class="hint">اطبعه وعلّقه. العميل يمسحه ويسجّل سيارته وخدماته بنفسه.</p><div class="qr">${qrSVG(link)}</div>
    <div class="row"><a class="btn red sm" href="https://tonsa-app.github.io/w/sign.html?c=${encodeURIComponent(C().code)}" target="_blank" rel="noopener">${I("print")} لوحة جاهزة للطباعة</a><button class="btn line sm" id="cp">${I("copy")} الرابط</button></div></div>`,
    (m) => ($("#cp", m).onclick = () => navigator.clipboard?.writeText(link).then(() => toast("انسخ الرابط"))));
}
function drawBoard(flash = []) {
  if (!$("#board")) return $("#kboard") && drawKitchen();
  const wash = isWash(), w = C().wash || {};
  const lanes = [["received", "جديد", "var(--blue)"], ["preparing", wash ? "نغسل" : "نحضّر", "var(--coral)"], ["ready", "جاهز، ينتظر العميل", "var(--saffron)"]];
  const by = (s) => S.orders.filter((o) => o.status === s).sort((a, b) => Date.parse(a.created_at) - Date.parse(b.created_at));
  const empty = { received: wash ? "ما فيه سيارات جديدة" : "اكتب رقم الطلب فوق", preparing: "ما فيه شي تحت التحضير", ready: "لما تخلص، اضغط جاهز" };
  $("#board").innerHTML = lanes.map(([k, t, c]) => {
    const list = by(k);
    return `<section class="lane ${k}${S.lane === k ? " show" : ""}" aria-label="${t}"><div class="lane-h"><span class="dot" style="background:${c}"></span>${t}<span class="n">${AR(list.length)}</span></div>
      ${list.map((o) => ticket(o, flash.includes(o.id))).join("") || `<div class="empty">${k === "received" ? `<div class="empty-art">${Art.scene(wash ? "wash1" : "cafe2")}</div>` : ""}${empty[k]}</div>`}</section>`;
  }).join("");
  // الهدف اليومي وملخص سريع
  const goal = C().daily_goal || 0, done = S.today;
  const avg = (() => { const r = S.orders.filter((o) => o.ready_at); if (!r.length) return null; return mins(r.reduce((a, o) => a + (Date.parse(o.ready_at) - Date.parse(o.created_at)), 0) / r.length); })();
  $("#strip").innerHTML = `<div class="goal"><div class="row"><b>${wash ? "سيارات اليوم" : "طلبات اليوم"}</b><span class="grow"></span><b style="font-family:var(--num)">${AR(done)}${goal ? ` <span class="hint" style="display:inline">من ${AR(goal)}</span>` : ""}</b></div>${goal ? `<div class="bar"><i style="width:${Math.min(100, (done / goal) * 100)}%"></i></div>` : ""}</div>
    ${avg != null ? `<div class="goal" style="flex:0 1 200px"><b>متوسط الانتظار</b><div style="font:700 22px/1.4 var(--num)">${AR(avg)} دقيقة</div></div>` : ""}`;
  // اللي استلموا
  const col = S.orders.filter((o) => o.status === "collected").slice(0, 12);
  $("#done").innerHTML = col.length ? `<section class="card done-list"><h2>استلموا اليوم</h2><div class="list">${col.map((o) => `<div><b style="font:700 18px/1 var(--num);min-width:60px">${wash && o.plate_num ? plate(o) : esc(AR(o.number))}</b><span class="grow hint">${o.collected_at ? "استلم " + clock(o.collected_at) : ""}</span>${o.rating ? `<span aria-label="تقييم ${o.rating} من ٥">${["", "😞", "😕", "😐", "🙂", "😍"][o.rating]}</span>` : ""}${o.total ? `<span class="chip">${money(o.total)} ر.س</span>` : ""}<button class="btn sm ghost" data-undo="${o.id}">${I("undo")} رجّعه</button></div>`).join("")}</div></section>` : "";
  bindTickets();
}
const plate = (o) => `<span class="plate" aria-label="لوحة ${esc(o.plate_letters || "")} ${esc(o.plate_num)}"><span>${esc(o.plate_num)}</span>${o.plate_letters ? `<span>${esc(o.plate_letters)}</span>` : ""}</span>`;
function ticket(o, flash) {
  const wash = isWash(), w = C().wash || {}, now = Date.now();
  const since = Date.parse(o.started_at || o.created_at);
  const lateMin = wash ? (w.late_min || 25) : 10;
  const late = o.status !== "ready" && now - since > lateMin * 60000;
  const head = wash && o.plate_num ? plate(o) : `<span class="tk-no">${esc(AR(o.number))}</span>`;
  const meta = [
    o.status === "ready" ? `جاهز من ${AR(mins(now - Date.parse(o.ready_at || o.created_at)))} د` : `<span class="${late ? "late" : ""}">${I("clock", "i")} ${AR(mins(now - since))} دقيقة${late ? " · متأخر" : ""}</span>`,
    o.scanned_at || o.alerts ? `<span style="color:var(--green)">${I("bell", "i")} العميل ${o.alerts ? "فعّل التنبيه" : "مسح الباركود"}</span>` : `<span>${I("qr", "i")} ما مسح الباركود</span>`,
  ];
  const body = [];
  if (wash) {
    const car = [o.car_type, o.car_color].filter(Boolean).join(" · ");
    if (car) body.push(`<div>${I("car", "i")} ${esc(car)}</div>`);
    const svcs = (o.services || []).map((s) => `<span>${esc(s.name)}</span>`);
    if (o.offer?.state === "accepted") svcs.push(`<span class="extra">+ ${esc(o.offer.name)}</span>`);
    if (svcs.length) body.push(`<div class="svc">${svcs.join("")}</div>`);
    if (o.offer?.state === "pending") body.push(`<div><span class="chip ready">عرضنا ${esc(o.offer.name)}، ننتظر رده</span></div>`);
    if (o.offer?.state === "declined") body.push(`<div><span class="chip">رفض ${esc(o.offer.name)}</span></div>`);
    if (o.total) body.push(`<div><b>${money(o.total + (o.offer?.state === "accepted" ? o.offer.price : 0))} ر.س</b></div>`);
  }
  if (o.loyalty) body.push(`<div><span class="chip ${o.loyalty.rewards ? "ok" : ""}">${I("loyalty", "i")} ${o.loyalty.rewards ? "عنده مكافأة جاهزة" : `${AR(o.loyalty.stamps)} أختام`}</span></div>`);
  const main = { received: ["preparing", wash ? "بدأنا الغسيل" : "بدأنا", "ink"], preparing: ["ready", "جاهز", "saffron"], ready: ["collected", "استلم", "green"] }[o.status];
  const canOffer = wash && isPro() && ["received", "preparing"].includes(o.status) && o.offer?.state !== "pending";
  const isNew = !S.drawn.has(o.id + o.status); S.drawn.add(o.id + o.status);
  return `<article class="tk${late ? " is-late" : ""}${flash ? " flash" : ""}${isNew ? " new" : ""}" data-id="${o.id}">
    <div class="tk-top">${head}<div class="tk-meta">${meta.join("")}</div>
      <div class="tk-side">${o.phone ? `<a class="btn icon ghost sm" href="tel:${esc(o.phone)}" aria-label="اتصل بالعميل">${I("phone")}</a>` : ""}
      <div class="menu"><button class="btn icon ghost sm" data-menu aria-label="خيارات" aria-haspopup="true" aria-expanded="false">${I("more")}</button></div></div></div>
    ${body.length ? `<div class="tk-body">${body.join("")}</div>` : ""}
    <div class="tk-stub">${o.status === "ready" ? `<button class="btn line sm" data-call>${I("bell")} نداء</button>` : ""}${canOffer ? `<button class="btn line sm" data-offer>${I("sparkle")} اعرض خدمة</button>` : ""}<button class="btn ${main[2]} sm" data-go="${main[0]}">${main[0] === "collected" ? I("check") : ""}${main[1]}</button></div>
  </article>`;
}
function bindTickets() {
  $$(".tk").forEach((el) => {
    const o = S.orders.find((x) => x.id === el.dataset.id); if (!o) return;
    $("[data-go]", el).onclick = (e) => setStatus(o, e.currentTarget.dataset.go, e.currentTarget);
    $("[data-call]", el) && ($("[data-call]", el).onclick = (e) => act(e.currentTarget, () => staff("call", { order_id: o.id }), "ناديناه"));
    $("[data-offer]", el) && ($("[data-offer]", el).onclick = () => offerSheet(o));
    $("[data-menu]", el).onclick = (e) => openMenu(e.currentTarget, o);
  });
  $$("[data-undo]").forEach((b) => (b.onclick = () => { const o = S.orders.find((x) => x.id === b.dataset.undo); if (o) setStatus(o, "ready", b, true); }));
}
function openMenu(btn, o) {
  $$(".menu-pop").forEach((m) => m.remove());
  const items = [["qr", "الباركود", () => showQR(o, o.link)]];
  if (o.status !== "received") items.push(["undo", "رجّعه خطوة", () => setStatus(o, o.status === "ready" ? "preparing" : "received", null, true)]);
  items.push(["trash", "إلغاء الطلب", () => modal(sheetHead("تلغي الطلب؟") + `<p>العميل ما بيوصله شي. ما تقدر ترجعه بعدين.</p><div class="row"><button class="btn red grow" id="y">ألغِه</button><button class="btn line grow" data-close>لا</button></div>`,
    (m, close) => ($("#y", m).onclick = async () => { close(); await act(null, () => staff("status", { order_id: o.id, status: "cancelled" }), "انلغى"); refresh(); })), "danger"]);
  const pop = document.createElement("div");
  pop.className = "menu-pop"; pop.setAttribute("role", "menu");
  pop.innerHTML = items.map(([ic, t, , cls], i) => `<button role="menuitem" data-i="${i}" class="${cls || ""}">${I(ic)}${t}</button>`).join("");
  btn.parentElement.appendChild(pop); btn.setAttribute("aria-expanded", "true");
  $("button", pop).focus();
  const close = () => { pop.remove(); btn.setAttribute("aria-expanded", "false"); document.removeEventListener("click", out, true); };
  const out = (e) => { if (!pop.contains(e.target)) close(); };
  setTimeout(() => document.addEventListener("click", out, true));
  pop.onclick = (e) => { const b = e.target.closest("[data-i]"); if (!b) return; close(); items[b.dataset.i][2](); };
  pop.onkeydown = (e) => { if (e.key === "Escape") { close(); btn.focus(); } };
}
async function setStatus(o, status, btn, silent = false) {
  if (status === "ready" && !silent) {
    const w = C().wash || {};
    if (isWash() && isPro() && w.checklist_on && w.checklist?.length) return checklist(o);
    return readyWithUndo(o);
  }
  await act(btn, () => staff("status", { order_id: o.id, status, silent: true }));
  refresh();
}
// "جاهز": ننتظر ٥ ثواني قبل ما يوصل العميل، عشان لو ضغطت بالغلط تتراجع
function readyWithUndo(o, checked) {
  const local = S.orders.find((x) => x.id === o.id); if (local) local.status = "ready";
  const t = setTimeout(async () => {
    S.pending.delete(o.id);
    try { await staff("status", { order_id: o.id, status: "ready", ...(checked ? { checked } : {}) }); } catch (e) { toast(e.message); }
    refresh();
  }, 5000);
  S.pending.set(o.id, t);
  drawBoard();
  toast(`${isWash() ? "السيارة" : "الطلب"} ${AR(o.plate_num || o.number)} جاهز، نرسل للعميل…`, { label: "تراجع", run: () => { clearTimeout(t); S.pending.delete(o.id); const l = S.orders.find((x) => x.id === o.id); if (l) l.status = o.status === "ready" ? "preparing" : o.status; drawBoard(); } }, 5000);
}
function checklist(o) {
  const items = C().wash.checklist;
  modal(sheetHead("فحص قبل التسليم") + `<p class="hint">علّم اللي تأكدت منه. العميل يشوفها في تذكرته.</p>
    <div class="checks">${items.map((t, i) => `<label><input type="checkbox" value="${esc(t)}" checked id="c${i}">${esc(t)}</label>`).join("")}</div>
    <div class="row" style="margin-top:16px"><button class="btn saffron grow lg" id="y">جاهز، أرسل للعميل</button></div>`,
    (m, close) => ($("#y", m).onclick = () => { const checked = $$("input:checked", m).map((x) => x.value); close(); readyWithUndo(o, checked); }));
}
async function offerSheet(o) {
  if (!S.services) { try { S.services = (await staff("services_list")).services; } catch (e) { return toast(e.message); } }
  const have = new Set((o.services || []).map((s) => s.name));
  const list = S.services.filter((s) => !have.has(s.name));
  modal(sheetHead("اعرض خدمة إضافية") + `<p class="hint">يوصله إشعار ويوافق من تذكرته بضغطة. السعر ينضاف للمجموع.</p>
    <div class="checks">${list.map((s) => `<button class="btn line block" style="justify-content:space-between;min-height:54px;border-radius:14px" data-s="${s.id}"><span>${esc(s.name)}</span><b>${money(s.price)} ر.س</b></button>`).join("") || '<p class="empty">كل خدماتك عنده. أضف خدمات من الإعدادات.</p>'}</div>`,
    (m, close) => $$("[data-s]", m).forEach((b) => (b.onclick = async () => { await act(b, () => staff("offer", { order_id: o.id, service_id: b.dataset.s }), "انرسل العرض"); close(); refresh(); })));
}

// ===== الولاء =====
let cssIn = false;
function loyCSS() { if (cssIn || !window.LoyalCard || document.getElementById("lc-css")) return; cssIn = true; const s = document.createElement("style"); s.textContent = LoyalCard.css; document.head.appendChild(s); }
async function viewLoyalty() {
  const main = $("#main"); loyCSS();
  main.innerHTML = top("بطاقة الولاء", "ختم لكل طلب، والعميل يحفظ بطاقته في جواله.") + '<div class="spin"></div>';
  let info;
  try { info = await loyalty("loyalty_info"); S.loy = info; } catch (e) { main.innerHTML += `<div class="empty">${esc(e.message)}</div>`; return; }
  const pl = info.plan;
  if (!pl.active) {
    main.innerHTML = top("بطاقة الولاء", "اشتراك لحاله، تقدر تضيفه لمحلك.") + lockCard("بطاقة الولاء مو مفعّلة", "بطاقة أختام بشكل محلك، العميل يحفظها في جواله وترجّعه لك.") + `<div style="margin-top:18px">${loyPreview(info.loyalty)}</div>`;
    mountCard(); return;
  }
  const L = info.loyalty || {};
  main.innerHTML = top("بطاقة الولاء", L.on ? '<span class="chip ok">شغّالة</span> العملاء يجمعون أختام' : '<span class="chip">متوقفة</span> شغّلها من التصميم تحت')
    + `<div class="loy">
      <div class="grid">
        <section class="card"><h2>ختم أو مكافأة</h2><p class="hint">امسح باركود العميل من جواله وينضاف له ختم على طول. لو عنده مكافأة تطلع لك.</p>
          <button class="btn red lg block" id="scanBtn" type="button" style="margin-top:12px">${I("qr")} امسح باركود العميل</button>
          <form class="row" id="mf" style="margin-top:10px"><label class="sr" for="mem">رقم البطاقة</label><input class="input grow" id="mem" inputmode="numeric" dir="ltr" placeholder="أو اكتب الرقم تحت الباركود" autocomplete="off"><button class="btn line" type="submit">افتح</button></form>
          <div id="member" style="margin-top:14px"><div class="row" style="gap:16px;align-items:center"><div class="empty-art" style="width:150px;flex:none">${Art.scene("loy2")}</div><p class="hint">الرقم مكتوب تحت الباركود في بطاقة العميل. افتحها وتقدر تختم أو تسلّمه مكافأته.</p></div></div></section>
        ${isManager() ? '<div class="grid g4" id="kpis"></div>' : ""}
        ${isManager() ? `<section class="card"><h2>عملاء غابوا</h2><p class="hint">كانوا يجون ٣ مرات أو أكثر، وآخر زيارة قبل ٣ أسابيع.</p><div id="lapsing">${pl.pro ? '<div class="spin"></div>' : lockCard("في الولاء الاحترافية", "تعرف مين وقف يجيك وتكلمه.")}</div></section>` : ""}
        ${isManager() ? `<section class="card studio-link"><div class="grow"><h2>شكل البطاقة</h2><p class="hint">صمّمها في الاستوديو مع نقش، أو اختر من التصاميم الجاهزة.</p></div><a class="btn red" href="#design" id="toStudio">${I("sparkle")} افتح الاستوديو</a></section>` : ""}
      </div>
      <aside class="loy-stage" id="stage" aria-label="معاينة البطاقة"></aside>
    </div>`;
  $("#mf").onsubmit = (e) => { e.preventDefault(); member("member_get", e.submitter); };
  $("#scanBtn").onclick = () => scanQR(async (txt) => {
    $("#mem").value = txt.replace(/^TONSA:/i, "");
    // المسح = ختم على طول، إلا لو عنده مكافأة جاهزة نوريه الخيارين
    const g = await member("member_get", null, {}, true);
    if (g && g.card && g.card.rewards > 0) return;
    member("member_stamp", null, { n: 1 });
  });
  if (isManager()) {
    loyalty("loyalty_stats").then((s) => ($("#kpis").innerHTML = [["العملاء", s.cards], ["أختام اليوم", s.stamps_today ?? 0], ["مكافآت انصرفت اليوم", s.redeemed_today ?? 0], ["مكافآت تنتظر", s.pending]].map(([t, v]) => `<div class="kpi"><small>${t}</small><b>${AR(v)}</b></div>`).join(""))).catch(() => {});
    if (pl.pro) loyalty("loyalty_lapsing").then((r) => ($("#lapsing").innerHTML = r.customers.length ? `<div class="list">${r.customers.map((c) => `<div><b class="grow">${esc(c.name || "عميل")}</b><span class="hint">${AR(c.visits)} زيارات · آخر مرة ${date(c.updated_at)}</span><bdi dir="ltr" class="hint">${esc(c.member)}</bdi></div>`).join("")}</div>` : '<p class="empty">ما فيه أحد غاب. ممتاز!</p>')).catch(() => {});
    $("#toStudio").onclick = () => { S.dView = "card"; };
    $("#stage").innerHTML = studio(loyPreview(L), { p: L.color || "#121715", a: L.accent || "#D9BC84" }); mountCard();
  }
  if (!isManager()) { $("#stage").innerHTML = loyPreview(L); mountCard(); }
}
function loyPreview(L, stamps) {
  if (!window.LoyalCard) return "";
  const cfg = { goal: 10, color: "#121715", icon: "cup", ...L };
  return `<div class="lc-host">${LoyalCard.html({ cfg, stamps: stamps ?? Math.max(1, Math.floor((cfg.goal || 10) * 0.6)), rewards: 0, shop: { name: C().name, logo: C().theme?.logo, wash: isWash() } }, { ar: true, qr: false, prev: true, width: 320 })}</div><p class="hint" style="text-align:center">كذا تطلع عند العميل</p>`;
}
const mountCard = () => $$(".lc-host").forEach((h) => LoyalCard?.attach?.(h));
async function member(action, btn, extra = {}, quiet = false) {
  const m = latin($("#mem").value).replace(/\D/g, ""); if (!m) return;
  let r; busy(btn, true);
  try { r = await loyalty(action, { member: m, ...extra }); }
  catch (e) {
    // صرف المكافأة يحتاج رقم المدير
    if (e.code === "need_manager") return modal(sheetHead("رقم المدير") + `<p>${esc(e.message)}</p><form id="mp" class="grid"><input class="input pin-input" id="mpv" type="password" inputmode="numeric" maxlength="6" autocomplete="off" aria-label="رقم المدير"><button class="btn red" type="submit">تأكيد</button></form>`,
      (mm, close) => { $("#mpv", mm).focus(); $("#mp", mm).onsubmit = (ev) => { ev.preventDefault(); const v = latin($("#mpv", mm).value); close(); member(action, null, { ...extra, manager_pin: v }); }; });
    // الحد اليومي: المدير يقدر يزيد
    if (e.code === "daily_limit" && C().role === "manager") return modal(sheetHead("الحد اليومي") + `<p>${esc(e.message)}</p><div class="row"><button class="btn red grow" id="y">اختم ولو</button><button class="btn line grow" data-close>لا</button></div>`,
      (mm, close) => ($("#y", mm).onclick = () => { close(); member(action, null, { ...extra, over: true }); }));
    toast(e.message); return;
  } finally { busy(btn, false); }
  if (!r) return;
  if (r.recent) {
    return modal(sheetHead("ختمته قبل شوي") + `<p>هالبطاقة أخذت ختم قبل أقل من ١٠ دقايق (الختم الجاي بعد ${AR(r.wait || 10)} دقايق). أنت المدير، تبي تختم ولو؟</p><div class="row"><button class="btn red grow" id="y">اختم</button><button class="btn line grow" data-close>لا</button></div>`,
      (mm, close) => ($("#y", mm).onclick = () => { close(); member("member_stamp", null, { ...extra, force: true }); }));
  }
  const c = r.card;
  if (action === "member_stamp") { toast(c.rewards > 0 ? "انضاف الختم، وكمّل البطاقة 🎉" : "انضاف الختم"); try { navigator.vibrate?.(60); } catch (_) {} }
  if (action === "member_redeem") toast("استلم المكافأة 🎉");
  let n = 1;
  $("#member").innerHTML = `<div class="row wrap" style="gap:16px;align-items:flex-start"><div class="lc-host">${LoyalCard.html({ ...c, shop: { ...(c.shop || {}), name: C().name, logo: C().theme?.logo } }, { ar: true, qr: false, width: 300 })}</div>
    <div class="grid grow" style="min-width:220px">
      <div class="opt"><div class="grow"><b>كم ختم؟</b><span>لو طلب أكثر من شي</span></div><div class="stepper"><button type="button" id="mn" aria-label="أقل">−</button><b id="nv">${AR(1)}</b><button type="button" id="pl" aria-label="أكثر">+</button></div></div>
      <button class="btn red lg" id="stamp">${I("check")} أضف الختم</button>
      ${c.rewards > 0 ? `<button class="btn saffron lg" id="redeem">${I("gift")} سلّمه المكافأة</button>` : ""}
    </div></div>`;
  mountCard();
  const nv = () => ($("#nv").textContent = AR(n));
  $("#mn").onclick = () => { n = Math.max(1, n - 1); nv(); };
  $("#pl").onclick = () => { n = Math.min(5, n + 1); nv(); };
  $("#stamp").onclick = (e) => member("member_stamp", e.currentTarget, { n });
  $("#redeem") && ($("#redeem").onclick = (e) => member("member_redeem", e.currentTarget));
  return r;
}
// ماسح الباركود بالكاميرا (يشتغل في المتصفح وفي التطبيق)
async function scanQR(onCode) {
  let stream, stop = false, det = null;
  modal(sheetHead("امسح باركود العميل") + `<div class="scan"><video id="sv" playsinline muted></video><i></i></div><p class="hint" id="sh" style="text-align:center">وجّه الكاميرا على الباركود في جوال العميل</p>`,
    async (mm, close) => {
      const done = (txt) => { if (stop) return; stop = true; stream?.getTracks().forEach((t) => t.stop()); close(); try { navigator.vibrate?.(40); } catch (_) {} onCode(txt); };
      mm.addEventListener("close", () => { stop = true; stream?.getTracks().forEach((t) => t.stop()); });
      const obs = new MutationObserver(() => { if (!document.body.contains(mm)) { stop = true; stream?.getTracks().forEach((t) => t.stop()); obs.disconnect(); } });
      obs.observe(document.body, { childList: true, subtree: true });
      try { stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" }, audio: false }); }
      catch (_) { $("#sh", mm).textContent = "ما قدرنا نفتح الكاميرا. اسمح للمتصفح يستخدمها، أو اكتب الرقم تحت الباركود."; return; }
      const v = $("#sv", mm); v.srcObject = stream; await v.play().catch(() => {});
      if ("BarcodeDetector" in window) { try { det = new BarcodeDetector({ formats: ["qr_code"] }); } catch (_) {} }
      if (!det && !window.jsQR) await new Promise((ok) => { const sc = document.createElement("script"); sc.src = "https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js"; sc.onload = ok; sc.onerror = ok; document.head.appendChild(sc); });
      const cv = document.createElement("canvas"), cx = cv.getContext("2d", { willReadFrequently: true });
      const tick = async () => {
        if (stop) return;
        try {
          if (v.readyState >= 2) {
            let txt = null;
            if (det) { const r = await det.detect(v); txt = r[0]?.rawValue; }
            else if (window.jsQR) { const w = 480, h = Math.round(w * v.videoHeight / v.videoWidth) || 360; cv.width = w; cv.height = h; cx.drawImage(v, 0, 0, w, h); txt = jsQR(cx.getImageData(0, 0, w, h).data, w, h)?.data; }
            if (txt && /^(TONSA:)?\d{9,15}$/i.test(txt.trim())) return done(txt.trim());
          }
        } catch (_) {}
        setTimeout(tick, 160);
      };
      tick();
    });
}
const LOY_TPL = [
  { id: "noir", t: "أسود فاخر", color: "#121715", accent: "#D9BC84" },
  { id: "cream", t: "كريمي", color: "#F4EDE0", accent: "#7A4E2A" },
  { id: "red", t: "أحمر", color: "#B81F3A", accent: "#FFE2C6" },
  { id: "olive", t: "زيتوني", color: "#2F3B2A", accent: "#E6D59A" },
  { id: "sky", t: "سماوي", color: "#E7F1FA", accent: "#2A5E8C" },
  { id: "gold", t: "ذهبي", color: "#1A1408", accent: "#F5B82E" },
];
const LOY_ICONS = [["cup", "كوب"], ["iced", "مثلج"], ["croissant", "كرواسون"], ["donut", "دونات"], ["burger", "برقر"], ["pizza", "بيتزا"], ["icecream", "آيسكريم"], ["car", "سيارة"], ["drop", "قطرة"], ["sparkle", "لمعة"], ["star", "نجمة"], ["heart", "قلب"]];
function designer(L0, pl, mode = S.lMode || "ai", embedded = false) {
  S.lMode = mode;
  if (!S.dL || S.dL._code !== C().code) S.dL = { on: false, goal: 10, bonus: 0, reward_ar: "", reward_en: "", color: "#121715", icon: isWash() ? "car" : "cup", layout: "rows", corners: "round", last: "gift", ...L0, _code: C().code };
  const L = S.dL;
  const box = $("#designer");
  const saveL = async () => { const loy = Object.fromEntries(Object.entries(L).filter(([k]) => !k.startsWith("_"))); await loyalty("loyalty_save", { loyalty: loy }); };
  if (mode === "ai") {
    box.innerHTML = `<div class="row"><div class="grow"><h2>تصميم البطاقة</h2><p class="hint">التعديل يطلع للعملاء بعد ما تعتمد.</p></div>${modeSeg("ai")}</div>
      <div class="opt" style="margin-top:10px"><div class="grow"><b>البطاقة شغّالة</b><span>العملاء يجمعون أختام</span></div><label class="toggle"><input type="checkbox" id="on" ${L.on ? "checked" : ""} aria-label="تشغيل بطاقة الولاء"><span></span></label></div>
      <div id="dzHost" class="dz-card" style="margin-top:12px"></div><button class="btn red lg block" id="save" style="margin-top:12px">احفظ التصميم</button>`;
    const draw = () => { $("#stage").innerHTML = studio(loyPreview(L), { p: L.color, a: L.accent || "#D9BC84", label: L._concept }); mountCard(); };
    $$("[data-mode]", box).forEach((b) => (b.onclick = () => designer(L0, pl, b.dataset.mode)));
    $("#on").onchange = (e) => { L.on = e.target.checked; };
    $("#save").onclick = (e) => act(e.currentTarget, saveL, L.on ? "انحفظت، والبطاقة شغّالة" : "انحفظت (البطاقة متوقفة)");
    window.TonsaDesigner?.mount($("#dzHost"), { kind: "card", shop: shopCtx(), locked: false, get: () => L,
      apply: (patch, replace) => { if (replace) { const keep = { _code: L._code, on: L.on }; Object.keys(L).forEach((k) => delete L[k]); Object.assign(L, patch, keep); } else Object.assign(L, patch); draw(); },
      save: saveL });
    draw(); return;
  }
  const opt = (name, vals, cur) => `<div class="seg" role="group">${vals.map(([v, t]) => `<button type="button" data-k="${name}" data-v="${v}" aria-pressed="${cur === v}">${t}</button>`).join("")}</div>`;
  box.innerHTML = `<div class="row"><div class="grow"><h2>تصميم البطاقة</h2><p class="hint">التعديل يطلع للعملاء وفي التطبيق على طول.</p></div>${embedded ? "" : modeSeg("manual")}
      <label class="toggle"><input type="checkbox" id="on" ${L.on ? "checked" : ""} aria-label="تشغيل بطاقة الولاء"><span></span></label></div>
    <div class="grid" style="margin-top:14px">
      <div class="field"><span class="label">الشكل</span><div class="tpls">${LOY_TPL.map((t) => `<button type="button" class="tpl" data-tpl="${t.id}" aria-pressed="${L.color === t.color}"><i style="background:${t.color};--a:${t.accent}"></i>${t.t}</button>`).join("")}</div></div>
      <div class="colors"><label><input type="color" id="color" value="${L.color}"> لون البطاقة</label><label><input type="color" id="accent" value="${L.accent || "#D9BC84"}"> لون الختم</label></div>
      <div class="grid g2">
        <div class="opt"><div class="grow"><b>عدد الأختام</b><span>بعدها يستلم المكافأة</span></div><div class="stepper"><button type="button" id="gm" aria-label="أقل">−</button><b id="gv">${AR(L.goal)}</b><button type="button" id="gp" aria-label="أكثر">+</button></div></div>
        <div class="opt"><div class="grow"><b>أختام هدية</b><span>أول ما يسوي البطاقة</span></div><div class="stepper"><button type="button" id="bm" aria-label="أقل">−</button><b id="bv">${AR(L.bonus)}</b><button type="button" id="bp" aria-label="أكثر">+</button></div></div>
      </div>
      <div class="grid g2"><div class="field"><label for="ra">المكافأة</label><input class="input" id="ra" maxlength="40" value="${esc(L.reward_ar)}" placeholder="${isWash() ? "غسلة مجانية" : "مشروبك علينا"}"></div>
        <div class="field"><label for="re">المكافأة بالإنقليزي</label><input class="input" id="re" maxlength="40" dir="ltr" value="${esc(L.reward_en)}" placeholder="${isWash() ? "Free wash" : "Free drink"}"></div></div>
      <div class="field"><span class="label">الختم</span><div class="row wrap">${LOY_ICONS.map(([v, t]) => `<button type="button" class="btn sm ${L.icon === v ? "ink" : "line"}" data-icon="${v}">${t}</button>`).join("")}</div></div>
      <div class="field"><span class="label">ترتيب الأختام</span>${opt("layout", [["rows", "صفوف"], ["circle", "دائرة"], ["road", "طريق"]], L.layout)}</div>
      <div class="field"><span class="label">آخر ختم</span>${opt("last", [["gift", "هدية"], ["star", "نجمة"], ["same", "نفس الختم"]], L.last)}</div>
      <div class="field"><span class="label">الزوايا</span>${opt("corners", [["round", "دائرية"], ["sharp", "حادة"], ["ticket", "تذكرة"]], L.corners)}</div>
      <div class="field"><label for="msg">رسالة تحت البطاقة</label><input class="input" id="msg" maxlength="80" value="${esc(L.message || "")}" placeholder="شكرًا إنك معنا"></div>
      ${pl.pro ? "" : lockCard("تبي أكثر؟", "النقشات والخطوط والصور والمستويات وتنبيه العميل لما يقرّب، في الولاء الاحترافية.")}
      <button class="btn red lg" id="save">احفظ التصميم</button>
    </div>`;
  const draw = () => { $("#stage").innerHTML = studio(loyPreview(L), { p: L.color, a: L.accent || "#D9BC84", label: L._concept }); mountCard(); };
  const step = (k, d, min, max, el) => { L[k] = Math.min(max, Math.max(min, (L[k] || 0) + d)); $(el).textContent = AR(L[k]); draw(); };
  $("#gm").onclick = () => step("goal", -1, 3, 20, "#gv"); $("#gp").onclick = () => step("goal", 1, 3, 20, "#gv");
  $("#bm").onclick = () => step("bonus", -1, 0, 3, "#bv"); $("#bp").onclick = () => step("bonus", 1, 0, 3, "#bv");
  $$("[data-tpl]", box).forEach((b) => (b.onclick = () => { const t = LOY_TPL.find((x) => x.id === b.dataset.tpl); L.color = t.color; L.accent = t.accent; $("#color").value = t.color; $("#accent").value = t.accent; $$("[data-tpl]", box).forEach((x) => x.setAttribute("aria-pressed", x === b)); draw(); }));
  $$("[data-icon]", box).forEach((b) => (b.onclick = () => { L.icon = b.dataset.icon; $$("[data-icon]", box).forEach((x) => (x.className = "btn sm " + (x === b ? "ink" : "line"))); draw(); }));
  $$("[data-k]", box).forEach((b) => (b.onclick = () => { L[b.dataset.k] = b.dataset.v; $$(`[data-k=${b.dataset.k}]`, box).forEach((x) => x.setAttribute("aria-pressed", x === b)); draw(); }));
  $("#color").oninput = (e) => { L.color = e.target.value.toUpperCase(); draw(); };
  $("#accent").oninput = (e) => { L.accent = e.target.value.toUpperCase(); draw(); };
  [["#ra", "reward_ar"], ["#re", "reward_en"], ["#msg", "message"]].forEach(([s, k]) => ($(s).oninput = (e) => { L[k] = e.target.value; draw(); }));
  $("#on").onchange = (e) => { L.on = e.target.checked; };
  $$("[data-mode]", box).forEach((b) => (b.onclick = () => designer(L0, pl, b.dataset.mode)));
  $("#save").onclick = (e) => act(e.currentTarget, saveL, L.on ? "انحفظت، والبطاقة شغّالة" : "انحفظت (البطاقة متوقفة)");
  draw();
}

// ===== التقارير =====
async function viewReports(days = isPro() ? 14 : 1) {
  const main = $("#main"), wash = isWash();
  main.innerHTML = top("التقارير", isPro() ? "" : "الأساسية فيها تقرير اليوم. التفاصيل في الاحترافية.",
    isPro() ? `<div class="seg" role="group" aria-label="المدة">${[[1, "اليوم"], [7, "أسبوع"], [14, "١٤ يوم"], [30, "شهر"]].map(([d, t]) => `<button type="button" data-d="${d}" aria-pressed="${d === days}">${t}</button>`).join("")}</div>` : "") + '<div class="spin"></div>';
  $$("[data-d]").forEach((b) => (b.onclick = () => viewReports(+b.dataset.d)));
  let orders;
  try { orders = (await staff("stats", { days: Math.min(30, Math.max(days * 2, 14)) })).orders || []; } catch (e) { $(".spin").outerHTML = `<div class="empty">${esc(e.message)}</div>`; return; }
  const now = Date.now(), dayMs = 864e5;
  const start = days === 1 ? new Date().setHours(0, 0, 0, 0) : now - days * dayMs;
  const prevStart = start - (days === 1 ? dayMs : days * dayMs);
  const inR = orders.filter((o) => Date.parse(o.created_at) >= start && o.status !== "cancelled");
  const prev = orders.filter((o) => { const t = Date.parse(o.created_at); return t >= prevStart && t < start && o.status !== "cancelled"; });
  const cancelled = orders.filter((o) => Date.parse(o.created_at) >= start && o.status === "cancelled");
  const sum = (l) => {
    const w = l.filter((o) => o.ready_at).map((o) => (Date.parse(o.ready_at) - Date.parse(o.created_at)) / 60000);
    const r = l.filter((o) => o.rating).map((o) => o.rating);
    const m = l.reduce((a, o) => a + (Number(o.total) || 0) + (o.offer?.state === "accepted" ? Number(o.offer.price) || 0 : 0), 0);
    return { n: l.length, wait: w.length ? w.reduce((a, b) => a + b, 0) / w.length : null, rate: r.length ? r.reduce((a, b) => a + b, 0) / r.length : null, rated: r.length, money: m };
  };
  const a = sum(inR), b = sum(prev);
  const delta = (x, y, good = true) => { if (x == null || !y) return ""; const d = (x - y) / y; if (Math.abs(d) < 0.01) return ""; const up = d > 0; return `<span class="delta ${up === good ? "up" : "down"}">${up ? "▲" : "▼"} ${AR(Math.round(Math.abs(d) * 100))}٪</span>`; };
  const kpi = (t, v, s, d = "") => `<div class="kpi"><small>${t}</small><b>${v}</b><span>${s} ${d}</span></div>`;
  const faces = ["", "😞", "😕", "😐", "🙂", "😍"];
  // ساعات الزحمة
  const hours = Array(24).fill(0); inR.forEach((o) => hours[new Date(o.created_at).getHours()]++);
  const h0 = hours.findIndex((x) => x), h1 = 23 - [...hours].reverse().findIndex((x) => x);
  const hs = h0 < 0 ? [] : hours.slice(h0, h1 + 1).map((n, i) => ({ n, h: h0 + i }));
  const peak = Math.max(1, ...hours);
  const hrLabel = (h) => AR(((h + 11) % 12) + 1) + (h < 12 ? "ص" : "م");
  // الأيام
  const dayList = days > 1 ? [...Array(days)].map((_, i) => { const d = new Date(now - (days - 1 - i) * dayMs); d.setHours(0, 0, 0, 0); const n = inR.filter((o) => { const t = new Date(o.created_at); return t.toDateString() === d.toDateString(); }).length; return { d, n }; }) : [];
  const dPeak = Math.max(1, ...dayList.map((x) => x.n));
  // الخدمات
  const svc = {}; inR.forEach((o) => { (o.services || []).forEach((s) => { svc[s.name] = svc[s.name] || { n: 0, m: 0 }; svc[s.name].n++; svc[s.name].m += Number(s.price) || 0; }); if (o.offer?.state === "accepted") { const k = o.offer.name; svc[k] = svc[k] || { n: 0, m: 0 }; svc[k].n++; svc[k].m += Number(o.offer.price) || 0; } });
  const svcList = Object.entries(svc).sort((x, y) => y[1].n - x[1].n).slice(0, 6), svcMax = Math.max(1, ...svcList.map((x) => x[1].n));
  const sad = inR.filter((o) => o.rating && o.rating <= 2).sort((x, y) => Date.parse(y.created_at) - Date.parse(x.created_at));
  const late = inR.filter((o) => o.ready_at && (Date.parse(o.ready_at) - Date.parse(o.started_at || o.created_at)) / 60000 > (wash ? C().wash?.late_min || 25 : 10));
  const unit = wash ? "سيارة" : "طلب";
  $(".spin").outerHTML = `<div class="grid">
    <div class="grid g4">
      ${kpi(wash ? "السيارات" : "الطلبات", AR(a.n), days === 1 ? "اليوم" : `آخر ${AR(days)} يوم`, delta(a.n, b.n))}
      ${kpi("متوسط الانتظار", a.wait != null ? AR(Math.round(a.wait)) + " د" : "—", "من الطلب لين جاهز", delta(a.wait, b.wait, false))}
      ${kpi("رضا العملاء", a.rate != null ? AR(a.rate.toFixed(1)) + " " + faces[Math.round(a.rate)] : "—", `${AR(a.rated)} تقييم`, delta(a.rate, b.rate))}
      ${wash || a.money ? (isPro() ? kpi("الدخل", money(a.money) + " ر.س", "من الخدمات", delta(a.money, b.money)) : `<div class="kpi"><small>الدخل</small><b style="font-size:18px;color:var(--muted)">${I("lock", "i")} الاحترافية</b></div>`) : kpi("الملغية", AR(cancelled.length), unit)}
    </div>
    ${isPro() ? `<div class="grid g2">
      <section class="card"><h2>ساعات الزحمة</h2><p class="hint">${hs.length ? `أزحم وقت الساعة ${hrLabel(hours.indexOf(peak))}` : "ما فيه بيانات للحين"}</p>
        <div class="bars" role="img" aria-label="عدد الطلبات بالساعة">${hs.map((x) => `<div class="b${x.n === peak ? " peak" : ""}" title="${hrLabel(x.h)}: ${AR(x.n)}"><i style="height:${Math.round((x.n / peak) * 120) + 3}px"></i><span>${hrLabel(x.h)}</span></div>`).join("")}</div></section>
      <section class="card"><h2>${days > 1 ? "كل يوم" : "مقارنة"}</h2><p class="hint">${days > 1 ? `أكثر يوم: ${AR(dPeak)} ${unit}` : "اليوم مقابل أمس"}</p>
        ${days > 1 ? `<div class="bars" role="img" aria-label="الطلبات كل يوم">${dayList.map((x) => `<div class="b${x.n === dPeak ? " peak" : ""}" title="${x.d.toLocaleDateString("ar-SA-u-nu-arab", { weekday: "long", day: "numeric" })}: ${AR(x.n)}"><i style="height:${Math.round((x.n / dPeak) * 120) + 3}px"></i><span>${AR(x.d.getDate())}</span></div>`).join("")}</div>`
        : `<div class="cmp">${[["العدد", a.n, b.n, true, AR], ["الانتظار (دقيقة)", a.wait, b.wait, false, (v) => AR(Math.round(v))], ["الرضا", a.rate, b.rate, true, (v) => AR(v.toFixed(1))]].map(([t, x, y, g, f]) => `<div><span class="grow">${t}</span><b>${x != null ? f(x) : "—"}</b><span class="hint">أمس ${y != null ? f(y) : "—"}</span>${delta(x, y, g)}</div>`).join("")}</div>`}</section>
    </div>
    <div class="grid g2">
      ${wash ? `<section class="card"><h2>أكثر الخدمات</h2><div class="cmp">${svcList.map(([n, v]) => `<div><span style="min-width:110px">${esc(n)}</span><div class="hbar grow"><i style="width:${(v.n / svcMax) * 100}%"></i></div><b>${AR(v.n)}</b><span class="hint">${money(v.m)} ر.س</span></div>`).join("") || '<p class="empty">ما فيه خدمات للحين</p>'}</div></section>` : ""}
      <section class="card"><h2>عملاء زعلانين</h2><p class="hint">قيّموا بـ 😞 أو 😕. كلّمهم قبل ما يكتبون في قوقل.</p>
        <div class="list">${sad.slice(0, 8).map((o) => `<div><span style="font-size:22px">${faces[o.rating]}</span><b class="grow" style="font-family:var(--num)">${wash && o.plate_num ? plate(o) : AR(o.number)}</b><span class="hint">${date(o.created_at)} · ${clock(o.created_at)}</span></div>`).join("") || '<p class="empty">ولا واحد زعلان 👏</p>'}</div></section>
      <section class="card"><h2>متأخرة وملغية</h2><div class="cmp"><div><span class="grow">تأخرت أكثر من ${AR(wash ? C().wash?.late_min || 25 : 10)} دقيقة</span><b>${AR(late.length)}</b></div><div><span class="grow">انلغت</span><b>${AR(cancelled.length)}</b></div></div></section>
    </div>
    <section class="card"><div class="row wrap"><div class="grow"><h2>شارك التقرير</h2><p class="hint">نزّله Excel، أو أرسل ملخص الأسبوع لنفسك أو لشريكك على الواتساب.</p></div>
      <button class="btn line" id="csv">${I("print")} تنزيل Excel</button><a class="btn green" id="waSum" target="_blank" rel="noopener">${I("phone")} ملخص الأسبوع</a></div></section>
    ${C().has_branches ? '<section class="card" id="branches"><h2>مقارنة الفروع</h2><p class="hint">آخر ٧ أيام.</p><div class="spin"></div></section>' : ""}` : lockCard("تقارير أكثر في الاحترافية", "ساعات الزحمة، المقارنة بالأسبوع اللي قبل، الدخل، العملاء الزعلانين، تنزيل Excel ومقارنة الفروع.")}
  </div>`;
  if (!isPro()) return;
  // تنزيل Excel (CSV يفتح في Excel بالعربي)
  $("#csv").onclick = () => {
    const st = { received: "جديد", preparing: "يتحضّر", ready: "جاهز", collected: "استلم", cancelled: "ملغي" };
    const rows = [["التاريخ", "الوقت", wash ? "اللوحة" : "رقم الطلب", "الحالة", "الانتظار (دقيقة)", "التقييم", "المبلغ"]].concat(
      orders.filter((o) => Date.parse(o.created_at) >= start).map((o) => { const d = new Date(o.created_at); return [d.toLocaleDateString("en-CA"), d.toTimeString().slice(0, 5), wash && o.plate_num ? `${o.plate_letters || ""} ${o.plate_num}` : o.number, st[o.status] || o.status, o.ready_at ? Math.round((Date.parse(o.ready_at) - Date.parse(o.created_at)) / 60000) : "", o.rating || "", (Number(o.total) || 0) + (o.offer?.state === "accepted" ? Number(o.offer.price) || 0 : 0)]; }));
    const csv = "\ufeff" + rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\r\n");
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" })); a.download = `Tonsa-${C().code}-${new Date().toLocaleDateString("en-CA")}.csv`; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000); toast("نزل الملف");
  };
  // ملخص الأسبوع على الواتساب
  const wk = orders.filter((o) => Date.parse(o.created_at) >= now - 7 * dayMs && o.status !== "cancelled"), ws = sum(wk);
  const pw = orders.filter((o) => { const t = Date.parse(o.created_at); return t >= now - 14 * dayMs && t < now - 7 * dayMs && o.status !== "cancelled"; }), ps = sum(pw);
  const ch = (x, y) => (x != null && y ? ` (${x >= y ? "+" : "−"}${Math.round(Math.abs((x - y) / y) * 100)}٪)` : "");
  const msg = `📊 ملخص أسبوع ${C().name}\n${wash ? "السيارات" : "الطلبات"}: ${ws.n}${ch(ws.n, ps.n)}\nمتوسط الانتظار: ${ws.wait != null ? Math.round(ws.wait) + " دقيقة" : "—"}\nرضا العملاء: ${ws.rate != null ? ws.rate.toFixed(1) + " من ٥" : "—"}${ws.money ? `\nالدخل: ${Math.round(ws.money)} ريال${ch(ws.money, ps.money)}` : ""}\n\nمن Tonsa`;
  $("#waSum").href = "https://wa.me/?text=" + encodeURIComponent(msg);
  // مقارنة الفروع
  if (C().has_branches) staff("group_stats", { days: 7 }).then((r) => {
    const max = Math.max(1, ...r.branches.map((b) => b.orders));
    $("#branches").innerHTML = `<h2>مقارنة الفروع</h2><p class="hint">آخر ٧ أيام.</p><div class="cmp">${r.branches.sort((a, b) => b.orders - a.orders).map((b) => `<div><b style="min-width:120px;font-family:inherit">${esc(b.name)}${b.id === C().id ? ' <span class="chip">أنت</span>' : ""}</b><div class="hbar grow"><i style="width:${(b.orders / max) * 100}%"></i></div><b>${AR(b.orders)}</b><span class="hint">${b.avg_prep != null ? AR(Math.round(b.avg_prep)) + " د" : "—"} · ${b.avg_rating != null ? AR(b.avg_rating.toFixed(1)) : "—"}</span></div>`).join("")}</div>`;
  }).catch((e) => { $("#branches .spin").outerHTML = `<p class="hint">${esc(e.message)}</p>`; });
}

// ===== التصميم (شاشة العميل) =====
const PRESETS = [
  ["tonsa", "🔔", "Tonsa", "#E5303C", "#F5B82E", "#1B1418", "glow", "spotlight"], ["coffee", "☕", "كوفي", "#B5763C", "#F2D3A2", "#140C07", "glow", "ticket"],
  ["specialty", "🫘", "مختصة", "#3B2A20", "#D9A066", "#FFFFFF", "light", "minimal"], ["burger", "🍔", "برقر", "#E8541E", "#FFC93C", "#1A0D05", "solid", "split"],
  ["pizza", "🍕", "بيتزا", "#D7263D", "#F4D35E", "#0F0A0A", "glow", "ticket"], ["shawarma", "🌯", "شاورما", "#F2A900", "#FF5A36", "#120C02", "glow", "neon"],
  ["sweets", "🧁", "حلويات", "#E85D8A", "#FFD1DF", "#FFFFFF", "light", "ticket"], ["juice", "🍹", "عصير", "#FF7A1A", "#9BE15D", "#FFFFFF", "solid", "minimal"],
  ["icecream", "🍦", "آيسكريم", "#4BA3E3", "#FFB3D9", "#FFFFFF", "light", "split"], ["tea", "🫖", "شاي", "#1FA57A", "#C9F2DE", "#05140F", "glow", "minimal"],
  ["bakery", "🥐", "مخبز", "#C98B4B", "#FFE7A3", "#FFFFFF", "light", "spotlight"], ["night", "🌙", "ليلي", "#4C6FFF", "#9EE7FF", "#060914", "glow", "neon"],
  ["gold", "✨", "ذهبي", "#C9A227", "#FFE7A3", "#0C0A06", "glow", "spotlight"],
];
const TONES = [["tonsa", "Tonsa"], ["bell", "جرس"], ["chime", "رنين"], ["marimba", "ماريمبا"], ["harp", "هارب"], ["happy", "فرح"], ["soft", "هادي"], ["oriental", "شرقي"], ["digital", "رقمي"], ["alert", "تنبيه"], ["cup", "فنجال"], ["drops", "قطرات"], ["horn", "بوق"]];
// المصمم يعدّل على نفس المسودة اللي في اليدوي، فالتنقل بينهم ما يضيّع شي
const modeSeg = (cur, withKits = false) => `<div class="seg dz-mode" role="group" aria-label="طريقة التصميم"><button type="button" data-mode="ai" aria-pressed="${cur === "ai"}">${I("sparkle")} نقش</button>${withKits ? `<button type="button" data-mode="kits" aria-pressed="${cur === "kits"}">${I("star")} جاهزة</button>` : ""}<button type="button" data-mode="manual" aria-pressed="${cur === "manual"}">يدوي</button></div>`;
function shopCtx() { let st = null; try { st = JSON.parse(localStorage.getItem("tonsa.setup." + C().code) || "null"); } catch {} const ob = C().onboarding || {}, t = ob.type || st?.type;
  return { name: C().name, kind: C().kind, city: C().prefs?.city || ob.city || "", type: { cafe: "coffee", restaurant: "restaurant", bakery: "bakery", juice: "juice", truck: "burger", wash: "carwash" }[t] || null }; }
// استوديو المعاينة: الخلفية تتلوّن بألوان المحل، وبطاقة ألوان، وإشعار ينزل
const HEXN = (h) => (h || "").toUpperCase();
function studio(inner, o) {
  const sw = [o.p, o.a, o.b].filter(Boolean);
  return `<div class="studio" style="--sp:${o.p};--sa:${o.a};--sb:${o.b || o.p}">
    <div class="st-blob b1"></div><div class="st-blob b2"></div><div class="st-grain"></div>
    ${o.notif ? `<div class="st-notif"><span class="al-ic">${o.notif.logo ? `<img src="${esc(o.notif.logo)}" alt="">` : "T"}</span><div><b>${esc(o.notif.title)}</b><small>${esc(o.notif.body)}</small></div><time>الآن</time></div>` : ""}
    <div class="st-obj">${inner}<i class="st-sweep" aria-hidden="true"></i></div>
    <div class="st-chip">${o.label ? `<b>«${esc(o.label)}»</b>` : "<b>تصميمك</b>"}<span>${sw.map((c) => `<i style="background:${c}" title="${HEXN(c)}"></i>`).join("")}</span></div>
  </div>`;
}
// ألوان: نخلط لونين (للبطاقة اللي تمشي على هوية البيجر)
const mixHex = (a, b, t) => { const p = (h) => [1, 3, 5].map((i) => parseInt(h.substr(i, 2), 16)); const x = p(a), y = p(b); return "#" + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, "0")).join("").toUpperCase(); };
const lumHex = (h) => { const c = [1, 3, 5].map((i) => parseInt(h.substr(i, 2), 16) / 255); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
function cardFromTheme(T) { return T.style === "light" ? { color: T.primary, accent: lumHex(T.background) > .8 ? T.background : "#FFFFFF" } : { color: lumHex(T.background) < .06 ? mixHex(T.background, T.primary, .25) : T.background, accent: T.accent }; }

// ===== مُخرجات الاستوديو: كل شي بنفس الهوية =====
function pagerScreen(T, name) {
  const light = T.style === "light", bg = T.style === "glow" ? `radial-gradient(120% 80% at 50% 0%,${T.primary},${T.background} 70%)` : T.style === "solid" ? T.primary : T.background;
  const ink = light ? "#1B1418" : "#fff";
  return `<div class="screen-prev" style="background:${bg};color:${ink}"><div>${T.logo ? `<img src="${esc(T.logo)}" alt="" style="width:56px;height:56px;border-radius:16px;object-fit:cover;margin-bottom:8px">` : ""}<div style="font-weight:700;opacity:.85">${esc(name)}</div>
    <div class="s" style="margin-top:14px">${esc(T.headline || "طلبك رقم")}</div>
    <div style="font:700 ${T.layout === "minimal" ? 64 : 84}px/1 var(--num);color:${light ? T.primary : T.layout === "neon" ? T.accent : ink};${T.layout === "neon" ? `text-shadow:0 0 24px ${T.accent}` : ""}${T.layout === "ticket" ? `;background:${light ? "#fff" : "rgba(255,255,255,.12)"};border-radius:20px;padding:14px 22px;display:inline-block;margin-top:6px` : ""}">${AR(27)}</div>
    <div class="t" style="margin-top:16px;color:${T.accent}">${esc(T.ready_title || "طلبك جاهز!")}</div><div class="s">${esc(T.ready_subtitle || "تفضّل استلمه من الكاونتر")}</div></div></div>`;
}
const OUT = {
  pager: (T, L, n) => `<div class="phone-prev"><span class="st-island" style="--a:${T.accent}"><i></i><b>${AR(27)}</b><em>${esc((T.ready_title || "جاهز").slice(0, 12))}</em></span><div class="screen-prev tkm-screen">${ticketMock(T, n, S.dReady !== false)}</div></div>`,
  card: (T, L) => loyPreview(L),
  tv: (T, L, n) => { const dark = T.style === "light" ? T.primary : T.background; return `<div class="tv-prev" style="--p:${T.primary};--a:${T.accent};--b:${dark}"><div class="tv-h"><span class="tv-lg">${T.logo ? `<img src="${esc(T.logo)}" alt="">` : esc(n.charAt(0))}</span><b>${esc(n)}</b><time>${AR("9:41")}</time></div>
    <div class="tv-body"><div class="tv-hero"><small>جاهز الحين</small>${AR(27)}</div><div class="tv-tiles">${[26, 24, 22].map((x) => `<span>${AR(x)}</span>`).join("")}</div><div class="tv-prep"><small>نحضّره</small>${[28, 29, 30, 31].map((x) => `<span>${AR(x)}</span>`).join("")}</div></div>
    <div class="tv-foot">امسح الكود عند الكاشير <em>وخل جوالك يرن</em></div></div><div class="tv-stand"></div>`; },
  poster: (T, L, n) => `<div class="poster-prev" style="--p:${T.style === "light" ? T.primary : T.primary};--a:${T.accent}"><div class="pp-brand"><span>${T.logo ? `<img src="${esc(T.logo)}" alt="">` : esc(n.charAt(0))}</span>${esc(n)}</div>
    <h4>لا تنتظر واقف<br>جوالك بيرن</h4><div class="pp-pager"><div class="pp-qr">${qrSVG(`${SITE}/q/?c=${C().code}`) || '<i></i>'}</div><div class="pp-dots"><i></i><i></i><i></i></div></div>
    <div class="pp-steps"><span>امسح الكود</span><span>اكتب رقم طلبك</span><span>جوالك يرن</span></div><small class="pp-foot">بدون تطبيق · Tonsa</small></div>`,
  notif: (T, L, n) => `<div class="lock-prev" style="--p:${T.primary};--b:${T.style === "light" ? T.primary : T.background}"><div class="lk-time">${AR("9:41")}</div><div class="lk-date">السبت ٥ ديسمبر</div>
    <div class="lk-n"><span class="al-ic">${T.logo ? `<img src="${esc(T.logo)}" alt="">` : "T"}</span><div><div class="al-top"><b>Tonsa</b><small>الآن</small></div><b>${esc(T.ready_title || "طلبك جاهز 🎉")}</b><p>طلب رقم ${AR(27)} جاهز في ${esc(n)}، تفضل استلمه.</p></div></div>
    <div class="lk-live" style="--a:${T.accent}"><b>${esc(n)}</b><span>${AR(27)}</span><em>${esc(T.ready_title || "جاهز")}</em><i></i></div></div>`,
};
const OUT_TABS = [["pager", "البيجر", "phone"], ["card", "البطاقة", "loyalty"], ["tv", "شاشة الانتظار", "tv"], ["poster", "اللوحة المطبوعة", "print"], ["notif", "التنبيه", "bell"]];

// تذكرة العميل مصغرة: نفس اللي يشوفه العميل في جواله (الرقم والشريط باللون الأساسي، ولحظة «جاهز» بالثاني)
const lumOf = (h) => { const c = [1, 3, 5].map((i) => parseInt(String(h).substr(i, 2), 16) / 255).map((x) => x <= .03928 ? x / 12.92 : Math.pow((x + .055) / 1.055, 2.4)); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
function ticketMock(T, name, ready = true, cls = "") {
  const p = T.primary || "#E5303C", a = T.accent || "#F5B82E", sink = lumOf(a) > .3 ? "#1F1200" : "#FFFFFF";
  const c = { p, a, paper: "#FFFFFF" }, mo = T.motif || "";
  const back = window.Motif?.back(mo, c) || "";
  return `<div class="tkm ${cls}" style="--p:${p};--a:${a};--sink:${sink}">
    <div class="tkm-shop"><i>${T.logo ? `<img src="${esc(T.logo)}" alt="">` : esc((name || "T").trim().charAt(0))}</i>${esc(name)}</div>
    <div class="tkm-t"><div class="tkm-top${window.Motif?.html(mo, c) ? " has-m" : ""}" style="${back ? `background:${back},#fff` : ""}">${window.Motif?.html(mo, c) || ""}<small>${esc(T.headline || "رقم طلبك")}</small><b>${AR(27)}</b></div>
    <div class="tkm-stub${ready ? " r" : ""}"><b>${esc(ready ? (T.ready_title || "طلبك جاهز") : (T.waiting_title || "نحضّر طلبك"))}</b><span>${esc(ready ? (T.ready_subtitle || "تفضّل استلمه من الكاونتر") : "بنرسل لك تنبيه أول ما يجهز")}</span></div></div>
    <div class="tkm-track"><i></i><i></i><i${ready ? "" : ' class="off"'}></i><i class="off"></i></div>
  </div>`;
}
function kitArt(k) {
  const L = k.L;
  return `<div class="kt-art" style="--p:${k.T.primary};--a:${k.T.accent}">
    ${ticketMock(k.T, C().name, true, "kt-tk")}
    <div class="kt-card" style="background:${L.color};color:${L.accent}"><div class="kt-ch"><span style="background:${L.accent};color:${L.color}">${esc(C().name.trim().charAt(0))}</span><b>${esc(C().name)}</b></div><div class="kt-st">${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<i style="${i < 5 ? `background:${L.accent}` : `box-shadow:inset 0 0 0 1.5px ${L.accent}`}"></i>`).join("")}</div></div>
  </div>`;
}

function viewDesign(mode = S.dMode || "ai") {
  S.dMode = mode; loyCSS();
  const main = $("#main"), lo = isLoyaltyOnly();
  const canTheme = isPro() && !lo, hasLoy = !!C().loyalty_plan?.active;
  if (!S.dT || S.dT._code !== C().code) S.dT = { primary: "#E5303C", accent: "#F5B82E", background: "#1B1418", style: "glow", layout: "spotlight", sound: "tonsa", show_ready: true, ...(C().theme || {}), _code: C().code, _name: C().name };
  if (!S.dL || S.dL._code !== C().code) S.dL = { on: false, goal: 10, bonus: 0, reward_ar: "", color: "#121715", icon: isWash() ? "car" : "cup", layout: "rows", corners: "round", last: "gift", ...(C().loyalty || {}), _code: C().code };
  const T = S.dT, L = S.dL;
  const tabs = OUT_TABS.filter(([k]) => lo ? ["card", "poster"].includes(k) : k !== "card" || hasLoy);
  if (!tabs.some(([k]) => k === S.dView)) S.dView = tabs[0][0];
  if (S.dSync === undefined) S.dSync = true;
  const locked = !canTheme && !hasLoy;
  const saveNote = lo ? (hasLoy ? "" : "التصميم يتحفظ مع اشتراك بطاقة الولاء.") : !isPro() ? "البيجر يتحفظ في الاحترافية" + (hasLoy ? "، والبطاقة تتحفظ عادي." : ".") : "";
  const cats = window.TonsaKitCats || [];
  const kitsHtml = `<section class="card kits-wrap"><div class="row wrap" style="justify-content:space-between;gap:10px"><div><h2>تصاميم جاهزة</h2><p class="hint">كل تصميم هوية كاملة: البيجر والبطاقة والشاشات واللوحة. اختر وحدة وعدّل عليها مع نقش.</p></div></div>
      <div class="kt-cats" role="group">${cats.map(([k, t]) => `<button type="button" data-cat="${k}" aria-pressed="${(S.kitCat || "all") === k}">${t}</button>`).join("")}</div>
      <div class="kt-grid">${(window.TonsaKits || []).filter((k) => (S.kitCat || "all") === "all" || k.cat === S.kitCat).map((k) => `<article class="kt${T._concept === k.name ? " on" : ""}">${kitArt(k)}<div class="kt-meta"><div class="grow"><b>${esc(k.name)}</b><small>${esc(k.tag)}</small></div><button type="button" class="btn sm ${T._concept === k.name ? "ink" : "red"}" data-kit="${k.id}">${T._concept === k.name ? I("check") + " مطبّق" : "طبّقه"}</button></div></article>`).join("")}</div></section>`;
  const seg = (k, vals) => `<div class="seg" role="group">${vals.map(([v, t]) => `<button type="button" data-k="${k}" data-v="${v}" aria-pressed="${T[k] === v}" ${!canTheme ? "disabled" : ""}>${t}</button>`).join("")}</div>`;
  const txt = (k, label, ph, max) => `<div class="field"><label for="t_${k}">${label}</label><input class="input" id="t_${k}" data-t="${k}" maxlength="${max}" value="${esc(T[k] || "")}" placeholder="${esc(ph)}" ${!canTheme ? "disabled" : ""}></div>`;
  const manual = lo ? "" : `<section class="card"><h2>قوالب جاهزة</h2><p class="hint">اختر واحد وعدّل عليه.</p><div class="presets">${PRESETS.map((p) => `<button type="button" class="preset" data-p="${p[0]}" ${!canTheme ? "disabled" : ""}><i style="background:${p[6] === "light" ? p[5] : `radial-gradient(circle at 50% 30%,${p[3]},${p[5]})`};color:${p[4]}">${p[1]}</i><span>${p[2]}</span></button>`).join("")}</div></section>
      <section class="card grid"><h2>الهوية</h2>
        <div class="row wrap"><span class="logo" id="logoPrev" style="width:64px;height:64px;border-radius:18px;background:var(--field);display:grid;place-items:center;overflow:hidden">${T.logo ? `<img src="${esc(T.logo)}" alt="شعارك" style="width:100%;height:100%;object-fit:cover">` : I("plus")}</span>
          <label class="btn line sm" ${!canTheme ? 'aria-disabled="true"' : ""}>ارفع الشعار<input type="file" id="logo" accept="image/png,image/jpeg" class="sr" ${!canTheme ? "disabled" : ""}></label>${T.logo ? '<button class="btn ghost sm" id="nologo">شيل الشعار</button>' : ""}</div>
        <div class="field"><label for="nm">اسم المحل</label><input class="input" id="nm" maxlength="40" value="${esc(T._name)}" ${!canTheme ? "disabled" : ""}></div>
        <div class="colors">${[["primary", "الأساسي"], ["accent", "الثانوي"], ["background", "الخلفية"]].map(([k, t]) => `<label><input type="color" data-c="${k}" value="${T[k]}" ${!canTheme ? "disabled" : ""}> ${t}</label>`).join("")}</div>
        <div class="field"><span class="label">الأسلوب</span>${seg("style", [["glow", "توهج"], ["solid", "لون سادة"], ["light", "فاتح"]])}</div>
        <div class="field"><span class="label">النقش على التذكرة</span>${seg("motif", [["", "بدون"], ["classic", "إطار"], ["najdi", "نجدي"], ["hijazi", "حجازي"], ["sadu", "سدو"], ["retro", "ريترو"], ["modern", "دائرة"], ["soft", "مموّج"], ["ramadan", "نجوم"], ["national", "وطني"]])}</div>
        <div class="field"><span class="label">الترتيب (التطبيق والتلفزيون)</span>${seg("layout", [["spotlight", "كلاسيك"], ["ticket", "تذكرة"], ["split", "نصّين"], ["minimal", "بسيط"], ["neon", "نيون"]])}</div>
      </section>
      <section class="card grid"><h2>الكلام</h2>
        ${txt("headline", "العنوان", "طلبك رقم", 40)}${txt("waiting_title", "وهو ينتظر", "نحضّر طلبك", 40)}${txt("ready_title", "لما يجهز", "طلبك جاهز!", 40)}${txt("ready_subtitle", "تحتها", "تفضّل استلمه من الكاونتر", 80)}${txt("instruction", "تعليمات المسح", "امسح الباركود عشان يوصلك تنبيه", 90)}
      </section>
      <section class="card"><h2>نغمة النداء</h2><p class="hint">اضغط عشان تسمعها.</p><div class="row wrap">${TONES.map(([v, t]) => `<button type="button" class="btn sm ${T.sound === v ? "ink" : "line"}" data-tone="${v}" ${!canTheme ? "disabled" : ""}>${I("play", "i")} ${t}</button>`).join("")}</div></section>`;
  main.innerHTML = top("استوديو التصميم", "هوية وحدة تمشي على كل شي: البيجر، البطاقة، الشاشات، واللوحة المطبوعة.", modeSeg(mode, true))
    + (saveNote ? `<div class="closed-bar" style="background:color-mix(in srgb,var(--saffron) 16%,var(--card))">${I("lock")}<span class="grow">${saveNote} تقدر تجرّب كل شي وتشوف المعاينة.</span>${isManager() ? '<a class="btn sm ink" href="#plan">الباقات</a>' : ""}</div>` : "")
    + `<div class="loy studio-page"><div class="grid">
      ${mode === "ai" ? '<section class="card dz-card" id="dzHost"></section>' : mode === "kits" ? kitsHtml : (S.dView === "card" || lo ? '<section class="card" id="designer"></section>' : manual)}
      ${!lo && hasLoy ? `<label class="opt sync-opt"><div class="grow"><b>البطاقة تمشي على ألوان البيجر</b><span>لما تغيّر ألوان البيجر، البطاقة تتلوّن معه</span></div><span class="toggle"><input type="checkbox" id="sync" ${S.dSync ? "checked" : ""} aria-label="البطاقة تمشي على ألوان البيجر"><span></span></span></label>` : ""}
      <button class="btn red lg" id="save" ${locked ? "disabled" : ""}>${I("check")} اعتمد الهوية</button>
    </div><aside class="loy-stage" aria-label="معاينة"><div class="out-tabs" role="tablist">${tabs.map(([k, t, ic]) => `<button type="button" role="tab" data-out="${k}" aria-selected="${S.dView === k}">${I(ic)}<span>${t}</span></button>`).join("")}</div><div id="stage"></div></aside></div>`;
  const draw = () => {
    const v = S.dView, label = v === "card" ? (L._concept || T._concept) : T._concept;
    const colors = v === "card" ? { p: L.color, a: L.accent || "#D9BC84", b: L.color } : { p: T.primary, a: T.accent, b: T.style === "light" ? T.primary : T.background };
    $("#stage").innerHTML = studio(OUT[v](T, L, T._name), { ...colors, label, notif: v === "pager" ? { logo: T.logo, title: T.ready_title || "طلبك جاهز 🎉", body: `طلب رقم ${AR(27)} جاهز في ${T._name}` } : null });
    if (v === "card") mountCard();
  };
  const syncCard = () => { if (S.dSync && hasLoy && !lo) Object.assign(L, cardFromTheme(T)); };
  const applyKit = (k) => { const fx = window.TonsaDesigner?.fixPager?.(k.T); Object.assign(T, k.T, fx?.patch || {}, { _concept: k.name }); Object.assign(L, k.L, { _concept: k.name }); if (!k.L.icon) L.icon = isWash() ? "car" : L.icon; draw(); };
  const saveIt = async () => {
    const done = [];
    if (canTheme) { const theme = Object.fromEntries(Object.entries(T).filter(([k]) => !k.startsWith("_"))); const r = await staff("theme", { theme, name: T._name }); S.cafe = r.cafe; done.push("البيجر"); }
    if (hasLoy) { const loy = Object.fromEntries(Object.entries(L).filter(([k]) => !k.startsWith("_"))); await loyalty("loyalty_save", { loyalty: loy }); S.cafe.loyalty = loy; done.push("البطاقة"); }
    if (!done.length) throw new Error("الحفظ يحتاج باقة. شوف الباقات");
    toast(`اعتمدنا ${done.join(" و")}. الشاشات واللوحة تمشي على نفس الهوية`);
  };
  draw();
  $$("[data-mode]").forEach((b) => (b.onclick = () => viewDesign(b.dataset.mode)));
  $$("[data-out]").forEach((b) => (b.onclick = () => { S.dView = b.dataset.out; $$("[data-out]").forEach((x) => x.setAttribute("aria-selected", x === b)); if (mode === "manual" && (b.dataset.out === "card") !== !!$("#designer")) return viewDesign("manual"); draw(); }));
  $("#sync") && ($("#sync").onchange = (e) => { S.dSync = e.target.checked; syncCard(); draw(); });
  $("#save").onclick = (e) => act(e.currentTarget, saveIt);
  if (mode === "kits") {
    $$("[data-cat]").forEach((b) => (b.onclick = () => { S.kitCat = b.dataset.cat; viewDesign("kits"); }));
    $$("[data-kit]").forEach((b) => (b.onclick = () => { const k = TonsaKits.find((x) => x.id === b.dataset.kit); applyKit(k); viewDesign("kits"); toast(`طبّقنا «${k.name}». اضغط «اعتمد الهوية» لما يعجبك`); }));
    return;
  }
  if (mode === "ai") {
    const setView = (v) => { S.dView = v; $$("[data-out]").forEach((x) => x.setAttribute("aria-selected", x.dataset.out === v)); draw(); return (OUT_TABS.find(([k]) => k === v) || [])[1]; };
    window.TonsaDesigner?.mount($("#dzHost"), lo ? { kind: "card", shop: shopCtx(), locked, get: () => L, apply: (p, r) => { if (r) { const keep = { _code: L._code, on: L.on }; Object.keys(L).forEach((k) => delete L[k]); Object.assign(L, p, keep); } else Object.assign(L, p); draw(); }, save: saveIt, kits: window.TonsaKits, applyKit, showKits: () => viewDesign("kits"), view: setView }
      : { kind: "pager", shop: shopCtx(), locked, get: () => T, readImage, play: (v) => new Audio(`sounds/${v}.wav`).play().catch(() => {}),
        apply: (patch, replace) => { if (replace) { const keep = { _code: T._code, _name: T._name }; Object.keys(T).forEach((k) => delete T[k]); Object.assign(T, patch, keep); } else for (const [k, v] of Object.entries(patch)) v === undefined ? delete T[k] : (T[k] = v); if (!replace) syncCard(); draw(); },
        card: hasLoy ? { get: () => L, apply: (p, r) => { if (r) { Object.keys(L).forEach((k) => delete L[k]); Object.assign(L, p); } else Object.assign(L, p); if (!r && S.dView !== "card") setView("card"); else draw(); } } : null,
        save: saveIt, kits: window.TonsaKits, applyKit, showKits: () => viewDesign("kits"), view: setView });
    return;
  }
  if (S.dView === "card" || lo) { designer(C().loyalty || {}, { pro: true }, "manual", true); draw(); return; }
  if (!canTheme) return;
  $$("[data-p]").forEach((b) => (b.onclick = () => { const p = PRESETS.find((x) => x[0] === b.dataset.p); Object.assign(T, { primary: p[3], accent: p[4], background: p[5], style: p[6], layout: p[7] }); $$("[data-c]").forEach((i) => (i.value = T[i.dataset.c])); $$("[data-k]").forEach((x) => x.setAttribute("aria-pressed", T[x.dataset.k] === x.dataset.v)); $$("[data-p]").forEach((x) => x.setAttribute("aria-pressed", x === b)); draw(); }));
  $$("[data-c]").forEach((i) => (i.oninput = () => { T[i.dataset.c] = i.value.toUpperCase(); draw(); }));
  $$("[data-k]").forEach((b) => (b.onclick = () => { T[b.dataset.k] = b.dataset.v; $$(`[data-k=${b.dataset.k}]`).forEach((x) => x.setAttribute("aria-pressed", x === b)); draw(); }));
  $$("[data-t]").forEach((i) => (i.oninput = () => { T[i.dataset.t] = i.value; draw(); }));
  $("#nm").oninput = (e) => { T._name = e.target.value; draw(); };
  $$("[data-tone]").forEach((b) => (b.onclick = () => { T.sound = b.dataset.tone; $$("[data-tone]").forEach((x) => (x.className = "btn sm " + (x === b ? "ink" : "line"))); new Audio(`sounds/${T.sound}.wav`).play().catch(() => {}); }));
  $("#logo").onchange = async (e) => { const f = e.target.files[0]; if (!f) return; try { T.logo = await readImage(f, 256); $("#logoPrev").innerHTML = `<img src="${T.logo}" alt="شعارك" style="width:100%;height:100%;object-fit:cover">`; draw(); } catch (x) { toast(x.message); } };
  $("#nologo") && ($("#nologo").onclick = () => { delete T.logo; viewDesign("manual"); });
}

// ===== الشاشات =====
const SITE = "https://tonsa-app.github.io";
const SCR_ART = {
  printed: `<svg viewBox="0 0 120 80" aria-hidden="true"><rect x="8" y="58" width="104" height="10" rx="3" fill="#C9A27A"/><g transform="translate(42 10) rotate(-4 18 24)"><rect width="38" height="50" rx="5" fill="#fff" stroke="#1B1418" stroke-width="2"/><rect x="9" y="8" width="20" height="20" rx="2" fill="#1B1418"/><rect x="13" y="12" width="5" height="5" fill="#fff"/><rect x="20" y="19" width="5" height="5" fill="#fff"/><rect x="9" y="34" width="20" height="4" rx="2" fill="#E5303C"/></g><circle cx="94" cy="22" r="3" fill="#F5B82E"/><circle cx="24" cy="30" r="2" fill="#E5303C"/></svg>`,
  customer: `<svg viewBox="0 0 120 80" aria-hidden="true"><rect x="30" y="6" width="60" height="68" rx="8" fill="#1B1418"/><rect x="35" y="11" width="50" height="58" rx="4" fill="#fff"/><text x="60" y="26" text-anchor="middle" font-size="11" font-weight="700" fill="#E5303C">27</text><rect x="47" y="31" width="26" height="26" rx="3" fill="#1B1418"/><rect x="51" y="35" width="6" height="6" fill="#fff"/><rect x="62" y="46" width="6" height="6" fill="#fff"/><path d="M98 40l8-4M98 46h10M98 52l8 4" stroke="#F5B82E" stroke-width="2.5" stroke-linecap="round"/></svg>`,
  kitchen: `<svg viewBox="0 0 120 80" aria-hidden="true"><rect x="14" y="12" width="92" height="58" rx="8" fill="#1B1418"/>${[0, 1, 2].map((i) => `<rect x="${22 + i * 28}" y="20" width="22" height="20" rx="4" fill="${i === 2 ? "#F5B82E" : "#fff"}"/><text x="${33 + i * 28}" y="34" text-anchor="middle" font-size="9" font-weight="700" fill="#1B1418">${[24, 25, 27][i]}</text>`).join("")}<rect x="22" y="46" width="78" height="16" rx="8" fill="#E5303C"/><text x="61" y="57" text-anchor="middle" font-size="8" font-weight="700" fill="#fff">جاهز</text></svg>`,
  tv: `<svg viewBox="0 0 120 80" aria-hidden="true"><rect x="6" y="6" width="108" height="60" rx="6" fill="#12050A"/><text x="34" y="44" text-anchor="middle" font-size="22" font-weight="700" fill="#F5B82E">27</text><text x="80" y="30" text-anchor="middle" font-size="9" font-weight="700" fill="#fff" opacity=".6">31  32</text><text x="80" y="46" text-anchor="middle" font-size="9" font-weight="700" fill="#fff" opacity=".6">33  35</text><path d="M58 14v44" stroke="#fff" stroke-opacity=".15"/><path d="M48 74h24" stroke="#1B1418" stroke-width="3" stroke-linecap="round"/><path d="M98 12c3 3 3 7 0 10M103 9c5 5 5 11 0 16" stroke="#E5303C" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`,
};
function viewScreens() {
  const c = C(), wash = isWash();
  const L = {
    printed: wash ? `${SITE}/w/?c=${encodeURIComponent(c.code)}` : `${SITE}/q/?c=${encodeURIComponent(c.code)}`,
    poster: wash ? `${SITE}/w/sign.html?c=${encodeURIComponent(c.code)}` : `${SITE}/q/poster.html?c=${encodeURIComponent(c.code)}`,
    customer: `${SITE}/tv/?k=${c.id}&m=c`, tv: `${SITE}/tv/?k=${c.id}`, kitchen: `${SITE}/#kitchen`,
  };
  const card = (k, t, d, extra = "") => `<section class="scr-card" data-scr="${k}"><div class="scr-art">${SCR_ART[k]}</div><div class="scr-body"><h3>${t}</h3><p>${d}</p>
    <div class="scr-qr"><div class="qr">${qrSVG(L[k])}</div><small>امسحه بكاميرا ${k === "tv" ? "جوالك وافتحه على التلفزيون" : k === "printed" ? "جوالك تجرّبه مثل العميل" : "الجهاز"} عشان ${k === "printed" ? "تشوف وش يطلع له" : "تفتح الشاشة عليه"}</small></div>
    <div class="row wrap">${extra}<a class="btn ${extra ? "line" : "ink"} sm" href="${L[k]}" target="_blank" rel="noopener">${I(k === "kitchen" ? "chef" : k === "tv" ? "tv" : k === "customer" ? "tablet" : "qr")} افتح</a><button class="btn line sm" data-copy="${esc(L[k])}">${I("copy")} الرابط</button></div></div></section>`;
  $("#main").innerHTML = top("الشاشات", "كل جهاز في محلك له شاشة. افتحها مرة وتشتغل لحالها.")
    + `<h2 class="scr-h">للعميل</h2><div class="scr-grid">
      ${card("printed", wash ? "باركود المغسلة" : "الكود المطبوع", wash ? "تعلّقه بالمغسلة. العميل يمسحه ويسجّل سيارته وخدماته بنفسه." : "تحطه عند الكاشير. العميل يمسحه، يكتب رقم طلبه، ويوصله التنبيه.", `<a class="btn ink sm" href="${L.poster}" target="_blank" rel="noopener">${I("print")} اطبع اللوحة</a>`)}
      ${wash ? "" : card("customer", "شاشة العميل", "آيباد قدام العميل. أول ما تضيف طلب يطلع باركوده عليها، والعميل يمسحه بجواله.")}
    </div><h2 class="scr-h">للمحل</h2><div class="scr-grid">
      ${card("kitchen", wash ? "شاشة العمّال" : "شاشة المطبخ", wash ? "تابلت عند الغسيل. يضغطون على السيارة أول ما تخلص، ويوصل العميل." : "تابلت في المطبخ. يضغطون على الطلب أول ما يجهز، ويرن جوال العميل. تحتاج رقم المحل.")}
      ${card("tv", "شاشة الانتظار", "تلفزيون يعرض الطلبات الجاهزة وينادي أرقامها بالصوت. افتح الرابط في متصفح التلفزيون.")}
    </div>`;
  $$("[data-copy]").forEach((b) => (b.onclick = () => navigator.clipboard?.writeText(b.dataset.copy).then(() => toast("انسخ الرابط"))));
}

// شاشة المطبخ: ملء الشاشة، أزرار كبيرة
function renderKitchen() {
  stopPoll(); document.getElementById("tbot")?.remove();
  const wash = isWash();
  $("#root").innerHTML = `<div class="kit"><header class="kit-h"><div class="shop">${shopBadge().replace('<div class="shop">', "").replace(/<\/div>$/, "")}</div>
    <b class="kit-clock" id="kclock"></b><div class="row"><button class="btn line sm kit-fs" id="kfs">ملء الشاشة</button><a class="btn ghost sm" href="#screens">${I("x")} اطلع</a></div></header>
    <div class="kit-cols"><section><h2><i style="background:var(--blue)"></i>${wash ? "سيارات جديدة" : "جديد"} <span id="kn1"></span></h2><div class="kit-grid" id="k1"></div></section>
    <section><h2><i style="background:var(--coral)"></i>${wash ? "نغسل" : "نحضّر"} <span id="kn2"></span></h2><div class="kit-grid" id="kboard"></div></section></div>
    <p class="kit-tip">اضغط على ${wash ? "السيارة" : "الطلب"} عشان تنقله للخطوة الجاية. «جاهز» يرسل للعميل بعد ٥ ثواني، وتقدر تتراجع.</p></div>`;
  const tick = () => { const el = $("#kclock"); if (el) el.textContent = clock(Date.now()); };
  tick(); $("#kfs").onclick = () => document.documentElement.requestFullscreen?.().catch(() => {});
  S.first = !S.orders.length;
  drawKitchen(); refresh();
  S.timer = setInterval(() => { tick(); if (!document.hidden) refresh(); }, 4000);
}
function drawKitchen(flash = []) {
  const k1 = $("#k1"), k2 = $("#kboard"); if (!k1 || !k2) return;
  const by = (st) => S.orders.filter((o) => o.status === st).sort((a, b) => Date.parse(a.created_at) - Date.parse(b.created_at));
  const tile = (o, next) => { const m = mins(Date.now() - Date.parse(o.created_at)); return `<button type="button" class="kit-t${flash.includes(o.id) ? " new" : ""}${m >= 10 ? " late" : ""}" data-k="${o.id}" data-next="${next}">
    <b>${isWash() && o.plate_num ? esc(AR(o.plate_num)) : esc(AR(o.number))}</b><small>${AR(m)} د</small><span>${next === "ready" ? I("check") + " جاهز" : (isWash() ? "نبدأ الغسيل" : "نبدأ")}</span></button>`; };
  const a = by("received"), b = by("preparing");
  k1.innerHTML = a.map((o) => tile(o, "preparing")).join("") || '<p class="kit-empty">ما فيه جديد</p>';
  k2.innerHTML = b.map((o) => tile(o, "ready")).join("") || '<p class="kit-empty">ما فيه شي تحت التحضير</p>';
  $("#kn1").textContent = a.length ? AR(a.length) : ""; $("#kn2").textContent = b.length ? AR(b.length) : "";
  $$("[data-k]").forEach((el) => (el.onclick = () => { const o = S.orders.find((x) => x.id === el.dataset.k); if (!o) return; if (el.dataset.next === "ready") { setStatus(o, "ready"); } else { o.status = "preparing"; drawKitchen(); setStatus(o, "preparing"); } }));
}

// ===== الإعدادات =====
function viewSettings() {
  const main = $("#main"), c = C(), mgr = isManager(), wash = isWash();
  main.innerHTML = top("الإعدادات", "") + `<div class="grid g2" style="align-items:start">
    <div class="grid">
      ${mgr ? `<section class="card grid"><h2>المحل</h2>
        ${!isLoyaltyOnly() ? `<div class="field"><label for="goal">الهدف اليومي</label><input class="input" id="goal" inputmode="numeric" value="${c.daily_goal || ""}" placeholder="مثلًا ١٥٠" ${isPro() ? "" : "disabled"}><p class="hint">${isPro() ? "يطلع شريط تقدّم فوق الطلبات." : "في الاحترافية."}</p></div>` : ""}
        <div class="field"><label for="g">رابط تقييمك في قوقل</label><input class="input" id="g" dir="ltr" value="${esc(c.google_review_url)}" placeholder="https://g.page/r/..." ${isPro() ? "" : "disabled"}><p class="hint">${isPro() ? "العميل الراضي نطلب منه يقيّمك." : "في الاحترافية."}</p></div>
        <button class="btn red" id="s1">احفظ</button></section>
      <section class="card grid"><h2>الأرقام السرية</h2><p class="hint">لو حطيت رقم للمدير، رقم الموظفين يشوف الطلبات بس.</p>
        <div class="grid g2"><div class="field"><label for="mp">رقم المدير</label><input class="input pin-input" id="mp" type="password" inputmode="numeric" maxlength="6" placeholder="${isPro() ? "••••" : "الاحترافية"}" ${isPro() ? "" : "disabled"}></div>
        <div class="field"><label for="sp">رقم الموظفين</label><input class="input pin-input" id="sp" type="password" inputmode="numeric" maxlength="6" placeholder="••••"></div></div>
        <div class="row wrap"><button class="btn line" id="s2">غيّر الأرقام</button><button class="btn line" id="lall">${I("out")} طلّع كل الأجهزة</button></div>
        <p class="hint">لو انسرق جوال أو ترك موظف الشغل: تختار أرقام جديدة، وكل الأجهزة ترجع لشاشة الدخول.</p></section>` : ""}
      ${!isLoyaltyOnly() ? `<section class="card"><div class="opt"><div class="grow"><b>صوت الطلب الجديد</b><span>يرن لما يجي طلب</span></div><label class="toggle"><input type="checkbox" id="snd" ${c.prefs?.new_order_sound !== false ? "checked" : ""} aria-label="صوت الطلب الجديد"><span></span></label></div>
        ${mgr ? `<div class="opt" style="border-top:1px solid var(--line)"><div class="grow"><b>تنبيه لو العميل زعلان</b><span>${isPro() ? "لما يقيّم بـ 😞 أو 😕 وأنت فاتح الطلبات" : "في الاحترافية"}</span></div><label class="toggle"><input type="checkbox" id="sadA" ${c.prefs?.sad_alert !== false && isPro() ? "checked" : ""} ${isPro() ? "" : "disabled"} aria-label="تنبيه لو العميل زعلان"><span></span></label></div>` : ""}</section>` : ""}
      <section class="card"><h2>الحساب</h2><div class="list"><div><span class="grow">رمز المحل</span><b dir="ltr">${esc(c.code)}</b></div><div><span class="grow">صلاحيتك</span><b>${mgr ? "مدير" : "كاشير"}</b></div>
        <div><a class="grow" href="https://wa.me/${WA}" target="_blank" rel="noopener">الدعم على الواتساب</a></div></div>
        <button class="btn line block" style="margin-top:12px" id="lo">${I("out")} خروج من هالجهاز</button></section>
    </div>
    <div class="grid">
      ${mgr ? branchBox(c) : ""}
      ${mgr && !isLoyaltyOnly() ? alertBox(c) : ""}
      ${mgr && !isLoyaltyOnly() ? rateBox(c) : ""}
      ${wash && mgr ? `<section class="card" id="svcBox"><h2>خدماتك وأسعارك</h2><p class="hint">العميل يختار منها لما يسجّل سيارته.</p><div class="spin"></div></section>` : ""}
      ${wash && mgr ? `<section class="card grid" id="washBox"><h2>المغسلة الاحترافية</h2>${isPro() ? washBox(c.wash || {}) : lockCard("في الاحترافية", "عداد الغسيل، قائمة الفحص، وتذكير العميل يرجع.")}</section>` : ""}
      ${mgr && !isLoyaltyOnly() ? `<section class="card" id="adsBox"><h2>إعلانات على التذكرة</h2><p class="hint">صورة عرض تطلع للعميل وهو ينتظر.</p>${isPro() ? '<div class="spin"></div>' : lockCard("في الاحترافية", "عروضك قدام العميل وهو ينتظر طلبه.")}</section>` : ""}
    </div></div>`;
  $("#lo").onclick = logout;
  $("#sadA") && ($("#sadA").onchange = (e) => act(null, async () => { await staff("prefs", { prefs: { sad_alert: e.target.checked } }); S.cafe.prefs = { ...(c.prefs || {}), sad_alert: e.target.checked }; }, "انحفظ"));
  $("#snd") && ($("#snd").onchange = (e) => act(null, async () => { await staff("prefs", { prefs: { new_order_sound: e.target.checked } }); S.cafe.prefs = { ...(c.prefs || {}), new_order_sound: e.target.checked }; }, "انحفظ"));
  if (mgr) {
    $("#s1").onclick = (e) => act(e.currentTarget, async () => { const x = {}; if (isPro() && $("#goal")) x.daily_goal = +latin($("#goal").value) || 0; if (isPro()) x.google_review_url = $("#g").value.trim(); await staff("settings", x); S.cafe = (await staff("login")).cafe; }, "انحفظ");
    $("#s2").onclick = (e) => {
      const mp = isPro() ? latin($("#mp").value) : "", sp = latin($("#sp").value), x = {};
      if (mp) { if (!/^\d{4,6}$/.test(mp)) return toast("الرقم من ٤ إلى ٦ أرقام"); x.manager_pin = mp; }
      if (sp) { if (!/^\d{4,6}$/.test(sp)) return toast("الرقم من ٤ إلى ٦ أرقام"); x.staff_pin = sp; }
      if (!mp && !sp) return toast("اكتب رقم جديد");
      act(e.currentTarget, async () => { await staff("settings", x); if (mp) S.session.pin = mp; else if (sp && !C().roles_on) S.session.pin = sp; save(); S.cafe = (await staff("login")).cafe; $("#mp").value = $("#sp").value = ""; }, "تغيّرت الأرقام");
    };
    $("#lall").onclick = () => modal(sheetHead("طلّع كل الأجهزة") + `<p>اختر أرقام جديدة. أي جهاز على الأرقام القديمة يطلع على طول.</p><form id="la" class="grid">
      ${C().roles_on ? `<div class="field"><label for="nm">رقم المدير الجديد</label><input class="input pin-input" id="nm" type="password" inputmode="numeric" maxlength="6" autocomplete="new-password"></div>` : ""}
      <div class="field"><label for="ns">رقم ${C().roles_on ? "الموظفين" : "المحل"} الجديد</label><input class="input pin-input" id="ns" type="password" inputmode="numeric" maxlength="6" autocomplete="new-password"></div>
      <button class="btn red" type="submit">طلّعهم</button></form>`, (mm, close) => {
      $("#la", mm).onsubmit = (ev) => { ev.preventDefault();
        const x = { new_staff_pin: latin($("#ns", mm).value) }; if (C().roles_on) x.new_manager_pin = latin($("#nm", mm).value);
        act(ev.submitter, async () => { const r = await staff("logout_all", x); S.session.pin = r.pin; save(); S.cafe = (await staff("login")).cafe; close(); }, "طلعت كل الأجهزة. هذا الجهاز صار على الرقم الجديد");
      };
    });
    bindBranch();
    if (wash) services();
    if (wash && isPro()) bindWash();
    if (!isLoyaltyOnly() && isPro()) ads();
  }
}
// ===== الفرع والتنبيه والتقييم =====
const prefSave = async (x) => { const r = await staff("prefs", { prefs: x }); S.cafe.prefs = r.prefs || { ...(C().prefs || {}), ...x }; };
function branchBox(c) {
  const p = c.prefs || {};
  return `<section class="card grid" id="brBox"><h2>الفرع</h2>
    <div class="opt br-open${p.closed ? " off" : ""}"><span class="br-dot" aria-hidden="true"></span><div class="grow"><b id="brState">${p.closed ? "الفرع موقوف" : "الفرع شغّال"}</b><span>${p.closed ? "ما تنضاف طلبات جديدة لين تشغّله" : "تقدر توقفه وقت الإجازة أو الصيانة"}</span></div><label class="toggle"><input type="checkbox" id="brOn" ${p.closed ? "" : "checked"} aria-label="الفرع شغّال"><span></span></label></div>
    <div class="grid g2"><div class="field"><label for="brName">اسم المحل</label><input class="input" id="brName" maxlength="40" value="${esc(c.name)}"></div>
    <div class="field"><label for="brCity">المدينة</label><input class="input" id="brCity" maxlength="30" value="${esc(p.city || "")}" placeholder="حائل" list="brCities"><datalist id="brCities">${["حائل", "الرياض", "جدة", "مكة", "المدينة", "الدمام", "الخبر", "القصيم", "أبها", "تبوك", "الجوف", "جازان"].map((x) => `<option value="${x}">`).join("")}</datalist></div></div>
    ${!isLoyaltyOnly() && !isWash() ? `<div class="grid g2"><div class="field"><label for="brPre">حرف قبل رقم الطلب</label><input class="input" id="brPre" maxlength="2" value="${esc(p.prefix || "")}" placeholder="مثلًا A" dir="ltr"><p class="hint" id="brPreH">${p.prefix ? `الطلب ٢٧ يطلع <b dir="ltr">${esc(p.prefix)}27</b>` : "اختياري. يفيد لو عندك أكثر من كاشير."}</p></div>
    <div class="field"><label for="brLang">لغة العملاء الافتراضية</label><select class="input" id="brLang"><option value="auto" ${p.cust_lang !== "ar" ? "selected" : ""}>حسب جوال العميل</option><option value="ar" ${p.cust_lang === "ar" ? "selected" : ""}>العربية</option></select><p class="hint">لو جوال العميل بلغة ما ندعمها.</p></div></div>` : ""}
    <button class="btn red" id="brSave">احفظ</button></section>`;
}
function alertBox(c) {
  const m = c.prefs?.msg || {}, wash = isWash();
  const dTA = wash ? "سيارتك جاهزة 🚗✨" : "طلبك جاهز 🎉", dBA = wash ? "سيارتك خلصت في {venue}، تقدر تستلمها." : "طلب رقم {number} جاهز في {venue}، تفضل استلمه.";
  return `<section class="card grid" id="alBox"><h2>نص التنبيه</h2><p class="hint">اللي يطلع على شاشة قفل العميل. اتركه فاضي لنصنا. تقدر تكتب <button type="button" class="tok" data-tok="{number}">رقم الطلب</button> و<button type="button" class="tok" data-tok="{venue}">اسم المحل</button>.</p>
    <div class="al-prev" aria-hidden="true"><div class="al-n"><span class="al-ic">${C().theme?.logo ? `<img src="${esc(C().theme.logo)}" alt="">` : "T"}</span><div class="grow"><div class="al-top"><b>Tonsa</b><small>الآن</small></div><b id="alPT"></b><p id="alPB"></p></div></div></div>
    <div class="grid g2"><div class="field"><label for="alTA">العنوان (عربي)</label><input class="input" id="alTA" data-al maxlength="50" value="${esc(m.ta || "")}" placeholder="${dTA}"></div>
    <div class="field"><label for="alBA">النص (عربي)</label><input class="input" id="alBA" data-al maxlength="140" value="${esc(m.ba || "")}" placeholder="${dBA}"></div>
    <div class="field"><label for="alTE">العنوان (إنقليزي)</label><input class="input" id="alTE" data-al maxlength="50" dir="ltr" value="${esc(m.te || "")}" placeholder="Your order is ready 🎉"></div>
    <div class="field"><label for="alBE">النص (إنقليزي)</label><input class="input" id="alBE" data-al maxlength="140" dir="ltr" value="${esc(m.be || "")}" placeholder="Order {number} is ready at {venue}."></div></div>
    <button class="btn red" id="alSave">احفظ النص</button></section>`;
}
function rateBox(c) {
  const p = c.prefs || {}, on = p.rate_on !== false, min = p.rate_min || 4;
  return `<section class="card grid" id="rtBox"><h2>التقييم بعد الاستلام</h2>
    <div class="opt"><div class="grow"><b>اسأل العميل عن تجربته</b><span>يطلع له ٤ وجوه بعد ما يجهز طلبه</span></div><label class="toggle"><input type="checkbox" id="rtOn" ${on ? "checked" : ""} aria-label="اسأل العميل عن تجربته"><span></span></label></div>
    <div class="field"><span class="label">مين نوديه لتقييم قوقل؟</span><div class="faces-pick" role="radiogroup">
      ${[[4, "😍", "اللي حبّوه بس"], [3, "🙂 😍", "الراضين وفوق"]].map(([v, f, t]) => `<label><input type="radio" name="rtMin" value="${v}" ${min === v ? "checked" : ""}><span><em>${f}</em>${t}</span></label>`).join("")}</div>
    <p class="hint">${c.google_review_url ? "الزعلان ما نوديه لقوقل: يوصلك تنبيه تكلمه." : "حط رابط تقييمك في قوقل تحت قسم «المحل» عشان يشتغل."}</p></div></section>`;
}
function bindBranch() {
  const brOn = $("#brOn");
  if (brOn) brOn.onchange = (e) => act(null, async () => { await prefSave({ closed: !e.target.checked }); viewSettings(); }, e.target.checked ? "الفرع شغّال" : "وقّفنا الفرع");
  $("#brPre") && ($("#brPre").oninput = (e) => { const v = e.target.value.toUpperCase(); $("#brPreH").innerHTML = v ? `الطلب ٢٧ يطلع <b dir="ltr">${esc(v)}27</b>` : "اختياري. يفيد لو عندك أكثر من كاشير."; });
  $("#brSave") && ($("#brSave").onclick = (e) => act(e.currentTarget, async () => {
    const nm = $("#brName").value.trim(); if (nm !== C().name) await staff("settings", { name: nm });
    const x = { city: $("#brCity").value }; if ($("#brPre")) x.prefix = $("#brPre").value.trim().toUpperCase(); if ($("#brLang")) x.cust_lang = $("#brLang").value;
    await prefSave(x); S.cafe = (await staff("login")).cafe;
  }, "انحفظ"));
  if ($("#alBox")) {
    const wash = isWash(), shop = C().name;
    const fill = (t) => t.replaceAll("{number}", AR(27)).replaceAll("{venue}", shop);
    const prev = () => { $("#alPT").textContent = fill($("#alTA").value || $("#alTA").placeholder); $("#alPB").textContent = fill($("#alBA").value || $("#alBA").placeholder); };
    let lastF = $("#alBA");
    $$("[data-al]").forEach((i) => { i.oninput = prev; i.onfocus = () => (lastF = i); });
    $$("[data-tok]").forEach((b) => (b.onclick = () => { const i = lastF, p = i.selectionStart ?? i.value.length; i.value = i.value.slice(0, p) + b.dataset.tok + i.value.slice(p); i.focus(); prev(); }));
    prev();
    $("#alSave").onclick = (e) => act(e.currentTarget, () => prefSave({ msg: { ta: $("#alTA").value, ba: $("#alBA").value, te: $("#alTE").value, be: $("#alBE").value } }), "انحفظ. التنبيه الجاي بالنص الجديد");
  }
  $("#rtOn") && ($("#rtOn").onchange = (e) => act(null, () => prefSave({ rate_on: e.target.checked }), "انحفظ"));
  $$("[name=rtMin]").forEach((r) => (r.onchange = () => act(null, () => prefSave({ rate_min: +r.value }), "انحفظ")));
}
function washBox(w) {
  return `<div class="grid g2"><div class="field"><label for="lm">السيارة تصير متأخرة بعد (دقيقة)</label><input class="input" id="lm" inputmode="numeric" value="${w.late_min || 25}"></div>
    <div class="field"><label for="rd">ذكّر العميل يغسل بعد (يوم)</label><input class="input" id="rd" inputmode="numeric" value="${w.remind_days || 14}"></div></div>
    <div class="opt"><div class="grow"><b>تذكير العميل</b><span>نرسل له إشعار لما يحين وقت الغسيل</span></div><label class="toggle"><input type="checkbox" id="ro" ${w.remind_on !== false ? "checked" : ""} aria-label="تذكير العميل"><span></span></label></div>
    <div class="opt"><div class="grow"><b>قائمة فحص قبل التسليم</b><span>تطلع للموظف لما يضغط جاهز</span></div><label class="toggle"><input type="checkbox" id="co" ${w.checklist_on !== false ? "checked" : ""} aria-label="قائمة الفحص"><span></span></label></div>
    <div class="field"><label for="cl">بنود الفحص (كل بند بسطر)</label><textarea class="input" id="cl">${esc((w.checklist || []).join("\n"))}</textarea></div>
    <button class="btn red" id="ws">احفظ</button>`;
}
function bindWash() {
  $("#ws").onclick = (e) => act(e.currentTarget, async () => {
    await staff("wash_settings", { wash: { late_min: +latin($("#lm").value), remind_days: +latin($("#rd").value), remind_on: $("#ro").checked, checklist_on: $("#co").checked, checklist: $("#cl").value.split("\n").map((s) => s.trim()).filter(Boolean) } });
    S.cafe = (await staff("login")).cafe;
  }, "انحفظ");
}
async function services() {
  const box = $("#svcBox");
  let list;
  try { list = (await staff("services_list")).services; } catch (e) { $(".spin", box).outerHTML = `<p class="err">${esc(e.message)}</p>`; return; }
  const draw = () => {
    box.innerHTML = `<h2>خدماتك وأسعارك</h2><p class="hint">العميل يختار منها لما يسجّل سيارته.</p>
      <div class="grid" style="gap:8px;margin-top:12px">${list.map((s, i) => `<div class="row"><label class="sr" for="sn${i}">اسم الخدمة</label><input class="input grow" id="sn${i}" data-n="${i}" value="${esc(s.name)}" maxlength="40" placeholder="اسم الخدمة"><label class="sr" for="sv${i}">السعر</label><input class="input" style="width:96px;text-align:center" id="sv${i}" data-pr="${i}" inputmode="decimal" value="${s.price ?? ""}" placeholder="ريال"><button class="btn icon ghost" data-del="${i}" aria-label="احذف ${esc(s.name)}">${I("trash")}</button></div>`).join("")}</div>
      <div class="row" style="margin-top:12px"><button class="btn line" id="add" ${list.length >= 20 ? "disabled" : ""}>${I("plus")} خدمة</button><span class="grow"></span><button class="btn red" id="ss">احفظ الخدمات</button></div>`;
    $$("[data-n]", box).forEach((i) => (i.oninput = () => (list[i.dataset.n].name = i.value)));
    $$("[data-pr]", box).forEach((i) => (i.oninput = () => (list[i.dataset.pr].price = +latin(i.value) || 0)));
    $$("[data-del]", box).forEach((b) => (b.onclick = () => { list.splice(+b.dataset.del, 1); draw(); }));
    $("#add").onclick = () => { list.push({ name: "", price: 0 }); draw(); $(`#sn${list.length - 1}`).focus(); };
    $("#ss").onclick = (e) => act(e.currentTarget, async () => { list = (await staff("services_save", { services: list })).services; S.services = list; draw(); }, "انحفظت الخدمات");
  };
  draw();
}
async function ads() {
  const box = $("#adsBox");
  const load = async () => {
    let list;
    try { list = (await staff("ads_list")).ads || []; } catch (e) { box.innerHTML += `<p class="err">${esc(e.message)}</p>`; return; }
    box.innerHTML = `<h2>إعلانات على التذكرة</h2><p class="hint">صورة عرض تطلع للعميل وهو ينتظر. أقصى شي ٨.</p>
      <div class="grid g2" style="margin-top:12px">${list.map((a) => `<figure style="margin:0;position:relative;border-radius:16px;overflow:hidden;background:var(--field)"><img src="${esc(a.image)}" alt="${esc(a.title || "إعلان")}" style="width:100%;aspect-ratio:4/3;object-fit:cover;display:block"><figcaption style="padding:8px 10px;font-size:13px;font-weight:600">${esc(a.title || "بدون عنوان")}${a.ends_at ? `<br><span class="hint">ينتهي ${date(a.ends_at)}</span>` : ""}</figcaption><button class="btn icon sm" style="position:absolute;top:8px;left:8px;background:rgba(0,0,0,.55);color:#fff" data-ad="${a.id}" aria-label="احذف الإعلان">${I("trash")}</button></figure>`).join("")}</div>
      ${list.length < 8 ? `<div class="grid" style="margin-top:12px"><div class="grid g2"><div class="field"><label for="at">العنوان (اختياري)</label><input class="input" id="at" maxlength="60" placeholder="خصم ٢٠٪ على الحلا"></div><div class="field"><label for="ae">ينتهي (اختياري)</label><input class="input" id="ae" type="date"></div></div>
        <label class="btn line">${I("plus")} اختر صورة وأضفها<input type="file" id="af" accept="image/png,image/jpeg" class="sr"></label></div>` : ""}`;
    $$("[data-ad]", box).forEach((b) => (b.onclick = () => act(b, async () => { await staff("ads_delete", { id: b.dataset.ad }); await load(); }, "انحذف")));
    $("#af") && ($("#af").onchange = async (e) => { const f = e.target.files[0]; if (!f) return; await act(null, async () => { const image = await readImage(f, 900, "image/jpeg"); await staff("ads_add", { image, title: $("#at").value, ends_at: $("#ae").value ? $("#ae").value + "T23:59:00" : null }); await load(); }, "انضاف الإعلان"); });
  };
  load();
}

// ===== الباقات والدفع =====
const PRICES = { cafe: { basic: 49, pro: 99 }, carwash: { basic: 79, pro: 149 }, loyalty: { loyalty: 39, loyalty_pro: 59 } };
const PLAN_INFO = {
  basic: { t: "الأساسية", d: "كل اللي تحتاجه يوميًا.", f: ["طلبات بلا حد وتنبيه حتى لو الجوال مقفل", "نداء جماعي وتراجع خلال ٥ ثواني", "تقييم العميل وتقرير اليوم", "يكمل لو انقطع النت"], no: ["شكل محلك وألوانك", "تقارير ١٤ يوم والدخل"] },
  pro: { t: "الاحترافية", d: "شكل محلك، وأدوات تكبّر شغلك.", f: ["كل اللي في الأساسية", "شعارك وألوانك وكلامك و١٣ نغمة", "تقارير ساعات الزحمة والمقارنة والدخل", "إعلانات على التذكرة وتقييم قوقل", "تنبيه لو العميل زعلان", "أكثر من فرع وصلاحيات"] },
  loyalty: { t: "الولاء الأساسية", d: "بطاقة أختام بتصميمك وألوانك.", f: ["بطاقة بشكل محلك يحفظها العميل", "ختم بضغطة من الجوال أو المتصفح", "أختام هدية ومكافأة على كيفك", "إحصائيات البطاقات"], no: ["النقشات والخطوط والصور", "تنبيه العميل لما يقرّب"] },
  loyalty_pro: { t: "الولاء الاحترافية", d: "تصميم على كيفك، وأدوات ترجّع العميل.", f: ["كل اللي في الأساسية", "نقشات وخطوط وصور وحركات", "مستويات وأوسمة للعملاء", "تنبيه لما يقرّب ولما تجهز مكافأته", "قائمة العملاء اللي غابوا", "تصميم مجدول للمواسم مثل رمضان"] },
};
function viewPlan() {
  const main = $("#main"), c = C();
  const groups = isLoyaltyOnly() ? [["loyalty", ["loyalty", "loyalty_pro"]]] : [[c.kind === "carwash" ? "carwash" : "cafe", ["basic", "pro"]], ["loyalty", ["loyalty", "loyalty_pro"]]];
  let g = 0, plan = groups[0][1][1], months = 12, method = "transfer";
  const pl = planLabel();
  const priceOf = () => PRICES[groups[g][0]][plan];
  const total = () => { const p = priceOf(); return months === 12 ? p * 10 : p * months; };
  const current = (k) => (k === "pro" || k === "basic") ? (c.plan?.status === "active" && c.plan.tier === k) : (c.loyalty_plan?.active && (S.loy?.plan?.tier || "basic") === (k === "loyalty_pro" ? "pro" : "basic"));
  const draw = () => {
    main.innerHTML = top("الباقة", `باقتك الحين: <b>${esc(pl.t)}</b> ${esc(pl.s ? "· " + pl.s : "")}`)
      + (groups.length > 1 ? `<div class="seg" role="group" aria-label="الاشتراك" style="margin-bottom:16px">${groups.map(([k], i) => `<button type="button" data-g="${i}" aria-pressed="${i === g}">${k === "loyalty" ? "بطاقة الولاء" : isWash() ? "المغسلة" : "البيجر"}</button>`).join("")}</div>` : "")
      + `<div class="grid" style="grid-template-columns:minmax(0,1.5fr) minmax(300px,1fr);align-items:start" id="pgrid">
        <div class="grid">
          <div class="plans">${groups[g][1].map((k) => { const x = PLAN_INFO[k], pro = /pro/.test(k); return `<button type="button" class="plan${pro ? " pro" : ""}" data-plan="${k}" aria-pressed="${plan === k}">
            ${current(k) ? '<span class="chip ok now">باقتك</span>' : pro ? '<span class="chip pro now">الأكثر طلبًا</span>' : ""}
            <h3>${esc(x.t)}</h3><p class="hint" style="margin-top:-6px">${esc(x.d)}</p><div class="price">${AR(PRICES[groups[g][0]][k])} <small>ريال / شهر</small></div>
            <ul>${x.f.map((t) => `<li>${I("check", "i")}<span>${esc(t)}</span></li>`).join("")}${(x.no || []).map((t) => `<li class="no">${I("x", "i")}<span>${esc(t)}</span></li>`).join("")}</ul></button>`; }).join("")}</div>
          <section class="card"><h2>المدة</h2><div class="months" style="margin-top:10px">${[[1, "شهر"], [3, "٣ شهور"], [12, "سنة"]].map(([m, t]) => `<button type="button" data-m="${m}" aria-pressed="${months === m}"><b>${t}</b><span>${m === 12 ? '<span class="save">شهرين ببلاش</span>' : m === 1 ? "تقدر تلغي أي وقت" : "بدون تجديد تلقائي"}</span></button>`).join("")}</div></section>
        </div>
        <section class="card grid" style="position:sticky;top:20px"><h2>الدفع</h2>
          <div class="pay" role="radiogroup" aria-label="طريقة الدفع">
            ${[["applepay", "Apple Pay", true], ["mada", "مدى", true], ["card", "بطاقة ائتمانية", true], ["transfer", "تحويل بنكي", false], ["whatsapp", "اطلب على الواتساب", false]].map(([v, t, soon]) => `<label class="${soon ? "off" : ""}"><input type="radio" name="pay" value="${v}" ${soon ? "disabled" : ""} ${method === v ? "checked" : ""}>${esc(t)}${soon ? '<span class="chip">قريبًا</span>' : ""}</label>`).join("")}
          </div>
          <div class="summary"><div><span>${esc(PLAN_INFO[plan].t)}</span><span>${AR(priceOf())} × ${AR(months === 12 ? 10 : months)} شهر</span></div>${months === 12 ? `<div style="color:var(--green)"><span>هدية</span><span>شهرين ببلاش</span></div>` : ""}<div class="total"><span>المجموع</span><span>${money(total())} ر.س</span></div></div>
          <p class="hint">${method === "transfer" ? "نرسل لك بيانات الحساب على الواتساب، وتتفعّل باقتك أول ما يوصل التحويل." : "نكمل معك على الواتساب ونفعّل باقتك على طول."} الأسعار لكل فرع.</p>
          <button class="btn red lg block" id="pay">اطلب الباقة</button>
        </section></div>`;
    if (innerWidth < 900) $("#pgrid").style.gridTemplateColumns = "1fr";
    $$("[data-g]").forEach((b) => (b.onclick = () => { g = +b.dataset.g; plan = groups[g][1][1]; draw(); }));
    $$("[data-plan]").forEach((b) => (b.onclick = () => { plan = b.dataset.plan; draw(); }));
    $$("[data-m]").forEach((b) => (b.onclick = () => { months = +b.dataset.m; draw(); }));
    $$("input[name=pay]").forEach((i) => (i.onchange = () => { method = i.value; draw(); }));
    $("#pay").onclick = (e) => act(e.currentTarget, async () => {
      await staff("upgrade", { plan, months, method, amount: total() });
      const msg = `السلام عليكم، أبي أشترك في Tonsa\nالمحل: ${c.name} (رمز ${c.code})\nالباقة: ${PLAN_INFO[plan].t}\nالمدة: ${months === 12 ? "سنة" : months + " شهر"}\nالمبلغ: ${total()} ريال\nالدفع: ${method === "transfer" ? "تحويل بنكي" : "واتساب"}`;
      modal(sheetHead("وصلنا طلبك 🎉") + `<p>نكمل معك على الواتساب، وباقتك تتفعّل هنا وفي التطبيق على طول.</p><a class="btn green lg block" href="https://wa.me/${WA}?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">افتح الواتساب</a>`);
    });
  };
  draw();
  if (!S.loy && !isLoyaltyOnly()) loyalty("loyalty_info").then((r) => { S.loy = r; }).catch(() => {});
}

route();
})();
