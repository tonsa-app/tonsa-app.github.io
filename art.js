// رسومات الشرح (SVG مرسومة بالكود، بدون صور خارجية)
// كل رسمة 240×170. الألوان من هوية Tonsa. تقدر تبدّل أي رسمة بصورة: <img src="...">
const Art = (() => {
  const R = "#E5303C", RD = "#B81F3A", CO = "#FF6B45", SA = "#F5B82E", INK = "#1B1418", GR = "#1E9E57";
  const bg = `<circle cx="120" cy="88" r="74" style="fill:var(--art-bg,#F4ECE8)"/>`;
  const svg = (inner, label) => `<svg class="art" viewBox="0 0 240 170" role="img" aria-label="${label}">${bg}${inner}</svg>`;
  const phone = (x, y, inner, w = 74, h = 138, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot} ${w / 2} ${h / 2})">
    <rect width="${w}" height="${h}" rx="14" fill="${INK}"/><rect x="4" y="4" width="${w - 8}" height="${h - 8}" rx="11" fill="#fff"/>
    <rect x="${w / 2 - 12}" y="8" width="24" height="6" rx="3" fill="${INK}"/>${inner}</g>`;
  const qr = (x, y, s) => { let o = `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="4" fill="#fff" stroke="${INK}" stroke-width="1.5"/>`; const c = s / 7;
    const on = [[0,0],[1,0],[2,0],[0,1],[2,1],[0,2],[1,2],[2,2],[4,0],[5,0],[6,0],[4,1],[6,1],[4,2],[5,2],[6,2],[0,4],[1,4],[2,4],[0,5],[2,5],[0,6],[1,6],[2,6],[4,4],[6,4],[5,5],[4,6],[6,6],[3,3],[5,3],[3,5]];
    for (const [i, j] of on) o += `<rect x="${x + i * c + .6}" y="${y + j * c + .6}" width="${c - .4}" height="${c - .4}" rx=".8" fill="${INK}"/>`; return o; };
  const notif = (x, y, w, t, s, icon = R) => `<g transform="translate(${x} ${y})"><rect width="${w}" height="34" rx="10" fill="#fff" stroke="#EADFDB"/><rect x="${w - 26}" y="7" width="20" height="20" rx="6" fill="${icon}"/>
    <path d="M${w - 20} 20a4 4 0 0 1 8 0" stroke="#fff" stroke-width="2" fill="none"/><text x="${w - 32}" y="15" text-anchor="end" font-size="8.5" font-weight="700" fill="${INK}">${t}</text><text x="${w - 32}" y="27" text-anchor="end" font-size="7" fill="#6B6268">${s}</text></g>`;
  const spark = (x, y, s = 1, c = SA) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0-8L2-2L8 0L2 2L0 8L-2 2L-8 0L-2-2Z" fill="${c}"/>`;
  const car = (x, y, c = R) => `<g transform="translate(${x} ${y})"><path d="M8 30h84a6 6 0 0 0 6-6v-6l-10-4-12-12H34L20 14 6 18v6a6 6 0 0 0 2 6z" fill="${c}"/><path d="M36 6h20v10H26zM60 6h14l10 10H60z" fill="#fff" opacity=".85"/><circle cx="26" cy="30" r="9" fill="${INK}"/><circle cx="26" cy="30" r="4" fill="#ccc"/><circle cx="76" cy="30" r="9" fill="${INK}"/><circle cx="76" cy="30" r="4" fill="#ccc"/></g>`;
  const cup = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0h30l-3 34a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4z" fill="#fff" stroke="${INK}" stroke-width="2"/><rect x="-2" y="-6" width="34" height="7" rx="3" fill="${INK}"/><rect x="4" y="12" width="22" height="12" rx="2" fill="${R}"/></g>`;
  const stampCard = (x, y, n, goal = 8, w = 120) => { let s = `<g transform="translate(${x} ${y})"><rect width="${w}" height="76" rx="12" fill="${INK}"/><text x="${w - 10}" y="16" text-anchor="end" font-size="8" font-weight="700" fill="#fff">بطاقة الأختام</text>`;
    for (let i = 0; i < goal; i++) { const cx = w - 18 - (i % 4) * 26, cy = 34 + Math.floor(i / 4) * 24; s += i < n ? `<circle cx="${cx}" cy="${cy}" r="9" fill="${SA}"/><circle cx="${cx}" cy="${cy}" r="4" fill="${INK}"/>` : i === goal - 1 ? `<circle cx="${cx}" cy="${cy}" r="9" fill="none" stroke="${SA}" stroke-dasharray="2 2"/><rect x="${cx - 4}" y="${cy - 3}" width="8" height="7" rx="1" fill="${SA}"/>` : `<circle cx="${cx}" cy="${cy}" r="9" fill="none" stroke="#fff" stroke-opacity=".3" stroke-dasharray="2 2"/>`; }
    return s + `</g>`; };

  const scenes = {
    // ===== الكوفي =====
    cafe1: () => svg(`<g transform="translate(46 34) rotate(-6 74 50)"><rect width="148" height="100" rx="12" fill="${INK}"/><rect x="6" y="6" width="136" height="88" rx="8" fill="#fff"/>
      <rect x="16" y="18" width="80" height="26" rx="8" fill="#F3ECE9"/><text x="56" y="37" text-anchor="middle" font-size="18" font-weight="700" fill="${INK}">27</text>
      <rect x="102" y="18" width="30" height="26" rx="8" fill="${R}"/><text x="117" y="35" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">أضف</text>
      <rect x="16" y="54" width="54" height="30" rx="8" fill="#fff" stroke="#EADFDB"/><text x="43" y="74" text-anchor="middle" font-size="14" font-weight="700" fill="${INK}">24</text>
      <rect x="78" y="54" width="54" height="30" rx="8" fill="#FFF4D6"/><text x="105" y="74" text-anchor="middle" font-size="14" font-weight="700" fill="${INK}">22</text></g>${spark(40, 40)}${spark(206, 128, .7, CO)}`, "الكاشير يكتب رقم الطلب"),
    cafe2: () => svg(`<g transform="translate(30 40)"><rect width="86" height="96" rx="12" fill="${INK}"/><rect x="5" y="5" width="76" height="86" rx="8" fill="#fff"/>${qr(18, 14, 50)}<text x="43" y="82" text-anchor="middle" font-size="9" font-weight="700" fill="${R}">27</text></g>
      ${phone(132, 22, `<rect x="10" y="22" width="54" height="54" rx="6" fill="none" stroke="${R}" stroke-width="2.5" stroke-dasharray="10 34"/>${qr(19, 31, 36)}<rect x="12" y="92" width="50" height="22" rx="11" fill="${R}"/><text x="37" y="107" text-anchor="middle" font-size="8" font-weight="700" fill="#fff">فعّل التنبيه</text>`, 74, 138, 8)}
      ${spark(124, 36, .8)}`, "العميل يمسح الباركود بكاميرا جواله"),
    cafe3: () => svg(`${phone(83, 16, `<rect x="4" y="4" width="66" height="130" rx="11" fill="${RD}"/><text x="37" y="40" text-anchor="middle" font-size="20" font-weight="700" fill="#fff">9:41</text>`)}
      ${notif(44, 70, 152, "طلبك جاهز 🎉", "طلب ٢٧ جاهز، تفضل استلمه")}
      <g transform="translate(186 26)"><path d="M0 18a12 12 0 0 1 24 0c0 12 5 15 5 15H-5s5-3 5-15" fill="${SA}"/><circle cx="12" cy="37" r="4" fill="${SA}"/></g>${spark(36, 40)}${spark(196, 132, .7, CO)}`, "يوصله تنبيه: طلبك جاهز"),
    cafe4: () => svg(`${phone(83, 16, `<text x="37" y="44" text-anchor="middle" font-size="8.5" font-weight="700" fill="${INK}">كيف كانت تجربتك؟</text>
      ${["😞", "😐", "🙂", "😍"].map((e, i) => `<text x="${14 + i * 15.5}" y="70" font-size="13">${e}</text>`).join("")}<circle cx="58" cy="65" r="10" fill="none" stroke="${R}" stroke-width="2"/>
      <rect x="10" y="90" width="54" height="22" rx="11" fill="${INK}"/><text x="37" y="105" text-anchor="middle" font-size="7.5" font-weight="700" fill="#fff">قيّمنا في قوقل</text>`)}
      ${cup(36, 76, 1.1)}<path d="M196 54c-6-10-22-6-18 6 3 8 18 16 18 16s15-8 18-16c4-12-12-16-18-6z" fill="${R}"/>${spark(200, 124, .8)}`, "يقيّم بالإيموجي ويرجع لك"),
    // ===== المغسلة =====
    wash1: () => svg(`<g transform="translate(40 26)"><rect x="24" y="76" width="6" height="44" fill="${INK}"/><rect width="56" height="80" rx="8" fill="${R}"/><rect x="6" y="6" width="44" height="54" rx="5" fill="#fff"/>${qr(10, 10, 36)}<text x="28" y="72" text-anchor="middle" font-size="7.5" font-weight="700" fill="#fff">امسح هنا</text></g>
      ${car(110, 96)}${phone(150, 18, `${qr(18, 30, 38)}`, 56, 96, 10)}${spark(118, 40)}`, "العميل يمسح باركود المغسلة"),
    wash2: () => svg(`${phone(83, 16, `<g transform="translate(14 26)"><rect width="46" height="18" rx="4" fill="#fff" stroke="${INK}" stroke-width="1.5"/><line x1="23" y1="0" x2="23" y2="18" stroke="${INK}" stroke-width="1.5"/><text x="11" y="13" text-anchor="middle" font-size="8" font-weight="700" fill="${INK}">4821</text><text x="35" y="13" text-anchor="middle" font-size="8" font-weight="700" fill="${INK}">ح ب</text></g>
      ${[["داخلي وخارجي", 1], ["تلميع", 0], ["تعطير", 1]].map(([t, on], i) => `<rect x="10" y="${56 + i * 20}" width="54" height="15" rx="7.5" fill="${on ? "#E3F5EA" : "#F3ECE9"}"/><text x="58" y="${66.5 + i * 20}" text-anchor="end" font-size="7" font-weight="700" fill="${on ? GR : "#6B6268"}">${t}</text>${on ? `<circle cx="18" cy="${63.5 + i * 20}" r="3.5" fill="${GR}"/>` : ""}`).join("")}
      <rect x="10" y="116" width="54" height="12" rx="6" fill="${R}"/><text x="37" y="125" text-anchor="middle" font-size="6.5" font-weight="700" fill="#fff">٥٥ ريال · أرسل</text>`)}${spark(60, 50)}${spark(186, 120, .8, CO)}`, "يسجّل لوحته ويختار خدماته"),
    wash3: () => svg(`${car(70, 104, R)}${spark(80, 96, .9)}${spark(160, 92, .7)}${spark(124, 84, .5, "#fff")}${notif(44, 34, 152, "سيارتك جاهزة 🚗✨", "تقدر تستلمها الحين", GR)}`, "يوصله: سيارتك جاهزة"),
    wash4: () => svg(`<g transform="translate(62 34)"><rect width="116" height="100" rx="12" fill="#fff" stroke="#EADFDB" stroke-width="2"/><rect width="116" height="24" rx="12" fill="${R}"/><rect y="12" width="116" height="12" fill="${R}"/><text x="58" y="17" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">بعد أسبوعين</text>
      ${[...Array(14)].map((_, i) => `<circle cx="${16 + (i % 7) * 14}" cy="${40 + Math.floor(i / 7) * 16}" r="4" fill="${i === 13 ? R : "#EADFDB"}"/>`).join("")}<path d="M58 70c-8 10-10 15-10 19a10 10 0 0 0 20 0c0-4-2-9-10-19z" fill="#4BA3E3"/></g>${spark(190, 40)}`, "نذكّره يرجع يغسل"),
    // ===== الولاء =====
    loy1: () => svg(`${phone(83, 16, `<g transform="translate(8 26)"><rect width="58" height="76" rx="8" fill="${INK}"/>${[0, 1, 2, 3, 4, 5].map((i) => `<circle cx="${50 - (i % 3) * 16}" cy="${24 + Math.floor(i / 3) * 18}" r="6" fill="${i < 4 ? SA : "none"}" stroke="${SA}" stroke-dasharray="${i < 4 ? "" : "2 2"}"/>`).join("")}<rect x="8" y="60" width="42" height="9" rx="4.5" fill="#fff" opacity=".2"/></g><rect x="12" y="110" width="50" height="16" rx="8" fill="${INK}"/><text x="37" y="121" text-anchor="middle" font-size="6.5" font-weight="700" fill="#fff">أضف للجوال</text>`)}${spark(60, 44)}${spark(190, 120, .8, CO)}`, "العميل يحفظ بطاقته في جواله"),
    loy2: () => svg(`${stampCard(60, 50, 5)}<g transform="translate(150 22) rotate(18)"><rect x="8" width="16" height="30" rx="5" fill="${RD}"/><rect y="28" width="32" height="14" rx="4" fill="${R}"/></g>${spark(78, 40, .8)}${spark(172, 134, .7, CO)}`, "ختم مع كل طلب"),
    loy3: () => svg(`<g transform="translate(86 46)"><rect y="22" width="68" height="56" rx="6" fill="${R}"/><rect x="-4" y="10" width="76" height="16" rx="5" fill="${RD}"/><rect x="28" y="10" width="12" height="68" fill="${SA}"/><path d="M34 10c-10-16-26-8-16 0zM34 10c10-16 26-8 16 0z" fill="${SA}"/></g>${spark(70, 50)}${spark(176, 52, .8, CO)}${spark(170, 128, .6)}${spark(66, 122, .6, CO)}`, "كمّل البطاقة ومكافأته جاهزة"),
    // ===== صغيرة للأقسام =====
    reports: () => svg(`<g transform="translate(58 40)">${[38, 58, 46, 82, 64, 96].map((h, i) => `<rect x="${i * 22}" y="${100 - h}" width="14" height="${h}" rx="4" fill="${i === 5 ? SA : R}"/>`).join("")}<path d="M4 50L26 34L48 42L70 16L92 28L114 6" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/></g>`, "التقارير"),
    design: () => svg(`${phone(84, 16, `<rect x="4" y="4" width="66" height="130" rx="11" fill="${R}"/><circle cx="37" cy="46" r="24" fill="${SA}" opacity=".35"/><text x="37" y="56" text-anchor="middle" font-size="26" font-weight="700" fill="#fff">27</text><text x="37" y="92" text-anchor="middle" font-size="8" font-weight="700" fill="${SA}">طلبك جاهز!</text>`)}
      ${[R, SA, "#4C6FFF", GR].map((c, i) => `<circle cx="${50 - (i % 2) * 18}" cy="${60 + Math.floor(i / 2) * 22}" r="9" fill="${c}"/>`).join("")}${spark(186, 54)}`, "التصميم"),
    plan: () => svg(`<g transform="translate(70 40)"><rect width="100" height="92" rx="14" fill="#fff" stroke="${R}" stroke-width="2.5"/><path d="M50 18l6 12 13 2-9 9 2 13-12-6-12 6 2-13-9-9 13-2z" fill="${SA}"/><rect x="18" y="64" width="64" height="16" rx="8" fill="${R}"/></g>${spark(62, 46)}${spark(184, 124, .8, CO)}`, "الباقة"),
  };
  return { scene: (k) => (scenes[k] ? scenes[k]() : "") };
})();
window.Art = Art;
