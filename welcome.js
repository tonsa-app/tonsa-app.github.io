// الصفحة الرئيسية للزوار (قبل الدخول)
// الهوية: «النداء». ألوان القهوة السعودية (أخضر الهيل، ذهبي القهوة، الزعفران)، والأحمر للنداء بس.
// اللحظة الوحيدة المتحركة: الجوال يرن وتطلع منه دوائر النداء.
window.renderWelcome = (U, page = "home") => {
  const { I, AR, esc, PRICES, $, $$ } = U;
  const WA = "https://wa.me/966505484034";
  const STORE = "https://apps.apple.com/sa/app/tonsa/id6838883741?l=ar";
  const APPLE = '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M16.4 12.6c0-2.4 2-3.6 2.1-3.7-1.2-1.7-3-1.9-3.6-1.9-1.5-.2-3 .9-3.8.9-.8 0-2-.9-3.3-.9-1.7 0-3.3 1-4.2 2.5-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8s2 .8 3.3.8c1.4 0 2.3-1.2 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9 0 0-2.8-1.1-2.8-4.3zM13.9 5.4c.7-.8 1.2-2 1-3.2-1 .1-2.2.7-2.9 1.5-.6.7-1.2 1.9-1.1 3.1 1.1.1 2.3-.6 3-1.4z"/></svg>';
  const BADGE = (dark) => `<a class="x-store${dark ? " d" : ""}" href="${STORE}" target="_blank" rel="noopener">${APPLE}<span><small>للمحلات، حمّله من</small><b dir="ltr">App Store</b></span></a>`;
  const WAICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.7 14.9L2 22l5.3-1.3A10 10 0 1 0 12 2zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3.1.8.8-3-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>';
  // العلامة: نقطة النداء ودائرتين
  const MARK = '<svg class="x-mark" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="5" fill="#E5303C"/><path d="M8.2 8.2a11 11 0 0 0 0 15.6M23.8 8.2a11 11 0 0 1 0 15.6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M3.6 3.6a17.5 17.5 0 0 0 0 24.8M28.4 3.6a17.5 17.5 0 0 1 0 24.8" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" opacity=".45"/></svg>';
  const STAMPS = [["cup", "كوب"], ["bean", "حبة بن"], ["iced", "كاسة"], ["donut", "دونات"], ["mug", "مق"], ["cone", "آيسكريم"]];
  const STAMP_SVG = {
    cup: '<path d="M5 9h11v4a5 5 0 0 1-5 5H10a5 5 0 0 1-5-5z"/><path d="M16 10h1.5a2.5 2.5 0 0 1 0 5H16M9 3c0 1.5 1 1.5 1 3M12 3c0 1.5 1 1.5 1 3"/>',
    bean: '<ellipse cx="12" cy="12" rx="6" ry="8" transform="rotate(30 12 12)"/><path d="M9 6c3 3 3 9 6 12"/>',
    iced: '<path d="M6 7h12l-1.5 13h-9z"/><path d="M6 7l1-3h10l1 3M13 2l-1 5"/>',
    donut: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>',
    mug: '<path d="M5 6h11v10a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z"/><path d="M16 9h2a2 2 0 0 1 0 4h-2"/>',
    cone: '<path d="M7 11l5 11 5-11"/><circle cx="12" cy="8" r="5"/>',
    gift: '<rect x="4" y="9" width="16" height="11" rx="1"/><path d="M3 9h18M12 9v11M12 9c-2-4-6-4-6-1s6 1 6 1 6 2 6-1-4-3-6 1"/>',
  };
  const st = (k, cls = "") => `<svg class="stp ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${STAMP_SVG[k]}</svg>`;
  const L = { icon: "cup", goal: 8, reward: "مشروبك علينا", stamps: 3 };
  const FAQ = [
    ["العميل لازم يحمّل تطبيق؟", "لا. يمسح الباركود بكاميرا جواله وتطلع له الصفحة على طول، في الآيفون والأندرويد."],
    ["وش أحتاج عشان أبدأ؟", "جوال أو آيباد أو كمبيوتر للكاشير، وورقة الباركود قدام العميل. وتقدر تحط شاشة صغيرة يطلع عليها باركود كل فاتورة لحاله."],
    ["أقدر آخذ بطاقة الولاء بدون البيجر؟", "إيه. الولاء اشتراك لحاله، أو تاخذ الاثنين وتختم للعميل وقت ما يستلم طلبه."],
    ["أقدر أغيّر الشكل بعد ما أبدأ؟", "إيه، الألوان والشعار والكلام والنغمة وشكل البطاقة في أي وقت، وأختام عملائك تبقى محفوظة."],
    ["أقدر ألغي؟", "إيه، الاشتراك الشهري تلغيه أي وقت وما يتجدد لحاله."],
  ];
  const LFAQ = [
    ["العميل لازم يحمّل تطبيق؟", "لا. يمسح باركود محلك وتنحفظ البطاقة في جواله على طول."],
    ["كيف أختم للعميل؟", "من تطبيق Tonsa أو من لوحة المحل في الكمبيوتر، تمسح باركود بطاقته أو تكتب رقمها."],
    ["أقدر أغيّر الشكل بعد ما أبدأ؟", "إيه، الشكل والعدد والجائزة والألوان في أي وقت، وأختام عملائك تبقى محفوظة."],
    ["أحتاج البيجر عشان أستخدم الولاء؟", "لا، بطاقة الولاء اشتراك لحاله. ولو تبي الاثنين، فيه الباقة الكاملة."],
    ["أقدر ألغي؟", "إيه، الاشتراك الشهري تلغيه أي وقت وما يتجدد لحاله."],
  ];
  const P = PRICES.cafe, LP = PRICES.loyalty;
  const PLANS = {
    both: [
      { t: "الأساسية", d: "البيجر وبطاقة الولاء مع بعض.", p: P.basic + LP.loyalty, f: ["«طلبك جاهز» على جوال العميل", "نداء أخير بضغطة", "بطاقة أختام بألوانك وشعارك", "ختم وقت ما يستلم طلبه", "تقرير اليوم وتقييم العميل"], no: ["تصميم تذكرة العميل والنغمات", "تقارير ١٤ يوم والدخل"] },
      { t: "الاحترافية", d: "كل شي، وأدوات تكبّر شغلك.", p: P.pro + LP.loyalty_pro, best: true, f: ["كل اللي في الأساسية", "شعارك وألوانك على تذكرة العميل و١٣ نغمة", "شاشة العميل والمطبخ وشاشة الانتظار", "«قرّبت» و«مكافأتك جاهزة» ومين بدأ يغيب", "تقارير الزحمة والدخل وتنبيه العميل الزعلان", "إعلانات على التذكرة وأكثر من فرع"] },
    ],
    loyalty: [
      { t: "الأساسية", d: "بطاقة الولاء بروحها، بدون البيجر.", p: LP.loyalty, f: ["بطاقة أختام بألوانك وشعارك", "تختار الشكل والعدد والجائزة", "ختم بضغطة من الجوال أو الكمبيوتر", "إحصائيات البطاقات"], no: ["النقشات والصور والمستويات", "تنبيه «قرّبت» ومين بدأ يغيب"] },
      { t: "الاحترافية", d: "بطاقة على كيفك، وأدوات ترجّع العميل.", p: LP.loyalty_pro, best: true, f: ["كل اللي في الأساسية", "نقشات وخطوط وصور", "مستويات وأوسمة للعملاء", "«قرّبت» و«مكافأتك جاهزة»", "قائمة العملاء اللي غابوا", "تصميم للمواسم مثل رمضان"] },
    ],
  };
  let pk = page === "loyalty" ? "loyalty" : "both";
  if (page !== "loyalty") { try { sessionStorage.removeItem("tonsa.kind"); } catch {} }
  const CATS2 = window.TONSA_FEATURES || [];
  const LOYF = (CATS2.find((c) => c.id === "loyalty") || { groups: [] }).groups.flatMap((g) => g.items);

  const NAV = `<header class="x-top"><div class="x-wrap x-top-in">
    <a class="x-brand" href="#" data-top>${MARK}<span dir="ltr">Tonsa</span></a>
    <nav class="x-links" id="twLinks" aria-label="الأقسام">
      <a href="#"${page === "loyalty" ? "" : ' data-go="how"'}>كيف يشتغل</a><a href="#loyalty"${page === "loyalty" ? ' aria-current="page"' : ""}>بطاقة الولاء</a><a href="#" data-go="prices">الأسعار</a><a href="#" data-go="faq">الأسئلة</a><a href="#login" class="x-mob">دخول المحلات</a>
    </nav>
    <button type="button" class="x-menu" id="twMenu" aria-expanded="false" aria-controls="twLinks" aria-label="القائمة"><span></span><span></span></button>
    <a class="x-btn x-ghost x-hide-m" href="#login">دخول</a><a class="x-btn x-dark" href="#signup"${page === "loyalty" ? ' data-kind="loyalty"' : ""}>جرّبه ٧ أيام مجانًا</a>
  </div></header>`;

  // المسرح: الكاشير يضغط «جاهز» وجوال العميل يرن
  const STAGE = `<div class="x-stage" aria-label="تجربة: الكاشير يضغط جاهز وجوال العميل يرن">
    <div class="x-waves" aria-hidden="true"><i></i><i></i><i></i></div>
    <div class="x-phone" id="xPhone" role="img" aria-label="جوال العميل"><div class="x-scr">
      <span class="x-isl" id="xIsl"><i></i><b>٢٧</b><em>جاهز</em></span>
      <span class="x-date">الأحد ٢٩ نوفمبر</span><span class="x-time">٩:٤١</span>
      <div class="x-note" id="dNote"><span class="x-ic" id="dIc">${MARK}</span><div><div class="x-note-h"><b>Tonsa</b><small>الآن</small></div><b id="dT">طلبك جاهز</b><p id="dP">طلب ٢٧ جاهز في كوفي الهيل، تفضّل استلمه.</p></div></div>
      <div class="x-mini" id="dCard"></div>
    </div></div>
    <div class="x-till"><div class="x-till-h"><span>شاشة الكاشير</span><span class="x-chip" id="dState">نحضّر</span></div>
      <div class="x-tk"><small>طلب رقم</small><b>٢٧</b></div>
      <button type="button" class="x-btn x-red x-block" id="dBtn">جاهز</button>
      <p class="x-hint" id="dHint" aria-live="polite">اضغط «جاهز» وشوف جوال العميل</p></div>
  </div>`;

  const TRY = `<div class="x-try"><div id="lcPrev"></div>
    <div class="x-ctl"><p class="x-lbl">شكل الختم</p><div class="x-shapes">${STAMPS.map(([k, t]) => `<button type="button" data-st="${k}" aria-pressed="${k === L.icon}" aria-label="${t}">${st(k)}</button>`).join("")}</div></div>
    <div class="x-ctl x-ctl2"><div><p class="x-lbl">عدد الأختام</p><div class="x-step"><button type="button" id="gm" aria-label="أقل">−</button><b id="gv">${AR(L.goal)}</b><button type="button" id="gp" aria-label="أكثر">+</button></div></div>
      <div class="grow"><p class="x-lbl">الجائزة</p><div class="x-seg">${["مشروبك علينا", "حلا مجاني", "خصم ٥٠٪"].map((r) => `<button type="button" data-rw="${r}" aria-pressed="${r === L.reward}">${r}</button>`).join("")}</div></div></div>
  </div>`;

  const HOME = `<section class="x-hero"><div class="x-wrap x-hero-in">
    <div class="x-hero-copy">
      <p class="x-kicker">بيجر وبطاقة ولاء على جوال العميل</p>
      <h1 class="x-h1">العميل يجلس،<br>وجواله <span class="x-call">يناديه</span></h1>
      <p class="x-lead">تضغط «جاهز» ويرن جوال عميلك وهو جالس، ولما يستلم ينطبع له ختم في بطاقته. بدون أجهزة تشتريها، وبدون تطبيق يحمّله العميل.</p>
      <div class="x-row"><a class="x-btn x-saffron x-lg" href="#signup">ابدأ ٧ أيام مجانًا</a><a class="x-btn x-line-d x-lg" href="#" data-go="how">كيف يشتغل</a></div>
      <p class="x-fine">بدون بطاقة بنكية، وتلغي أي وقت.</p>
    </div>
    ${STAGE}
  </div></section>

  <section class="x-facts"><div class="x-wrap x-facts-in">
    <div><b>بدون أجهزة</b><span>ما تشتري ولا تشحن شي</span></div>
    <div><b>دقيقة</b><span>وتبدأ أول طلب</span></div>
    <div><b>آيفون وأندرويد</b><span>بدون تطبيق للعميل</span></div>
    <div><b>٦ لغات</b><span>التنبيه بلغة جوال العميل</span></div>
  </div></section>

  <section class="x-sec" id="how"><div class="x-wrap">
    <div class="x-head"><p class="x-kicker">كيف يشتغل</p><h2 class="x-h2">ثلاث خطوات عند الكاونتر</h2></div>
    <ol class="x-steps">
      <li><span class="x-n">١</span><div class="x-step-art">${artScan()}</div><h3>يمسح الباركود</h3><p>ورقة عند الكاشير أو شاشة صغيرة. العميل يمسح بكاميرا جواله وتفتح تذكرة طلبه.</p></li>
      <li><span class="x-n">٢</span><div class="x-step-art">${artReady()}</div><h3>تضغط «جاهز»</h3><p>من الجوال أو الآيباد أو الكمبيوتر. يرن جواله حتى لو كان مقفل أو في جيبه.</p></li>
      <li><span class="x-n">٣</span><div class="x-step-art">${artStamp()}</div><h3>يستلم وينطبع له ختم</h3><p>بطاقة ولاء باسم محلك، ولما يكمّلها يرجع ياخذ مكافأته.</p></li>
    </ol>
  </div></section>

  <section class="x-sec x-sec-paper" id="products"><div class="x-wrap x-duo">
    <article class="x-prod">
      <p class="x-kicker">البيجر</p><h2 class="x-h2">ينادي عميلك</h2>
      <ul class="x-list">
        <li><b>«طلبك جاهز» على شاشة القفل</b><span>بصوت ونغمة محلك، وبلغة جوال العميل.</span></li>
        <li><b>نداء أخير بضغطة</b><span>لو تأخر، تذكير ثاني بدون ما ترفع صوتك.</span></li>
        <li><b>شاشات لمحلك</b><span>شاشة باركود عند الكاشير، شاشة للمطبخ، وتلفزيون ينادي الأرقام.</span></li>
        <li><b>تعرف وقت الزحمة</b><span>متوسط الانتظار وعدد طلبات اليوم وتقييم العملاء.</span></li>
      </ul>
      <div class="x-ticket" aria-hidden="true"><div class="a"><small>كوفي الهيل · طلب رقم</small><b>٢٧</b></div><div class="b"><small style="color:inherit;opacity:.7">الحين</small><b>طلبك جاهز</b></div></div>
    </article>
    <article class="x-prod x-prod-loy">
      <p class="x-kicker">بطاقة الولاء</p><h2 class="x-h2">ويرجّعه لك</h2>
      ${TRY}
      <a class="x-more" href="#loyalty">تبي بطاقة الولاء بس؟ موجودة لحالها ←</a>
    </article>
  </div></section>

  <section class="x-sec" id="why"><div class="x-wrap">
    <div class="x-head"><p class="x-kicker">مقارنة</p><h2 class="x-h2">ليش مو أجهزة البيجر؟</h2></div>
    <div class="x-cmp" role="table" aria-label="Tonsa مقابل أجهزة البيجر">
      <div class="x-cmp-r x-cmp-h" role="row"><span role="columnheader"></span><span role="columnheader">أجهزة البيجر</span><span role="columnheader" class="us">Tonsa</span></div>
      ${[["تبدأ فيه", "تشتري أجهزة وشاحن", "جوال العميل يكفي"], ["يضيع أو يخرب", "يصير، وتشتري بداله", "ما فيه جهاز يضيع"], ["الشحن", "كل يوم", "ما تحتاج"], ["النظافة", "يتنقل بين الأيادي", "كل واحد بجواله"], ["العميل طلع برا المحل", "الإشارة تنقطع", "يوصله وين ما كان"], ["بطاقة ولاء وتقارير", "ما فيه", "موجودة"], ["اسم محلك وألوانك", "ما فيه", "على كل شاشة"]]
        .map(([t, a, b]) => `<div class="x-cmp-r" role="row"><b role="rowheader">${t}</b><span role="cell">${a}</span><span role="cell" class="us">${b}</span></div>`).join("")}
    </div>
  </div></section>`;

  const LOY = `<section class="x-hero x-hero-loy"><div class="x-wrap x-hero-in">
    <div class="x-hero-copy">
      <p class="x-kicker">بطاقة الولاء، اشتراك لحاله</p>
      <h1 class="x-h1">ختم مع كل طلب،<br>والعميل <span class="x-call">يرجع</span></h1>
      <p class="x-lead">بطاقة أختام بشكل محلك، يحفظها العميل في جواله بدون تطبيق. تختم له بضغطة، ولما يكمّل يستلم مكافأته ويرجع يجمع من جديد.</p>
      <div class="x-row"><a class="x-btn x-saffron x-lg" href="#signup" data-kind="loyalty">ابدأ ٧ أيام مجانًا</a><a class="x-btn x-line-d x-lg" href="#" data-go="prices">الأسعار</a></div>
      <p class="x-fine">بدون بطاقة بنكية، وتلغي أي وقت.</p>
    </div>
    <div class="x-stage x-stage-card">${TRY}</div>
  </div></section>

  <section class="x-sec" id="how"><div class="x-wrap">
    <div class="x-head"><p class="x-kicker">كيف يشتغل</p><h2 class="x-h2">ثلاث خطوات، والعميل يرجع</h2></div>
    <ol class="x-steps">${[["يحفظ بطاقته في جواله", "يمسح باركود محلك، وتنحفظ عنده بدون تطبيق.", artScan()], ["ختم مع كل طلب", "تختم له من الجوال أو الكمبيوتر بمسح بطاقته.", artStamp()], ["يكمّل ويستلم مكافأته", "ويوصله «قرّبت» و«مكافأتك جاهزة» لحالها.", artReady()]].map(([t, d, a], i) => `<li><span class="x-n">${AR(i + 1)}</span><div class="x-step-art">${a}</div><h3>${t}</h3><p>${d}</p></li>`).join("")}</ol>
  </div></section>

  <section class="x-sec x-sec-paper" id="lfeat"><div class="x-wrap">
    <div class="x-head"><p class="x-kicker">المميزات</p><h2 class="x-h2">كل اللي في البطاقة</h2></div>
    <div class="x-feat">${LOYF.map((f) => `<div><b>${esc(f.t)}</b>${f.d ? `<p>${esc(f.d)}</p>` : ""}${f.soon ? '<span class="x-tag">قريبًا</span>' : f.pro ? '<span class="x-tag">الاحترافية</span>' : ""}</div>`).join("")}</div>
  </div></section>`;

  const PRICES_SEC = `<section class="x-sec" id="prices"><div class="x-wrap">
    <div class="x-head x-head-row"><div><p class="x-kicker">الأسعار</p><h2 class="x-h2">${page === "loyalty" ? "أسعار بطاقة الولاء" : "باقة لكل محل"}</h2><p class="x-sub">لكل فرع بالشهر، والسنة بسعر ١٠ شهور. كل الباقات فيها ٧ أيام مجانًا.</p></div>
      ${page === "loyalty" ? "" : '<div class="x-seg x-pk" role="group" aria-label="الاشتراك"><button type="button" data-pkb="both" aria-pressed="true">البيجر والولاء</button><button type="button" data-pkb="loyalty" aria-pressed="false">الولاء بس</button></div>'}</div>
    <div class="x-plans" id="plans"></div>
    <p class="x-fine x-fine-c">تدفع بتحويل بنكي، ومدى وApple Pay قريب.</p>
  </div></section>`;

  const FAQ_SEC = `<section class="x-sec x-sec-paper" id="faq"><div class="x-wrap x-faq">
    <div class="x-head"><p class="x-kicker">أسئلة</p><h2 class="x-h2">أسئلة تتكرر</h2><p class="x-sub">ما لقيت جوابك؟ <a href="${WA}" target="_blank" rel="noopener">كلّمنا واتساب</a></p></div>
    <div>${(page === "loyalty" ? LFAQ : FAQ).map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</div>
  </div></section>`;

  const TAIL = `<section class="x-end"><div class="x-wrap x-end-in">
    <div class="x-end-rings" aria-hidden="true"><i></i><i></i><i></i><span>${MARK}</span></div>
    <h2 class="x-h1">جرّبه في محلك اليوم</h2>
    <p class="x-lead">٧ أيام بكل المميزات، وما نطلب بطاقة بنكية.</p>
    <div class="x-row x-row-c"><a class="x-btn x-saffron x-lg" href="#signup"${page === "loyalty" ? ' data-kind="loyalty"' : ""}>ابدأ الحين</a><a class="x-btn x-line-d x-lg" href="${WA}" target="_blank" rel="noopener">كلّمنا واتساب</a></div>
    ${BADGE(true)}
  </div></section>
  <footer class="x-foot"><div class="x-wrap x-foot-in">
    <div><a class="x-brand" href="#" data-top>${MARK}<span dir="ltr">Tonsa</span></a><p>بيجر وبطاقة ولاء للكوفيهات والمطاعم والمغاسل.<br>من <a href="https://digitalinsights.sa" target="_blank" rel="noopener">رؤى الرقمية</a>، حائل.</p></div>
    <nav aria-label="روابط"><a href="#">البيجر والولاء</a><a href="#loyalty">بطاقة الولاء</a><a href="#" data-go="prices">الأسعار</a><a href="#" data-go="faq">الأسئلة</a><a href="${STORE}" target="_blank" rel="noopener">App Store</a><a href="support.html">الدعم</a><a href="privacy.html">الخصوصية</a><a href="https://wa.me/?text=${encodeURIComponent("شف هالفكرة: بيجر على جوال العميل، وبطاقة ولاء بدون تطبيق 👇\nhttps://tonsa-app.github.io/")}" target="_blank" rel="noopener">أرسله لصاحب محل</a></nav>
  </div></footer>
  <a class="x-wa" href="${WA}?text=${encodeURIComponent("السلام عليكم، عندي سؤال عن Tonsa")}" target="_blank" rel="noopener" aria-label="كلّمنا واتساب">${WAICON}</a>`;

  $("#root").innerHTML = `<div class="x">${NAV}<main>${page === "loyalty" ? LOY : HOME}${PRICES_SEC}${FAQ_SEC}</main>${TAIL}</div>`;
  window.scrollTo(0, 0);

  // ===== الباقات والتنقل =====
  const drawPlans = () => {
    $$("[data-pkb]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.pkb === pk));
    $("#plans").innerHTML = PLANS[pk].map((p) => `<div class="x-plan${p.best ? " best" : ""}">${p.best ? '<span class="x-badge">ننصح فيها</span>' : ""}<h3>${p.t}</h3><p class="x-pd">${p.d}</p>
      <div class="x-price"><b>${AR(p.p)}</b><span>ريال<br>بالشهر</span></div>
      <ul>${p.f.map((t) => `<li>${I("check", "i")}<span>${t}</span></li>`).join("")}${(p.no || []).map((t) => `<li class="no">${I("x", "i")}<span>${t}</span></li>`).join("")}</ul>
      <a class="x-btn ${p.best ? "x-dark" : "x-line"} x-block" href="#signup"${pk === "loyalty" ? ' data-kind="loyalty"' : ""}>ابدأ مجانًا</a></div>`).join("");
    $$("#plans [data-kind]").forEach((x) => x.addEventListener("click", () => { try { sessionStorage.setItem("tonsa.kind", x.dataset.kind); } catch {} }));
  };
  $$("[data-pkb]").forEach((b) => (b.onclick = () => { pk = b.dataset.pkb; drawPlans(); }));
  $$("[data-go]").forEach((a) => (a.onclick = (e) => { e.preventDefault(); closeMenu(); $("#" + a.dataset.go)?.scrollIntoView({ behavior: "smooth" }); }));
  const top = $(".x-top"), mb = $("#twMenu");
  const closeMenu = () => { top?.classList.remove("open"); mb?.setAttribute("aria-expanded", "false"); };
  mb.onclick = () => { const o = !top.classList.contains("open"); top.classList.toggle("open", o); mb.setAttribute("aria-expanded", o); };
  $$("#twLinks a").forEach((a) => a.addEventListener("click", closeMenu));
  if (!window.__twEsc) { window.__twEsc = true; document.addEventListener("keydown", (e) => { if (e.key === "Escape") { document.querySelector(".x-top")?.classList.remove("open"); document.querySelector("#twMenu")?.setAttribute("aria-expanded", "false"); } }); }
  $$("[data-top]").forEach((a) => (a.onclick = (e) => { e.preventDefault(); scrollTo({ top: 0, behavior: "smooth" }); }));
  const onScroll = () => top?.classList.toggle("scrolled", scrollY > 12);
  window.removeEventListener("scroll", window.__xScroll || (() => {})); window.__xScroll = onScroll; window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  drawPlans();

  // ===== بطاقة الولاء (معاينة) =====
  const card = (mini) => { const n = L.goal; let h = ""; for (let i = 0; i < n; i++) h += i === n - 1 ? `<span class="s last">${st("gift")}</span>` : `<span class="s${i < L.stamps ? " on" : ""}">${st(L.icon)}</span>`;
    return `<div class="x-card${mini ? " mini" : ""}"><div class="x-card-h"><span class="x-card-l">ك</span><div><b>كوفي الهيل</b><small>بطاقة الأختام</small></div><span class="x-card-c" dir="ltr">${L.stamps}/${n}</span></div>
      <div class="x-grid" style="--n:${Math.min(4, Math.ceil(n / 2))}">${h}</div><p class="x-card-f">باقي ${AR(n - 1 - L.stamps)} أختام على <b>${esc(L.reward)}</b></p></div>`; };
  const drawCard = () => { $("#lcPrev").innerHTML = card(false); $("#gv").textContent = AR(L.goal); };
  $$("[data-st]").forEach((b) => (b.onclick = () => { L.icon = b.dataset.st; $$("[data-st]").forEach((x) => x.setAttribute("aria-pressed", x === b)); drawCard(); }));
  $$("[data-rw]").forEach((b) => (b.onclick = () => { L.reward = b.dataset.rw; $$("[data-rw]").forEach((x) => x.setAttribute("aria-pressed", x === b)); drawCard(); }));
  $("#gm").onclick = () => { L.goal = Math.max(4, L.goal - 1); L.stamps = Math.min(L.stamps, L.goal - 2); drawCard(); };
  $("#gp").onclick = () => { L.goal = Math.min(12, L.goal + 1); drawCard(); };
  drawCard();

  // ===== التجربة: جاهز ← الجوال يرن ← استلم واختم ← ينطبع ختم =====
  if ($("#dBtn")) {
    let step = 0, auto;
    const ring = () => { try { const c = new (window.AudioContext || window.webkitAudioContext)(), t = c.currentTime; [988, 1319].forEach((f, i) => { const o = c.createOscillator(), g = c.createGain(); o.frequency.value = f; g.gain.setValueAtTime(.0001, t + i * .15); g.gain.exponentialRampToValueAtTime(.2, t + i * .15 + .02); g.gain.exponentialRampToValueAtTime(.0001, t + i * .15 + .45); o.connect(g).connect(c.destination); o.start(t + i * .15); o.stop(t + i * .15 + .5); }); } catch {} };
    const setStep = (s, sound) => {
      if (!$("#dBtn")) return;
      step = s;
      const stage = $(".x-stage"), btn = $("#dBtn");
      stage.classList.toggle("ring", s === 1); stage.classList.toggle("ready", s >= 1);
      $("#dNote").classList.toggle("show", s >= 1);
      $("#dCard").innerHTML = s === 2 ? card(true) : ""; $("#dCard").classList.toggle("show", s === 2);
      if (s === 2) { $("#dT").textContent = "انطبع لك ختم"; $("#dP").textContent = `باقي ${AR(L.goal - 2 - L.stamps)} أختام على ${L.reward}.`; }
      else { $("#dT").textContent = "طلبك جاهز"; $("#dP").textContent = "طلب ٢٧ جاهز في كوفي الهيل، تفضّل استلمه."; }
      $("#dState").textContent = ["نحضّر", "جاهز", "استلم"][s];
      btn.textContent = ["جاهز", "استلم واختم", "من جديد"][s];
      btn.className = "x-btn x-block " + ["x-red", "x-saffron", "x-line"][s];
      $("#dHint").textContent = ["اضغط «جاهز» وشوف جوال العميل", "رن جواله وهو جالس. لما يستلم، اختم له.", "انطبع له ختم في بطاقته."][s];
      if (s === 1) { $("#xPhone").classList.remove("buzz"); void $("#xPhone").offsetWidth; $("#xPhone").classList.add("buzz"); if (sound) ring(); }
    };
    $("#dBtn").onclick = () => { clearTimeout(auto); if (step === 2) L.stamps = 3; else if (step === 1) L.stamps = Math.min(L.goal - 2, L.stamps + 1); setStep((step + 1) % 3, true); };
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) auto = setTimeout(() => setStep(1, false), 2200);
  }
  $$("[data-kind]").forEach((x) => x.addEventListener("click", () => { try { sessionStorage.setItem("tonsa.kind", x.dataset.kind); } catch {} }));

  // رسومات الخطوات: خط واحد، ألوان الهوية
  function artScan() { return `<svg viewBox="0 0 120 90" aria-hidden="true"><rect x="14" y="14" width="40" height="56" rx="6" class="a-paper"/><rect x="21" y="21" width="26" height="26" rx="2" class="a-ink"/><rect x="25" y="25" width="7" height="7" class="a-paper"/><rect x="36" y="36" width="7" height="7" class="a-paper"/><rect x="21" y="54" width="26" height="4" rx="2" class="a-gold"/><rect x="66" y="10" width="38" height="70" rx="9" class="a-ink"/><rect x="70" y="16" width="30" height="58" rx="5" class="a-paper"/><path d="M76 34h18M76 34v-6M94 34v-6M76 52h18M76 52v6M94 52v6" class="a-line"/><path d="M58 40l6 0" class="a-dash"/></svg>`; }
  function artReady() { return `<svg viewBox="0 0 120 90" aria-hidden="true"><rect x="40" y="8" width="40" height="74" rx="10" class="a-ink"/><rect x="44" y="14" width="32" height="62" rx="6" class="a-deep"/><rect x="47" y="26" width="26" height="14" rx="4" class="a-paper"/><circle cx="52" cy="33" r="3" class="a-red"/><rect x="57" y="30" width="13" height="2.5" rx="1" class="a-ink"/><rect x="57" y="34.5" width="9" height="2" rx="1" class="a-mute"/><path d="M30 28a26 26 0 0 0 0 34M90 28a26 26 0 0 1 0 34" class="a-ring"/><path d="M20 20a38 38 0 0 0 0 50M100 20a38 38 0 0 1 0 50" class="a-ring a-ring2"/></svg>`; }
  function artStamp() { return `<svg viewBox="0 0 120 90" aria-hidden="true"><rect x="14" y="18" width="92" height="56" rx="10" class="a-ink"/>${[0, 1, 2, 3].map((i) => `<circle cx="${34 + i * 18}" cy="40" r="6" class="${i < 3 ? "a-gold" : "a-dashc"}"/>`).join("")}${[0, 1, 2, 3].map((i) => `<circle cx="${34 + i * 18}" cy="56" r="6" class="a-dashc"/>`).join("")}<circle cx="88" cy="40" r="9" class="a-stamp"/></svg>`; }
};
