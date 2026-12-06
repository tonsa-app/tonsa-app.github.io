// نقوش التصاميم الجاهزة: مرسومة بالكود، وتطلع على تذكرة العميل والتلفزيون واللوحة المطبوعة
// كل نقش يرجّع: شريط فوق (band) أو إطار (frame) أو شكل خلف الرقم (back)
(() => {
  const u = (s) => `url("data:image/svg+xml,${encodeURIComponent(s)}")`;
  const NS = "xmlns='http://www.w3.org/2000/svg'";
  const M = {
    // نجدي: شرفات الطين المثلثة، مثل أعالي بيوت الطين
    najdi: (c) => ({ band: u(`<svg ${NS} width='36' height='30'><path d='M0 30V14h36v16z' fill='${c.p}'/><path d='M0 14L9 2L18 14L27 2L36 14z' fill='${c.p}'/><path d='M7 22h4v8H7zM25 22h4v8h-4z' fill='${c.paper}'/><path d='M8 11l1-3 1 3zM26 11l1-3 1 3z' fill='${c.paper}'/></svg>`), h: 30 }),
    // حجازي: شبك الروشان الخشبي
    hijazi: (c) => ({ band: u(`<svg ${NS} width='24' height='34'><rect width='24' height='34' fill='${c.p}'/><path d='M0 0L12 12L24 0M0 24L12 12L24 24M12 12v22' stroke='${c.a}' stroke-width='1.6' fill='none'/><rect x='0' y='30' width='24' height='4' fill='${c.a}'/></svg>`), h: 34 }),
    // سدو: معيّنات ومثلثات بثلاث ألوان
    sadu: (c) => ({ band: u(`<svg ${NS} width='48' height='30'><rect width='48' height='30' fill='${c.p}'/><rect y='0' width='48' height='3' fill='${c.paper}'/><rect y='27' width='48' height='3' fill='${c.paper}'/><path d='M0 24L6 9L12 24ZM24 24L30 9L36 24Z' fill='${c.a}'/><path d='M12 9L18 24L24 9ZM36 9L42 24L48 9Z' fill='${c.paper}'/><path d='M18 13l2.5 3-2.5 3-2.5-3zM42 13l2.5 3-2.5 3-2.5-3z' fill='${c.p}'/></svg>`), h: 30 }),
    // ريترو: خطوط الكوفيهات القديمة
    retro: (c) => ({ band: u(`<svg ${NS} width='10' height='30'><rect width='10' height='8' fill='${c.p}'/><rect y='11' width='10' height='6' fill='${c.a}'/><rect y='20' width='10' height='4' fill='${c.p}' fill-opacity='.55'/><rect y='27' width='10' height='3' fill='${c.a}' fill-opacity='.55'/></svg>`), h: 30 }),
    // رمضان: نجوم ثمانية متداخلة
    ramadan: (c) => ({ band: u(`<svg ${NS} width='34' height='34'><rect width='34' height='34' fill='${c.p}'/><path fill='${c.a}' d='M17 5l3.2 6.6L27 9l-2.6 6.8L31 19l-6.6 3.2L27 29l-6.8-2.6L17 33l-3.2-6.6L7 29l2.6-6.8L3 19l6.6-3.2L7 9l6.8 2.6z' fill-opacity='.9'/><circle cx='17' cy='19' r='4.5' fill='${c.p}'/></svg>`), h: 34 }),
    // كلاسيك: إطار ذهبي مزدوج وزوايا
    classic: (c) => ({ frame: `<i aria-hidden="true" style="position:absolute;inset:12px;border:1px solid ${c.a};border-radius:18px;pointer-events:none"></i><i aria-hidden="true" style="position:absolute;inset:17px;border:1px solid ${c.a};opacity:.4;border-radius:14px;pointer-events:none"></i>` }),
    // ناعم: حافة مموّجة مثل ورق الكيك
    soft: (c) => ({ band: u(`<svg ${NS} width='28' height='22'><rect width='28' height='10' fill='${c.p}'/><circle cx='14' cy='10' r='12' fill='${c.p}'/><circle cx='14' cy='10' r='3' fill='${c.paper}'/></svg>`), h: 22 }),
    // مودرن: دائرة كبيرة خلف الرقم
    modern: (c) => ({ back: `radial-gradient(circle at 50% 58%, ${c.a} 0 38%, transparent 38.5%)` }),
    // وطني: شريط أخضر بخطوط بيضاء مائلة
    national: (c) => ({ band: u(`<svg ${NS} width='20' height='24'><rect width='20' height='24' fill='${c.p}'/><path d='M-4 24L16 0M8 24L28 0' stroke='${c.paper}' stroke-opacity='.85' stroke-width='3'/></svg>`), h: 24 }),
  };
  // يرسم النقش داخل عنصر (position:relative)
  function html(id, c) {
    const f = M[id]?.(c); if (!f) return "";
    let out = "";
    if (f.band) out += `<i aria-hidden="true" class="motif-band" style="position:absolute;inset:0 0 auto;height:${f.h}px;background:${f.band.replace(/"/g, "&quot;")} 0 0/auto ${f.h}px repeat-x;pointer-events:none"></i>`;
    if (f.frame) out += f.frame;
    return out;
  }
  const back = (id, c) => M[id]?.(c)?.back || "";
  // للصفحات اللي تركّب النقش بالجافاسكربت (تذكرة العميل والتلفزيون)
  const raw = (id, c) => M[id]?.(c) || null;
  window.Motif = { html, back, raw, ids: Object.keys(M) };
})();
