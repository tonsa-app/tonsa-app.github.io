// مصمّم Tonsa: يصمم البيجر وبطاقة الولاء ويعدّل عليهم بنفسه، وصاحب المحل يعتمد
// يشتغل داخل المتصفح بدون تكلفة: يفهم الألوان والأمزجة ونوع المحل، ويطلع الألوان من صورة
(() => {
  const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const AR = (x) => String(x).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]);
  const latin = (v) => String(v ?? "").replace(/[٠-٩]/g, (d) => d.charCodeAt(0) - 0x660);
  const norm = (s) => latin(s).replace(/[ً-ْـ]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").toLowerCase();
  const has = (t, ...w) => w.some((x) => t.includes(norm(x)));

  // ===== ألوان =====
  const hex2rgb = (h) => [1, 3, 5].map((i) => parseInt(h.substr(i, 2), 16));
  const rgb2hex = (r, g, b) => "#" + [r, g, b].map((x) => Math.round(Math.max(0, Math.min(255, x))).toString(16).padStart(2, "0")).join("").toUpperCase();
  function hsl(h, s, l) {
    h = ((h % 360) + 360) % 360; s = Math.max(0, Math.min(100, s)) / 100; l = Math.max(0, Math.min(100, l)) / 100;
    const k = (n) => (n + h / 30) % 12, a = s * Math.min(l, 1 - l), f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
    return rgb2hex(f(0) * 255, f(8) * 255, f(4) * 255);
  }
  function toHsl(hx) {
    let [r, g, b] = hex2rgb(hx).map((x) => x / 255); const mx = Math.max(r, g, b), mn = Math.min(r, g, b); let h = 0, s = 0; const l = (mx + mn) / 2;
    if (mx !== mn) { const d = mx - mn; s = l > .5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; }
    return [h, s * 100, l * 100];
  }
  const lum = (hx) => { const c = hex2rgb(hx).map((v) => v / 255).map((x) => x <= .03928 ? x / 12.92 : Math.pow((x + .055) / 1.055, 2.4)); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
  const contrast = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
  const shade = (hx, dl) => { const [h, s, l] = toHsl(hx); return hsl(h, s, l + dl); };

  const COLORS = [
    [["عنابي", "خمري", "نبيتي"], "#7A1730"], [["احمر", "أحمر", "حمرا"], "#E5303C"], [["وردي", "زهري", "بينك"], "#E85D8A"], [["برتقالي", "برتقال"], "#FF7A1A"],
    [["اصفر", "صفرا"], "#F5B82E"], [["ذهبي", "دهبي", "قولد"], "#C9A227"], [["زعفران", "زعفراني"], "#F2A900"], [["قهوه", "قهوي", "بني", "شوكولا"], "#5A3520"],
    [["بيج", "رملي"], "#E8D8BF"], [["كريمي", "حليبي"], "#F4EDE0"], [["زيتي", "زيتوني"], "#556B2F"], [["نعناعي", "منت"], "#7FD8B6"], [["اخضر", "أخضر", "خضرا"], "#1FA57A"],
    [["تركوازي", "فيروزي"], "#1BB6B0"], [["سماوي", "لبني"], "#4BA3E3"], [["كحلي"], "#14213D"], [["ازرق", "أزرق", "زرقا"], "#2F5BEA"], [["بنفسجي", "موف"], "#7C4DFF"],
    [["ليلكي", "لافندر"], "#B79CED"], [["اسود", "أسود", "سودا"], "#0E0E10"], [["رمادي", "رصاصي"], "#8A8F98"], [["فضي"], "#C0C6CF"], [["ابيض", "أبيض", "بيضا"], "#FFFFFF"],
  ].map(([w, c]) => [w.map(norm), c]);
  // اسم اللون الأقرب (للتسمية: «فخم بالبني»)
  const colorWord = (hx) => { if (!hx) return ""; let best = null, d = 1e9; const [r, g, b] = hex2rgb(hx);
    for (const [ws, c] of COLORS) { const [r2, g2, b2] = hex2rgb(c), dd = (r - r2) ** 2 + (g - g2) ** 2 + (b - b2) ** 2; if (dd < d) { d = dd; best = ws[0]; } }
    const map = { "قهوه": "البني", "احمر": "الأحمر", "اسود": "الأسود", "ابيض": "الأبيض", "اخضر": "الأخضر", "ازرق": "الأزرق", "اصفر": "الأصفر" };
    return best ? "ب" + (map[best] || "ال" + best) : ""; };
  const findColor = (seg) => { for (const [ws, c] of COLORS) if (ws.some((w) => seg.includes(w))) return c; const m = seg.match(/#[0-9a-f]{6}/i); return m ? m[0].toUpperCase() : null; };

  // ===== أنواع المحلات =====
  const SHOPS = {
    coffee: { t: "كوفي", h: 26, s: 55, w: ["قهوه", "كوفي", "كافيه", "coffee", "cafe", "كافي"], icon: "cup", sound: "cup",
      copy: { headline: "قهوتك رقم", waiting_title: "نحضّر لك المزاج", ready_title: "قهوتك جاهزة ☕", ready_subtitle: "تعال خذها وهي حارة" } },
    specialty: { t: "مختصة", h: 22, s: 38, w: ["مختصه", "سبيشلتي", "specialty", "v60", "محمصه"], icon: "cup", sound: "marimba",
      copy: { headline: "كوبك رقم", waiting_title: "نستخلصها لك على مهل", ready_title: "كوبك جاهز", ready_subtitle: "تفضّل، استمتع بكل رشفة" } },
    burger: { t: "برقر", h: 18, s: 85, w: ["برقر", "برجر", "burger", "سماش"], icon: "burger", sound: "happy",
      copy: { headline: "برقرك رقم", waiting_title: "على الصاج الحين 🔥", ready_title: "برقرك جاهز!", ready_subtitle: "تعال خذه قبل لا يبرد" } },
    pizza: { t: "بيتزا", h: 4, s: 78, w: ["بيتزا", "pizza", "بيتزيريا"], icon: "pizza", sound: "happy",
      copy: { headline: "بيتزتك رقم", waiting_title: "بالفرن الحين", ready_title: "طلعت من الفرن! 🍕", ready_subtitle: "تفضّل استلمها من الكاونتر" } },
    shawarma: { t: "شاورما", h: 38, s: 85, w: ["شاورما", "شورما", "مشويات", "فلافل"], icon: "star", sound: "oriental",
      copy: { headline: "طلبك رقم", waiting_title: "نلفّه لك الحين", ready_title: "طلبك جاهز وحار!", ready_subtitle: "تفضّل من الكاونتر" } },
    sweets: { t: "حلويات", h: 335, s: 70, w: ["حلا", "حلويات", "كيك", "دونات", "كوكيز", "sweet", "حلى"], icon: "donut", sound: "chime",
      copy: { headline: "حلاك رقم", waiting_title: "نزيّنه لك", ready_title: "حلاك جاهز 🧁", ready_subtitle: "تفضّل، بالعافية" } },
    juice: { t: "عصير", h: 28, s: 95, w: ["عصير", "جوس", "juice", "سموذي", "كوكتيل"], icon: "drop", sound: "drops",
      copy: { headline: "عصيرك رقم", waiting_title: "نعصره لك طازج", ready_title: "عصيرك جاهز 🍹", ready_subtitle: "تعال خذه وهو بارد" } },
    tea: { t: "شاي", h: 152, s: 55, w: ["شاي", "كرك", "tea", "chai", "شاهي"], icon: "cup", sound: "harp",
      copy: { headline: "كوبك رقم", waiting_title: "على النار الحين", ready_title: "شايك جاهز 🫖", ready_subtitle: "تفضّل، وصحتين" } },
    bakery: { t: "مخبز", h: 34, s: 62, w: ["مخبز", "خبز", "معجنات", "كرواسون", "bakery", "فطاير"], icon: "croissant", sound: "bell",
      copy: { headline: "طلبك رقم", waiting_title: "من الفرن لك", ready_title: "طازج وجاهز 🥐", ready_subtitle: "تفضّل استلمه من الكاونتر" } },
    icecream: { t: "آيسكريم", h: 205, s: 70, w: ["ايسكريم", "آيس كريم", "جيلاتو", "icecream"], icon: "icecream", sound: "chime",
      copy: { headline: "طلبك رقم", waiting_title: "نغرف لك", ready_title: "جاهز قبل لا يذوب 🍦", ready_subtitle: "تعال بسرعة" } },
    restaurant: { t: "مطعم", h: 10, s: 65, w: ["مطعم", "مطبخ", "restaurant", "مندي", "كبسه"], icon: "star", sound: "bell",
      copy: { headline: "طلبك رقم", waiting_title: "المطبخ شغّال عليه", ready_title: "طلبك جاهز!", ready_subtitle: "تفضّل استلمه، بالعافية" } },
    carwash: { t: "مغسلة", h: 205, s: 72, w: ["مغسله", "غسيل", "سيارات", "wash"], icon: "car", sound: "digital",
      copy: { headline: "سيارتك", waiting_title: "نلمّعها لك", ready_title: "سيارتك تلمع ✨", ready_subtitle: "تقدر تستلمها الحين" } },
  };
  const guessShop = (name, kind) => { if (kind === "carwash") return "carwash"; const n = norm(name); for (const [k, v] of Object.entries(SHOPS)) if (v.w.some((w) => n.includes(norm(w)))) return k; return null; };

  // ===== الأمزجة =====
  const MOODS = {
    lux: { t: "فخم", w: ["فخم", "راقي", "فاخر", "كلاس", "luxury", "ملكي"], names: ["فخم"] },
    calm: { t: "هادي", w: ["هادي", "ناعم", "بسيط", "مينيمال", "فاتح", "ابيض", "صافي", "minimal"], names: ["هادي"] },
    bold: { t: "جريء", w: ["جريء", "حيوي", "قوي", "يلفت", "صارخ", "مجنون", "bold"], names: ["جريء"] },
    neon: { t: "نيون", w: ["نيون", "ليلي", "سهر", "neon", "مضيء", "سايبر"], names: ["نيون"] },
    warm: { t: "دافي", w: ["دافي", "دافئ", "حنون", "شتوي", "مريح", "warm"], names: ["دافي"] },
    fresh: { t: "منعش", w: ["منعش", "بارد", "صيفي", "طبيعي", "fresh", "خفيف"], names: ["منعش"] },
  };
  const SEASONS = {
    ramadan: { w: ["رمضان", "رمضاني", "فانوس"], t: "رمضاني",
      pager: { primary: "#1D4E89", accent: "#E8C36A", background: "#081428", style: "glow", layout: "spotlight", sound: "oriental", ready_title: "طلبك جاهز، رمضان كريم 🌙", waiting_title: "نجهّز لك فطورك" },
      card: { color: "#0B1E3F", accent: "#E8C36A", layout: "circle", corners: "ticket", last: "star", message: "رمضان كريم، وكل عام وأنت بخير 🌙" } },
    eid: { w: ["عيد", "العيد", "معايده"], t: "عيد",
      pager: { primary: "#7C4DFF", accent: "#FFD45C", background: "#140A2E", style: "glow", layout: "ticket", sound: "happy", ready_title: "طلبك جاهز، وعيدك مبارك 🎉" },
      card: { color: "#2A1260", accent: "#FFD45C", layout: "road", corners: "ticket", last: "gift", message: "عيدكم مبارك 🎉" } },
    national: { w: ["وطني", "اليوم الوطني", "يوم التاسيس", "سعودي", "اخضر وابيض"], t: "وطني",
      pager: { primary: "#006C35", accent: "#FFFFFF", background: "#03190D", style: "glow", layout: "spotlight", sound: "horn", ready_title: "طلبك جاهز 💚", waiting_title: "نجهّزه بحب" },
      card: { color: "#006C35", accent: "#FFFFFF", layout: "rows", corners: "round", last: "star", message: "دام عزك يا وطن 💚" } },
    winter: { w: ["شتا", "شتاء", "برد", "ثلج"], t: "شتوي",
      pager: { primary: "#3B6E8F", accent: "#E9F3FA", background: "#0A1620", style: "glow", layout: "minimal", ready_title: "طلبك جاهز، يدفّيك ❄️" },
      card: { color: "#E7F1FA", accent: "#2A5E8C", layout: "circle", corners: "round", last: "star" } },
    summer: { w: ["صيف", "صيفي", "حر", "بحر"], t: "صيفي",
      pager: { primary: "#FF7A1A", accent: "#2EC4B6", background: "#FFFFFF", style: "light", layout: "split", ready_title: "جاهز ومنعش! 🧊" },
      card: { color: "#FFB627", accent: "#13315C", layout: "road", corners: "round", last: "gift" } },
  };
  const TONES = { lux: { headline: "طلبكم", waiting_title: "نُعدّه لكم بعناية", ready_title: "طلبكم بانتظاركم", ready_subtitle: "نتشرف باستقبالكم عند الكاونتر" },
    formal: { headline: "رقم طلبك", waiting_title: "جاري تحضير طلبك", ready_title: "طلبك جاهز", ready_subtitle: "تفضل بالاستلام من الكاونتر" },
    fun: { headline: "رقمك المحظوظ", waiting_title: "نسوي لك شي يستاهل الانتظار", ready_title: "جاهز يا بطل! 🎉", ready_subtitle: "تعال قبل لا يبرد 😄" } };
  const SOUNDS = [["tonsa", ["تونسا", "tonsa", "الاصلي"]], ["bell", ["جرس"]], ["chime", ["رنين"]], ["marimba", ["ماريمبا"]], ["harp", ["هارب"]], ["happy", ["فرح"]], ["soft", ["هادي"]],
    ["oriental", ["شرقي"]], ["digital", ["رقمي"]], ["alert", ["تنبيه"]], ["cup", ["فنجال"]], ["drops", ["قطرات"]], ["horn", ["بوق"]]];
  const ICONS = [["iced", ["مثلج", "ايس", "بارد"]], ["croissant", ["كرواسون"]], ["donut", ["دونات"]], ["burger", ["برقر", "برجر"]], ["pizza", ["بيتزا"]], ["icecream", ["ايسكريم", "آيسكريم"]],
    ["car", ["سياره"]], ["drop", ["قطره"]], ["sparkle", ["لمعه"]], ["heart", ["قلب"]], ["star", ["نجمه"]], ["cup", ["كوب", "فنجان", "قهوه"]]];

  // ===== مولّد التصاميم =====
  let seed = 7;
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  const pick = (a) => a[Math.floor(rnd() * a.length)];
  function pagerFrom(mood, h, s0 = 70) {
    const s = Math.max(35, s0);
    switch (mood) {
      case "lux": return { background: hsl(h, 28, 6), primary: hsl(h, s * .7, 30), accent: Math.abs(h - 42) < 25 ? "#F3E7C9" : hsl(42, 70, 64), style: "glow", layout: "spotlight" };
      case "calm": return { background: hsl(h, 45, 97), primary: hsl(h, s * .65, 42), accent: hsl(h, s * .6, 38), style: "light", layout: "minimal" };
      case "bold": return { background: hsl(h, 60, 8), primary: hsl(h, Math.min(95, s + 15), 50), accent: hsl(h + 150, 95, 62), style: "solid", layout: "split" };
      case "neon": return { background: hsl(h + 210, 55, 5), primary: hsl(h, 95, 55), accent: hsl(h + 55, 100, 64), style: "glow", layout: "neon" };
      case "warm": { const w = h > 60 && h < 300 ? 28 : h; return { background: hsl(w, 45, 7), primary: hsl(w, 72, 45), accent: hsl(w + 18, 90, 68), style: "glow", layout: "ticket" }; }
      default: return { background: "#FFFFFF", primary: hsl(h, s, 44), accent: hsl(h + 35, 85, 42), style: "light", layout: "ticket" };
    }
  }
  function cardFrom(mood, h, s0 = 70) {
    const s = Math.max(35, s0);
    switch (mood) {
      case "lux": return { color: hsl(h, 22, 9), accent: hsl(42, 62, 66), layout: "rows", corners: "round", last: "star" };
      case "calm": return { color: hsl(h, 40, 94), accent: hsl(h, s * .7, 36), layout: "rows", corners: "round", last: "gift" };
      case "bold": return { color: hsl(h, Math.min(95, s + 10), 44), accent: hsl(h + 40, 100, 88), layout: "road", corners: "sharp", last: "gift" };
      case "neon": return { color: hsl(h + 210, 50, 7), accent: hsl(h, 100, 62), layout: "circle", corners: "ticket", last: "star" };
      case "warm": { const w = h > 60 && h < 300 ? 28 : h; return { color: hsl(w, 55, 22), accent: hsl(w + 15, 92, 72), layout: "circle", corners: "ticket", last: "gift" }; }
      default: return { color: hsl(h, s * .8, 46), accent: "#FFFFFF", layout: "road", corners: "round", last: "gift" };
    }
  }
  const moodOf = (t) => { for (const [k, m] of Object.entries(MOODS)) if (has(t, ...m.w)) return k; return null; };
  const seasonOf = (t) => { for (const [k, m] of Object.entries(SEASONS)) if (has(t, ...m.w)) return k; return null; };

  // يصلّح أي تصميم بيجر عشان الكلام والرقم يقرون
  function fixPager(T0) {
    const T = { ...T0 }, notes = [];
    if (T.style === "light" && lum(T.background) < .45) { T.background = hsl(toHsl(T.primary)[0], 40, 97); notes.push("فتّحت الخلفية لأن الأسلوب فاتح"); }
    const bg = T.style === "solid" ? T.primary : T.background;
    if (contrast(T.accent, bg) < 3) {
      const [h, s] = toHsl(T.accent), dark = lum(bg) < .25;
      let a = T.accent; for (let i = 0; i < 14 && contrast(a, bg) < 3.2; i++) a = shade(a, dark ? 6 : -6);
      if (contrast(a, bg) < 3) a = dark ? hsl(h, s, 88) : hsl(h, Math.max(s, 40), 18);
      T.accent = a; notes.push("غيّرت درجة لون «طلبك جاهز» شوي عشان يقرا واضح");
    }
    // اللون السادة الفاتح: الرقم الأبيض ما يبان، نغمّق الأساسي
    if (T.style === "solid" && contrast("#FFFFFF", T.primary) < 2.6) { let p = T.primary; for (let i = 0; i < 10 && contrast("#FFFFFF", p) < 3; i++) p = shade(p, -5); T.primary = p; notes.push("غمّقت اللون الأساسي عشان الرقم يبان"); }
    if (T.style === "light" && contrast(T.primary, T.background) < 3) { let p = T.primary; for (let i = 0; i < 10 && contrast(p, T.background) < 3.2; i++) p = shade(p, -5); T.primary = p; notes.push("غمّقت الرقم شوي"); }
    const patch = {}; for (const k of ["background", "accent", "primary"]) if (T[k] !== T0[k]) patch[k] = T[k];
    return { patch: Object.keys(patch).length ? patch : null, notes };
  }

  // ===== استخراج الألوان من صورة =====
  function paletteFromImage(file) {
    return new Promise((ok, no) => {
      const url = URL.createObjectURL(file), im = new Image();
      im.onload = () => {
        const c = document.createElement("canvas"), n = 72; c.width = c.height = n; const x = c.getContext("2d"); x.drawImage(im, 0, 0, n, n);
        const d = x.getImageData(0, 0, n, n).data, bins = new Map();
        for (let i = 0; i < d.length; i += 4) { if (d[i + 3] < 200) continue; const k = (d[i] >> 4) << 8 | (d[i + 1] >> 4) << 4 | (d[i + 2] >> 4); const b = bins.get(k) || [0, 0, 0, 0]; b[0] += d[i]; b[1] += d[i + 1]; b[2] += d[i + 2]; b[3]++; bins.set(k, b); }
        const cols = [...bins.values()].sort((a, b) => b[3] - a[3]).slice(0, 40).map((b) => ({ hex: rgb2hex(b[0] / b[3], b[1] / b[3], b[2] / b[3]), n: b[3] }));
        const out = [];
        for (const cc of cols) if (out.every((o) => contrast(o.hex, cc.hex) > 1.35 || Math.abs(toHsl(o.hex)[0] - toHsl(cc.hex)[0]) > 28)) out.push(cc);
        URL.revokeObjectURL(url);
        if (!out.length) return no(new Error("ما قدرت أقرا الصورة"));
        const by = (f) => [...out].sort((a, b) => f(b) - f(a))[0].hex;
        const vivid = by((o) => toHsl(o.hex)[1] * (1 - Math.abs(toHsl(o.hex)[2] - 50) / 60) * Math.sqrt(o.n));
        const dark = by((o) => -toHsl(o.hex)[2]), light = by((o) => toHsl(o.hex)[2]);
        ok({ all: out.slice(0, 5).map((o) => o.hex), vivid, dark, light });
      };
      im.onerror = () => { URL.revokeObjectURL(url); no(new Error("الصورة ما فتحت، جرّب PNG أو JPG")); };
      im.src = url;
    });
  }

  // ===== الواجهة =====
  const AV = '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="16" fill="#1B1418"/><path d="M9 23l3.2-.8L22.5 11.9a2.1 2.1 0 0 0-3-3L9.3 19.2z" fill="#F5B82E"/><path d="M9 23l.8-3.2 2.4 2.4z" fill="#E5303C"/><path d="M23.5 18.5l.9 2.2 2.2.9-2.2.9-.9 2.2-.9-2.2-2.2-.9 2.2-.9z" fill="#fff"/></svg>';
  const SVGI = { send: '<path d="M20 12H4M10 6l-6 6 6 6"/>', clip: '<path d="M21 11.5l-8.6 8.6a5.5 5.5 0 0 1-7.8-7.8l8.6-8.6a3.7 3.7 0 0 1 5.2 5.2l-8.6 8.6a1.8 1.8 0 0 1-2.6-2.6l7.9-7.9"/>', undo: '<path d="M9 14L4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-1"/>', check: '<path d="M4 12.5l5 5L20 6.5"/>' };
  const ico = (k) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SVGI[k]}</svg>`;

  function mount(host, o) {
    const isCard = o.kind === "card";
    const st = () => o.get();
    const hist = [];
    let shopKey = guessShop(o.shop.name, o.shop.kind) || o.shop.type || null;
    seed = [...(o.shop.name || "t")].reduce((a, c) => a + c.charCodeAt(0), 0) % 233280;
    const city = o.shop.city || o.shop.name || "حائل";
    host.innerHTML = `<div class="dz">
      <header class="dz-h"><span class="dz-av">${AV}</span><div class="grow"><b>نقش <span class="dz-role">مصمّمك الخاص</span></b><small><i class="dz-live"></i>${o.view ? "يصمم هوية محلك كلها ويعدّلها بنفسه" : isCard ? "يصمم بطاقة ولائك ويعدّلها بنفسه" : "يصمم البيجر اللي يطلع لعميلك ويعدّله بنفسه"}، وأنت تعتمد</small></div></header>
      <div class="dz-log" aria-live="polite"></div>
      <div class="dz-chips" aria-label="اقتراحات"></div>
      <form class="dz-in"><label class="dz-att" title="أرفق صورة">${ico("clip")}<input type="file" accept="image/png,image/jpeg,image/webp" class="sr"><span class="sr">أرفق صورة شعارك أو محلك</span></label>
        <label class="sr" for="dzQ">اكتب للمصمم</label><input id="dzQ" autocomplete="off" maxlength="200" placeholder="اكتب وش تبي… مثلًا: خله فخم بالذهبي">
        <button type="submit" aria-label="أرسل">${ico("send")}</button></form>
    </div>`;
    const log = host.querySelector(".dz-log"), input = host.querySelector("#dzQ"), chipsEl = host.querySelector(".dz-chips");
    const scroll = () => (log.scrollTop = log.scrollHeight);
    const say = (html, who = "bot") => { const d = document.createElement("div"); d.className = "dz-m " + who; d.innerHTML = html; log.appendChild(d); scroll(); return d; };
    const chips = (list) => (chipsEl.innerHTML = list.map((q) => `<button type="button" data-q="${esc(q)}">${esc(q)}</button>`).join(""));
    const DEFAULT_CHIPS = isCard ? ["صمّم لي بطاقة تناسب محلي", "فاجئني", "خلها فخمة بالذهبي", "١٢ ختم والمكافأة مشروب مجاني", "وش رأيك بتصميمي؟"]
      : o.kits ? ["صمّم هوية تناسب محلي", "وريني التصاميم الجاهزة", "طبّق عود ملكي", "صمّم لوحة الكاشير", "وش رأيك بتصميمي؟"] : ["صمّم لي صفحة طلب تناسب محلي", "فاجئني", "خله فخم بالذهبي", "خل الكلام مرح", "وش رأيك بتصميمي؟"];
    const snap = () => JSON.stringify({ s: st(), c: o.card ? o.card.get() : null });
    let pending = null;
    const change = (patch, msg, note = "") => {
      hist.push(pending || snap()); pending = null;
      o.apply(patch);
      const fix = isCard ? "" : guard();
      const m = say(`${msg}${fix ? `<p class="dz-fix">${fix}</p>` : ""}${note}<div class="dz-done"><span>${ico("check")} تغيّر في المعاينة</span><button type="button" data-undo>${ico("undo")} تراجع</button></div>`);
      return m;
    };
    // المصمم ما يخلي الكلام يضيع على الخلفية
    function guard() { const r = fixPager(st()); if (r.patch) o.apply(r.patch); return r.notes.join("، "); }
    const sw = (c) => `<i class="dz-sw" style="background:${c}" title="${c}"></i>`;

    // بطاقة فكرة مصغرة
    function conceptHtml(c, i) {
      if (isCard) {
        const p = c.patch; return `<button type="button" class="dz-cc" data-concept="${i}"><span class="dz-mini card" style="background:${p.color};color:${p.accent}">
          ${[0, 1, 2, 3, 4, 5].map((k) => `<i style="${k < 4 ? `background:${p.accent}` : `border:1.5px dashed ${p.accent}`}"></i>`).join("")}</span><b>${esc(c.name)}</b><small>${esc(c.mood)}</small></button>`;
      }
      const p = { ...st(), ...c.patch }, light = p.style === "light";
      const bg = p.style === "glow" ? `radial-gradient(120% 80% at 50% 0%,${p.primary},${p.background} 72%)` : p.style === "solid" ? p.primary : p.background;
      return `<button type="button" class="dz-cc" data-concept="${i}"><span class="dz-mini" style="background:${bg};color:${light ? "#1B1418" : "#fff"}">
        <em style="color:${light ? p.primary : p.layout === "neon" ? p.accent : "inherit"};${p.layout === "neon" ? `text-shadow:0 0 10px ${p.accent}` : ""}">${AR(27)}</em><span style="color:${p.accent}">${esc((c.patch.ready_title || st().ready_title || "طلبك جاهز").slice(0, 16))}</span></span><b>${esc(c.name)}</b><small>${esc(c.mood)}</small></button>`;
    }
    let concepts = [];
    function propose(forMood, forSeason, h0) {
      const shop = SHOPS[shopKey] || null;
      const base = h0 ?? (shop ? shop.h : toHsl(isCard ? st().color : st().primary)[0]);
      const sat = shop ? shop.s : 70;
      const order = forMood ? [forMood, ...Object.keys(MOODS).filter((m) => m !== forMood)] : Object.keys(MOODS).sort(() => rnd() - .5);
      concepts = [];
      if (forSeason) { const S0 = SEASONS[forSeason]; concepts.push({ name: S0.t, mood: "موسمي", patch: { ...(isCard ? S0.card : S0.pager) } }); }
      for (const m of order) {
        if (concepts.length >= 3) break;
        const jitter = concepts.length ? (rnd() - .5) * 40 : 0;
        const patch = isCard ? cardFrom(m, base + jitter, sat) : pagerFrom(m, base + jitter, sat);
        if (!isCard && shop) Object.assign(patch, m === "lux" ? TONES.lux : shop.copy, { sound: m === "neon" ? "digital" : shop.sound });
        if (isCard && shop) patch.icon = shop.icon;
        if (!isCard) Object.assign(patch, fixPager({ ...st(), ...patch }).patch || {});
        concepts.push({ name: `${MOODS[m].t} ${colorWord(isCard ? patch.color : patch.primary)}`.trim(), mood: SHOPS[shopKey]?.t || "", patch });
      }
      return concepts;
    }
    function offerConcepts(intro) {
      const cs = concepts;
      change({ ...cs[0].patch, _concept: cs[0].name }, `${intro} طبّقت لك أول فكرة: <b>«${esc(cs[0].name)}»</b>. هذي فكرتين ثانية، اضغط وحدة تتبدل:<div class="dz-cs">${cs.map(conceptHtml).join("")}</div>`);
    }

    // ===== فهم الكلام =====
    function parseCard(t, raw, did) {
      const patch = {};
        const n = t.match(/(\d{1,2})\s*(ختم|اختام|طابع)/) || t.match(/(?:عدد الاختام|الاختام)\s*(\d{1,2})/);
        if (n) { patch.goal = Math.min(20, Math.max(3, +n[1])); did.push(`عدد الأختام ${AR(patch.goal)}`); }
        const b = t.match(/(\d)\s*(?:اختام)?\s*هديه/) || t.match(/هديه\s*(\d)/); if (b) { patch.bonus = Math.min(3, +b[1]); did.push("أختام الهدية"); }
        const rw = raw.match(/المكافأ[ةه]\s*[:：]?\s*(.+)/); if (rw) { patch.reward_ar = rw[1].replace(/^(هي|تكون)\s+/, "").trim().slice(0, 40); did.push("المكافأة"); }
        const ms = raw.match(/(الرساله|الرسالة|رسالة|رساله)\s*[:：]\s*(.+)/); if (ms) { patch.message = ms[2].trim().slice(0, 80); did.push("الرسالة"); }
        if (has(t, "الختم", "ختم", "ايقونه", "الشكل")) for (const [v, ws] of ICONS) if (ws.some((w) => t.includes(norm(w)))) { patch.icon = v; did.push("شكل الختم"); break; }
        for (const [v, ws] of [["circle", ["دائره", "دايره"]], ["road", ["طريق", "مسار"]], ["rows", ["صفوف"]]]) if (ws.some((w) => t.includes(norm(w)))) { patch.layout = v; did.push("ترتيب الأختام"); }
        for (const [v, ws] of [["sharp", ["حاده", "حاد"]], ["ticket", ["زوايا تذكره", "قص تذكره"]], ["round", ["دائريه", "ناعمه"]]]) if (ws.some((w) => t.includes(norm(w)))) { patch.corners = v; did.push("الزوايا"); }
        if (has(t, "اخر ختم", "الاخير")) { if (has(t, "نجمه")) patch.last = "star"; else if (has(t, "هديه")) patch.last = "gift"; else patch.last = "same"; did.push("آخر ختم"); }
      return patch;
    }
    function handle(raw) {
      pending = snap();
      const t = norm(raw);
      const tc = t.replace(/(المكافاه|(الرساله|رساله|العنوان|عنوان|لما يجهز|الجاهز|جاهز|تحتها|تحت|الوصف|وهو ينتظر|ينتظر|الانتظار)\s*[:：]).*$/, "");
      if (has(t, "تراجع", "رجعه", "رجع اللي", "الغ اخر")) return undo();
      if (/^(احفظ|اعتمد|اعتمده|احفظه|تمام احفظ|ثبت)/.test(t.trim()) || has(t, "احفظ التصميم", "اعتمد التصميم")) return doSave();
      // يصمم لكل شي: يتنقل بين البيجر والبطاقة والشاشات واللوحة
      let switched = null;
      if (o.view) for (const [v, ws] of [["card", ["البطاقه", "بطاقه الولاء", "بطاقه"]], ["tv", ["تلفزيون", "شاشه الانتظار", "التلفزيون"]], ["poster", ["لوحه", "بوستر", "طباعه", "مطبوع", "الكاشير"]], ["notif", ["اشعار", "التنبيه", "شاشه القفل"]], ["pager", ["البيجر", "التذكره", "صفحه الطلب"]]]) if (ws.some((w) => t.includes(norm(w)))) { switched = o.view(v); break; }
      if (o.kits) {
        const kit = o.kits.find((k) => t.includes(norm(k.name)));
        if (kit) { hist.push(snap()); o.applyKit(kit); say(`طبّقت <b>«${esc(kit.name)}»</b> على كل شي: البيجر والبطاقة والشاشات واللوحة.<br><small>${esc(kit.tag)}</small><div class="dz-done"><span>${ico("check")} تغيّر في المعاينة</span><button type="button" data-undo>${ico("undo")} تراجع</button></div>`); return chips(["خله أغمق", "خل الكلام مرح", "احفظ"]); }
        if (has(t, "جاهزه", "قوالب", "تصاميم فخمه", "الكتالوج")) { o.showKits?.(); return say("فتحت لك التصاميم الجاهزة. اختر وحدة، وبعدين قلّي وش أعدّل عليها."); }
      }
      if (has(t, "عدله لي", "عدلها لي", "صلحه", "صلحها", "حسنه", "حسنها")) {
        hist.push(snap());
        const fx = isCard ? null : fixPager(st());
        const extra = {}; if (!isCard && !st().ready_title && SHOPS[shopKey]) Object.assign(extra, SHOPS[shopKey].copy);
        if (isCard && !st().reward_ar) extra.reward_ar = o.shop.kind === "carwash" ? "غسلة مجانية" : "مشروبك علينا";
        if (isCard && contrast(st().color || "#121715", st().accent || "#D9BC84") < 3) extra.accent = lum(st().color || "#121715") < .3 ? "#F3E2B8" : "#2B1A12";
        o.apply({ ...(fx?.patch || {}), ...extra });
        const n = [...(fx?.notes || []), ...(extra.ready_title ? ["كتبت لك جمل تشبه محلك"] : []), ...(extra.reward_ar ? [`حطيت المكافأة «${extra.reward_ar}» (غيّرها لو تبي)`] : []), ...(extra.accent ? ["وضّحت لون الأختام"] : [])];
        say(n.length ? `أبشر: ${n.map(esc).join("، ")}.<div class="dz-done"><span>${ico("check")} تغيّر في المعاينة</span><button type="button" data-undo>${ico("undo")} تراجع</button></div>` : "تصميمك ما يحتاج تصليح، كل شي واضح 👌 تبي أجرّب لك فكرة جديدة؟ قل «فاجئني».");
        return chips(["فاجئني", "احفظ"]);
      }
      if (has(t, "وش رايك", "قيم", "رايك بتصميمي", "انتقد", "كيف تصميمي")) return critique();
      // نوع المحل
      const sk = Object.entries(SHOPS).find(([, v]) => v.w.some((w) => t.includes(norm(w))));
      if (sk && !shopKey) shopKey = sk[0];
      else if (sk && has(t, "محلي", "عندي", "انا", "نوعه")) shopKey = sk[0];
      const season = seasonOf(tc), mood = moodOf(tc);
      if (has(t, "فاجئني", "فاجئ", "عشوائي", "اقترح", "افكار", "صمم لي", "صمم", "تصميم جديد", "غير كل", "احترافي", "تناسب محلي", "يناسب محلي")) {
        if (!shopKey && !mood && !season) { say("أبشر. عشان أطلع تصميم يشبهك، وش نوع محلك؟"); return chips(Object.values(SHOPS).filter((v) => isCard || o.shop.kind !== "carwash" || v === SHOPS.carwash).slice(0, 8).map((v) => "محلي " + v.t)); }
        propose(mood, season);
        offerConcepts(shopKey ? `هذي أفكار تناسب ${SHOPS[shopKey].t} مثل ${esc(o.shop.name)}.` : "صممت لك من الصفر.");
        return chips(["خله أغمق", "غيّر الفكرة", "احفظ", "تراجع"]);
      }
      if (sk && t.replace(/محلي|عندي|انا/g, "").trim().length <= norm(sk[1].t).length + 4) {
        propose(mood, season); offerConcepts(`حلو، ${SHOPS[shopKey].t}!`); return chips(["غيّر الفكرة", "خله فخم", "احفظ"]);
      }
      if (has(t, "غير الفكره", "فكره ثانيه", "غيرها", "مو حلو", "ما عجبني", "ثاني")) { propose(null, null); offerConcepts("ولا يهمك، هذي أفكار جديدة."); return; }
      if (season) { propose(null, season); offerConcepts(`لمسة ${SEASONS[season].t}.`); return chips(["احفظ", "تراجع", "فاجئني"]); }

      const patch = {}; const did = [];
      // الكلام (للبيجر)
      if (!isCard) {
        const grab = (re) => { const m = raw.match(re); return m ? m[m.length - 1].trim().slice(0, 80) : null; };
        const hl = grab(/(العنوان|عنوان)\s*[:：]\s*(.+)/), rt = grab(/(لما يجهز|جاهز|الجاهز)\s*[:：]\s*(.+)/), rs = grab(/(تحتها|تحت|الوصف)\s*[:：]\s*(.+)/), wt = grab(/(وهو ينتظر|ينتظر|الانتظار)\s*[:：]\s*(.+)/);
        if (hl) { patch.headline = hl; did.push("العنوان"); } if (rt) { patch.ready_title = rt; did.push("جملة «جاهز»"); }
        if (rs) { patch.ready_subtitle = rs; did.push("الجملة تحتها"); } if (wt) { patch.waiting_title = wt; did.push("جملة الانتظار"); }
        if (has(t, "الكلام", "النص", "الصياغه", "الاسلوب الكتابي", "الكتابه") || has(t, "مرح", "رسمي", "فصحى")) {
          const tone = has(t, "مرح", "مضحك", "خفيف دم", "فله") ? TONES.fun : has(t, "رسمي", "فصحى") ? TONES.formal : has(t, "فخم", "راقي") ? TONES.lux : (SHOPS[shopKey]?.copy || TONES.fun);
          Object.assign(patch, tone); did.push("الكلام كله");
        }
        for (const [v, ws] of SOUNDS) if (has(t, "نغمه", "صوت", "رنه") && ws.some((w) => t.includes(norm(w)))) { patch.sound = v; did.push("النغمة"); o.play?.(v); }
        for (const [v, ws] of [["light", ["اسلوب فاتح", "خلفيه فاتحه", "خله فاتح", "ابيض"]], ["solid", ["سادة", "ساده", "لون واحد"]], ["glow", ["توهج", "اضاءه", "يلمع"]]]) if (ws.some((w) => t.includes(norm(w)))) { patch.style = v; did.push("الأسلوب"); }
        for (const [v, ws] of [["ticket", ["تذكره"]], ["neon", ["نيون"]], ["minimal", ["بسيط", "مينيمال"]], ["split", ["نصين", "قسمين"]], ["spotlight", ["كلاسيك", "كلاسيكي"]]]) if (ws.some((w) => t.includes(norm(w)))) { patch.layout = v; did.push("الترتيب"); }
        if (o.card) { const cd = []; const cp = parseCard(t, raw, cd); if (cd.length) { o.card.apply(cp); did.push(...cd.map((x) => "البطاقة: " + x)); } }
      } else Object.assign(patch, parseCard(t, raw, did));
      // الألوان: ننظر لكل جزء من الجملة (بعد ما نشيل النصوص اللي كتبها مثل المكافأة)
      const parts = tc.split(/[،,.]|\s+و\s*(?=ال)/);
      for (const seg of parts) {
        const c = findColor(seg); if (!c) continue;
        if (!isCard && o.card && has(seg, "الختم", "الاختام", "البطاقه")) { const k = has(seg, "الختم", "الاختام") ? "accent" : "color"; o.card.apply({ [k]: c }); did.push(k === "accent" ? "البطاقة: لون الختم" : "البطاقة: لونها"); continue; }
        if (isCard) { if (has(seg, "الختم", "الاختام", "الثانوي", "الكلام")) { patch.accent = c; did.push("لون الختم"); } else { patch.color = c; did.push("لون البطاقة"); } }
        else if (has(seg, "الخلفيه", "الخلفية", "ورا")) { patch.background = c; did.push("الخلفية"); }
        else if (has(seg, "الثانوي", "جاهز", "الكلام", "النص", "الرقم")) { patch.accent = c; did.push("اللون الثانوي"); }
        else { if (mood) continue; patch.primary = c; did.push("اللون الأساسي"); if (!has(t, "الخلفيه") && st().style !== "light" && lum(st().background) < .2) patch.background = hsl(toHsl(c)[0], 35, 7); }
      }
      // المزاج: يبني على لون المحل الحالي
      if (mood) {
        const c = findColor(tc), base = c ? toHsl(c) : toHsl(isCard ? st().color : st().primary);
        Object.assign(patch, isCard ? cardFrom(mood, base[0], base[1]) : pagerFrom(mood, base[0], base[1]));
        if (c && mood === "lux" && !isCard && toHsl(c)[1] > 40 && Math.abs(toHsl(c)[0] - 45) < 20) Object.assign(patch, { accent: c });
        if (c && mood === "lux" && isCard && Math.abs(toHsl(c)[0] - 45) < 20) patch.accent = c;
        did.unshift(`المزاج: ${MOODS[mood].t}`);
      }
      // أغمق / أفتح
      if (has(t, "اغمق", "غامق", "داكن")) { if (isCard) patch.color = shade(patch.color || st().color, -10); else { patch.background = shade(patch.background || st().background, -5); patch.primary = shade(patch.primary || st().primary, -8); } did.push("أغمق"); }
      if (has(t, "افتح", "فاتح شوي", "انور")) { if (isCard) patch.color = shade(patch.color || st().color, 10); else { patch.primary = shade(patch.primary || st().primary, 8); if (st().style !== "light") patch.background = shade(patch.background || st().background, 4); } did.push("أفتح"); }
      if (has(t, "اعكس", "عكس الالوان", "بدل الالوان")) { if (isCard) Object.assign(patch, { color: st().accent || "#D9BC84", accent: st().color }); else Object.assign(patch, { primary: st().accent, accent: st().primary }); did.push("عكست الألوان"); }
      if (!isCard && has(t, "شعار", "لوقو", "لوجو") && !has(t, "شيل")) { say("أرفق صورة الشعار من زر 📎 تحت، وأحطه وأطلع لك ألوانه بعد."); return; }
      if (!isCard && has(t, "شيل الشعار", "احذف الشعار")) { patch.logo = undefined; did.push("شلت الشعار"); }

      if (did.length) {
        change(patch, `تم. عدّلت: ${did.map(esc).join("، ")}.${patch.primary || patch.color ? `<div class="dz-sws">${[patch.color, patch.primary, patch.accent, patch.background].filter(Boolean).map(sw).join("")}</div>` : ""}`);
        return chips(isCard ? ["أغمق شوي", "فاجئني", "احفظ", "وش رأيك بتصميمي؟"] : ["أغمق شوي", "خل الكلام مرح", "احفظ", "وش رأيك بتصميمي؟"]);
      }
      if (switched) { say(`هذي <b>${esc(switched)}</b>. كل اللي أصممه يمشي عليها بنفس الهوية. قلّي وش تبي فيها، أو «فاجئني».`); return chips(["فاجئني", "خله فخم", "احفظ"]); }
      say(`ما فهمت قصدك تمامًا. جرّب مثل:<ul class="dz-ex">${(isCard ? ["خلها بنية والختم ذهبي", "١٠ أختام والمكافأة: قهوة مجانية", "الختم كرواسون بترتيب دائرة", "فاجئني"] : ["خله ليلي نيون بالأزرق", "الخلفية سوداء والثانوي ذهبي", "لما يجهز: قهوتك جاهزة يا بطل", "النغمة شرقي"]).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>أو أرفق صورة شعارك وأطلع ألوانك منها.`);
      chips(DEFAULT_CHIPS);
    }
    function undo() {
      if (!hist.length) return say("ما فيه شي أتراجع عنه.");
      const prev = JSON.parse(hist.pop()); o.apply(prev.s, true); if (prev.c && o.card) o.card.apply(prev.c, true);
      say("رجّعته مثل ما كان.");
    }
    async function doSave() {
      if (o.locked) return say("التصميم يتحفظ في الباقة الاحترافية. تقدر تلعب فيه وتشوف المعاينة، ولما ترقّي يتحفظ بضغطة.");
      const m = say('<span class="dz-pen" aria-label="يصمم…"><svg viewBox="0 0 60 18"><path d="M2 12c6-10 10 6 16-2s9-7 13 0 8 6 12-2 8-4 15 2"/></svg></span>');
      try { await o.save(); m.innerHTML = isCard ? "اعتمدته ✓ البطاقة الجديدة صارت عند عملائك." : "اعتمدته ✓ التذاكر الجديدة تطلع بهالشكل."; }
      catch (e) { m.innerHTML = "ما انحفظ: " + esc(e.message || "صار خطأ"); }
    }
    function critique() {
      const T = st(), out = [];
      if (isCard) {
        const c = contrast(T.color || "#121715", T.accent || "#D9BC84");
        out.push(c >= 4.5 ? "الأختام واضحة على البطاقة ممتاز 👌" : c >= 2.6 ? "الأختام تنشاف، بس لو تبيها أوضح قلّي «خل الختم أفتح»." : "الأختام ضايعة على لون البطاقة، أنصحك تغيّر لون الختم.");
        out.push((T.goal || 10) <= 8 ? "عدد الأختام قليل: العميل يوصل المكافأة بسرعة، حلو للبداية." : (T.goal || 10) >= 14 ? "عدد الأختام كثير، العميل ممكن يمل. ١٠ رقم مريح." : "عدد الأختام متوازن.");
        out.push(T.reward_ar ? `المكافأة «${esc(T.reward_ar)}» واضحة.` : "ما كتبت المكافأة! اكتب مثلًا: «المكافأة: مشروب مجاني».");
      } else {
        const bg = T.style === "light" ? T.background : T.style === "solid" ? T.primary : T.background;
        const c = contrast(T.accent, bg); out.push(c >= 4.5 ? "«طلبك جاهز» يقرا بوضوح حتى من بعيد 👌" : c >= 3 ? "«طلبك جاهز» مقروء، بس ممكن يصير أوضح." : "«طلبك جاهز» ضعيف على الخلفية، خلني أعدّله؟");
        const [h1] = toHsl(T.primary), [h2] = toHsl(T.accent), d = Math.abs(h1 - h2) % 360, dd = Math.min(d, 360 - d);
        out.push(dd < 20 ? "ألوانك من عيلة وحدة: هادية ومتناسقة." : dd > 140 ? "ألوانك متضادة: تلفت النظر، تناسب الزحمة." : "ألوانك متقاربة بشكل حلو.");
        out.push(T.logo ? "الشعار موجود، ممتاز للهوية." : "ما فيه شعار. أرفقه من 📎 ويطلع فوق الرقم.");
        if (!T.ready_title) out.push("جملة «جاهز» على الافتراضي. تبي أكتب لك وحدة تشبه محلك؟ قلّي «خل الكلام مرح».");
      }
      say("رأيي بصراحة:<ul class=\"dz-ex\">" + out.map((x) => `<li>${x}</li>`).join("") + "</ul>");
      chips(isCard ? ["عدّلها لي", "فاجئني", "احفظ"] : ["عدّله لي", "فاجئني", "احفظ"]);
    }

    // ===== صورة =====
    let lastImg = null;
    host.querySelector('input[type=file]').onchange = async (e) => {
      const f = e.target.files[0]; e.target.value = ""; if (!f) return;
      say(`<span class="dz-img">${esc(f.name)}</span>`, "me");
      try {
        const p = await paletteFromImage(f); lastImg = f;
        const [h, s] = toHsl(p.vivid);
        const patch = isCard ? { color: lum(p.dark) < .08 ? p.dark : hsl(h, Math.min(s, 70), 18), accent: p.light && contrast(p.light, p.dark) > 3 ? p.light : hsl(h, s, 75) }
          : { primary: p.vivid, background: lum(p.dark) < .1 ? p.dark : hsl(h, 35, 7), accent: contrast(p.light, p.dark) > 3 ? p.light : hsl(h + 30, 90, 66), style: "glow" };
        change(patch, `طلّعت ألوانك من الصورة:<div class="dz-sws">${p.all.map(sw).join("")}</div>وركّبتها على ${isCard ? "البطاقة" : "التذكرة"}.`);
        chips(isCard ? ["أغمق شوي", "اعكس الألوان", "احفظ"] : ["حطها شعار", "اعكس الألوان", "خله فاتح", "احفظ"]);
      } catch (x) { say(esc(x.message)); }
    };
    const setLogo = async () => {
      if (!lastImg || !o.readImage) return say("أرفق الصورة أول من 📎.");
      try { const d = await o.readImage(lastImg, 256); change({ logo: d }, "حطيتها شعار فوق الرقم."); } catch (x) { say(esc(x.message)); }
    };

    host.querySelector(".dz-in").onsubmit = (e) => { e.preventDefault(); const v = input.value.trim(); if (!v) return; input.value = ""; ask(v); };
    const ask = (v) => {
      say(esc(v), "me");
      if (norm(v).includes("حطها شعار")) return setLogo();
      const dots = say('<span class="dz-pen" aria-label="يصمم…"><svg viewBox="0 0 60 18"><path d="M2 12c6-10 10 6 16-2s9-7 13 0 8 6 12-2 8-4 15 2"/></svg></span>');
      setTimeout(() => { dots.remove(); handle(v); }, 380 + Math.random() * 260);
    };
    chipsEl.onclick = (e) => { const b = e.target.closest("[data-q]"); if (b) ask(b.dataset.q); };
    log.addEventListener("click", (e) => {
      const q = e.target.closest(".dz-moods [data-q]"); if (q) return ask(q.dataset.q);
      const u = e.target.closest("[data-undo]"); if (u) { u.disabled = true; return undo(); }
      const c = e.target.closest("[data-concept]"); if (c) { const k = concepts[+c.dataset.concept]; if (!k) return; hist.push(snap()); o.apply({ ...k.patch, _concept: k.name }); if (!isCard) guard(); log.querySelectorAll(".dz-cc").forEach((x) => x.setAttribute("aria-pressed", x === c)); say(`حطيت «${esc(k.name)}». عجبك؟ قل «احفظ».`); }
    });
    const [h0, s0] = toHsl(isCard ? (st().color || "#121715") : (st().primary || "#E5303C"));
    const MB = isCard ? [["lux", "فخم", cardFrom("lux", h0, s0)], ["calm", "هادي", cardFrom("calm", h0, s0)], ["bold", "جريء", cardFrom("bold", h0, s0)], ["neon", "نيون", cardFrom("neon", h0, s0)], ["warm", "دافي", cardFrom("warm", h0, s0)], ["fresh", "منعش", cardFrom("fresh", h0, s0)]]
      : [["lux", "فخم", pagerFrom("lux", h0, s0)], ["calm", "هادي", pagerFrom("calm", h0, s0)], ["bold", "جريء", pagerFrom("bold", h0, s0)], ["neon", "نيون", pagerFrom("neon", h0, s0)], ["warm", "دافي", pagerFrom("warm", h0, s0)], ["fresh", "منعش", pagerFrom("fresh", h0, s0)]];
    say(`هلا! أنا <b>نقش</b>، مصمّمك الخاص. ${o.view ? "أصمم هوية محلك كلها: البيجر، البطاقة، شاشة الانتظار، اللوحة المطبوعة، والتنبيه" : isCard ? "أصمم بطاقة ولائك" : "أصمم البيجر اللي يطلع على جوال عميلك"}، وأعدّل عليها وأنت تشوف.<br>ابدأ بمزاج، أو اكتب لي بكلامك، أو أرفق شعارك 📎 وأطلع ألوانك منه.
      <div class="dz-moods">${MB.map(([k, t, p]) => { const c1 = isCard ? p.color : p.primary, c2 = p.accent, c3 = isCard ? p.color : p.background; return `<button type="button" data-q="${t === "هادي" ? "خله هادي" : "خله " + t}" style="--c1:${c1};--c2:${c2};--c3:${c3}"><i></i><span>${t}</span></button>`; }).join("")}</div>${o.locked ? '<p class="dz-fix">تقدر تجرّب كل شي، والحفظ في الباقة الاحترافية.</p>' : ""}`);
    chips(DEFAULT_CHIPS);
    return { ask };
  }
  window.TonsaDesigner = { mount, paletteFromImage, contrast, fixPager };
})();
