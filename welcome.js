// الصفحة الرئيسية للزوار (قبل الدخول)
// نفس تصميم الصفحة اللي اختارها ياسر: أخضر وأصفر وأسود، وتذاكر بحواف منقّطة، وتجربة حية فوق
window.renderWelcome = (U, page = "home") => {
  const { I, AR, esc, PRICES, $, $$ } = U;
  const WA = "https://wa.me/966505484034";
  const STORE = "https://apps.apple.com/sa/app/tonsa/id6838883741?l=ar";
  const APPLE = '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M16.4 12.6c0-2.4 2-3.6 2.1-3.7-1.2-1.7-3-1.9-3.6-1.9-1.5-.2-3 .9-3.8.9-.8 0-2-.9-3.3-.9-1.7 0-3.3 1-4.2 2.5-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8s2 .8 3.3.8c1.4 0 2.3-1.2 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9 0 0-2.8-1.1-2.8-4.3zM13.9 5.4c.7-.8 1.2-2 1-3.2-1 .1-2.2.7-2.9 1.5-.6.7-1.2 1.9-1.1 3.1 1.1.1 2.3-.6 3-1.4z"/></svg>';
  const BADGE = `<a class="tw-store" href="${STORE}" target="_blank" rel="noopener">${APPLE}<span><small>حمّله من</small><b dir="ltr">App Store</b></span></a>`;
  const WAICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.7 14.9L2 22l5.3-1.3A10 10 0 1 0 12 2zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3.1.8.8-3-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>';
  const led = (n = 5) => Array.from({ length: n }, () => '<i class="led"></i>').join("");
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
    ["أقدر آخذ بطاقة الولاء بدون البيجر؟", "إيه. الولاء اشتراك لحاله، أو تاخذ الاثنين في الباقة الكاملة وتختم للعميل وقت ما يستلم طلبه."],
    ["أقدر أغيّر شكل البطاقة بعد ما أبدأ؟", "إيه، الشكل والعدد والجائزة والألوان في أي وقت، وأختام عملائك تبقى محفوظة."],
    ["وش أحتاج عشان أبدأ؟", "جوال أو آيباد أو كمبيوتر للكاشير، وورقة الباركود قدام العميل."],
    ["أقدر ألغي؟", "إيه، الاشتراك الشهري تلغيه أي وقت وما يتجدد لحاله."],
  ];
  const P = PRICES.cafe, LP = PRICES.loyalty;
  // الباقات: البيجر والولاء مع بعض، أو الولاء بس. وكل وحدة فيها أساسية واحترافية
  const PLANS = {
    both: [
      { t: "الأساسية", d: "البيجر وبطاقة الولاء مع بعض.", p: P.basic + LP.loyalty, f: ["«طلبك جاهز» على جوال العميل", "نداء أخير بضغطة", "بطاقة أختام بألوانك وشعارك", "ختم وقت ما يستلم طلبه", "تقرير اليوم وتقييم العميل"], no: ["تصميم شاشة العميل والنغمات", "تقارير ١٤ يوم والدخل"] },
      { t: "الاحترافية", d: "كل شي، وأدوات تكبّر شغلك.", p: P.pro + LP.loyalty_pro, best: true, f: ["كل اللي في الأساسية", "شعارك وألوانك على تذكرة العميل و١٣ نغمة", "بطاقة بنقشات وصور ومستويات", "«قرّبت» و«مكافأتك جاهزة» ومين بدأ يغيب", "تقارير الزحمة والدخل وتنبيه العميل الزعلان", "إعلانات على التذكرة وأكثر من فرع"] },
    ],
    loyalty: [
      { t: "الأساسية", d: "بطاقة الولاء بروحها، بدون البيجر.", p: LP.loyalty, f: ["بطاقة أختام بألوانك وشعارك", "تختار الشكل والعدد والجائزة", "ختم بضغطة من الجوال أو الكمبيوتر", "إحصائيات البطاقات"], no: ["النقشات والصور والمستويات", "تنبيه «قرّبت» ومين بدأ يغيب"] },
      { t: "الاحترافية", d: "بطاقة على كيفك، وأدوات ترجّع العميل.", p: LP.loyalty_pro, best: true, f: ["كل اللي في الأساسية", "نقشات وخطوط وصور وحركات", "مستويات وأوسمة للعملاء", "«قرّبت» و«مكافأتك جاهزة»", "قائمة العملاء اللي غابوا", "تصميم مجدول للمواسم مثل رمضان"] },
    ],
  };
  let pk = "both";

  const CATS2 = window.TONSA_FEATURES || [];
  const LOYF = (CATS2.find((c) => c.id === "loyalty") || { groups: [] }).groups.flatMap((g) => g.items);
  const LFAQ = [
    ["العميل لازم يحمّل تطبيق؟", "لا. يمسح باركود محلك وتنحفظ البطاقة في جواله على طول."],
    ["كيف أختم للعميل؟", "من تطبيق Tonsa أو من لوحة المحل في الكمبيوتر، تكتب رقم بطاقته أو تمسح الباركود حقها."],
    ["أقدر أغيّر الشكل بعد ما أبدأ؟", "إيه، الشكل والعدد والجائزة والألوان في أي وقت، وأختام عملائك تبقى محفوظة."],
    ["أحتاج البيجر عشان أستخدم الولاء؟", "لا، بطاقة الولاء اشتراك لحاله. ولو تبي الاثنين، فيه الباقة الكاملة."],
    ["أقدر ألغي؟", "إيه، الاشتراك الشهري تلغيه أي وقت وما يتجدد لحاله."],
  ];
  if (page === "loyalty") pk = "loyalty"; else { try { sessionStorage.removeItem("tonsa.kind"); } catch {} }
  const NAV = `<div class="nav-w"><nav class="tw-nav" aria-label="الأقسام">
  <a class="tw-brand" href="#" data-top><span class="tw-logo" aria-hidden="true"><i></i></span><span dir="ltr">Tonsa</span></a>
  <div class="tw-links" id="twLinks"><a href="#" ${page === "loyalty" ? "" : 'data-go="products"'}>البيجر والولاء</a><a href="#loyalty"${page === "loyalty" ? ' aria-current="page"' : ""}>بطاقة الولاء</a>${page === "loyalty" ? "" : '<a href="#" data-go="why">ليش Tonsa؟</a>'}<a href="#" data-go="prices">الأسعار</a><a href="#" data-go="faq">الأسئلة</a><a href="#login" class="tw-mob">دخول</a></div>
  <button type="button" class="tw-menu" id="twMenu" aria-expanded="false" aria-controls="twLinks" aria-label="القائمة"><span></span><span></span><span></span></button>
  <a class="tw-btn tw-soft" href="#login">دخول</a><a class="tw-btn tw-primary" href="#signup">ابدأ مجانًا</a>
</nav></div>
`;
  const HOME = `<section class="tw-wrap tw-hero">
  <div class="tw-hero-copy">
    <p class="tw-pill"><span class="tw-dot"></span>للكوفيهات والمطاعم، بدون أجهزة</p>
    <h1 class="disp">العميل يجلس،<br>وجواله <span class="tw-accent">يناديه.</span></h1>
    <p class="tw-lead">Tonsa يحوّل جوال عميلك لبيجر وبطاقة ولاء. تضغط «جاهز» ويوصله التنبيه، ولما يستلم ينطبع له ختم. بدون تطبيق يحمّله، وبدون أجهزة تشتريها.</p>
    <div class="tw-row"><a class="tw-btn tw-primary tw-lg" href="#signup">ابدأ ١٤ يوم مجانًا</a><a class="tw-btn tw-line tw-lg" href="#" data-go="products">شوف كيف يشتغل</a></div>
    ${BADGE}
    <ul class="tw-ticks"><li>جاهز خلال دقيقة</li><li>بدون بطاقة بنكية</li><li>تلغي أي وقت</li></ul>
  </div>
  <div class="tw-stage" aria-label="تجربة حيّة: الكاشير يضغط جاهز وجوال العميل يرن"><div class="tw-rim">
    <div class="tw-stage-top"><span>جرّبها بنفسك</span><span class="leds chase" aria-hidden="true">${led()}</span></div>
    <div class="tw-demo">
      <div class="tw-till"><div class="tw-till-h"><b>الطلبات</b><span class="tw-chip" id="dState">نحضّر</span></div>
        <div class="tw-order"><div class="tw-order-n"><span>طلب</span><b>٢٧</b></div><div class="leds" id="dLeds">${led()}</div>
        <button type="button" class="tw-btn tw-primary" id="dBtn">جاهز</button></div>
        <p class="tw-hint" id="dHint" aria-live="polite">اضغط «جاهز» وشوف جوال العميل</p></div>
      <div class="tw-phone" role="img" aria-label="جوال العميل"><div class="tw-scr">
        <span class="tw-date">الأحد ٢٩ نوفمبر</span><span class="tw-time">٩:٤١</span>
        <div class="tw-note" id="dNote"><span class="tw-ic" id="dIc">${I("bell", "i")}</span><div><b id="dT">طلبك جاهز</b><p id="dP">طلب ٢٧ جاهز في كوفي الهيل، تفضّل استلمه.</p></div></div>
        <div class="tw-mini" id="dCard"></div>
      </div></div>
    </div>
  </div></div>
</section>

<section id="products" class="tw-wrap tw-products">
  <div class="tw-ptabs" aria-hidden="true">
    <div class="tw-ptab t-pager"><span class="tw-prim"><span class="tw-tt"><span dir="ltr">T-01</span><span>ينادي عميلك</span></span><b class="disp">البيجر</b></span></div>
    <span class="tw-plus">+</span>
    <div class="tw-ptab t-loy"><span class="tw-prim"><span class="tw-tt"><span dir="ltr">T-02</span><span>يرجّع عميلك</span></span><b class="disp">بطاقة الولاء</b></span></div>
  </div>
  <div class="tw-panel p-pager"><div class="tw-split">
    <div class="tw-txt"><h2 class="disp">ينادي عميلك،<br>ويرجّعه لك.</h2>
      <p class="tw-lead">العميل يمسح باركود المحل. تضغط «جاهز» ويوصله التنبيه بصوت، ولما يستلم تختم له في بطاقته. كل هذا في جواله، بدون تطبيق.</p>
      <div class="tw-cells">
        <div class="tw-cell"><b>«طلبك جاهز»</b><p>على شاشة القفل، آيفون وأندرويد.</p></div>
        <div class="tw-cell"><b>نداء أخير</b><p>لو تأخر، تذكير ثاني بضغطة.</p></div>
        <div class="tw-cell"><b>ختم مع كل طلب</b><p>بطاقة بألوانك وشعارك وشكل ختمك.</p></div>
        <div class="tw-cell"><b>«قرّبت» و«جاهزة»</b><p>تذكير لما يبقى له ختم، و«مكافأتك جاهزة» لما يكمّل.</p></div>
        <div class="tw-cell"><b>تعرف وقت الزحمة</b><p>متوسط الانتظار وعدد طلبات اليوم.</p></div>
        <div class="tw-cell"><b>مين بدأ يغيب</b><p>تعرفه وتكلمه قبل لا يروح لغيرك.</p></div>
      </div>
      <a class="tw-solo" href="#loyalty"><b>تبي بطاقة الولاء بس؟</b><span>موجودة لحالها بدون البيجر، بالأساسية أو الاحترافية.</span></a></div>
    <div class="tw-art tw-art2">
      <div class="tw-try tw-notes"><h3>إشعارات تطلع لعميلك</h3>
      ${[["bell", "طلبك جاهز", "طلب ٢٧ جاهز في كوفي الهيل، تفضّل استلمه."], ["bell", "نداء أخير", "طلبك ينتظرك عند الكاونتر."], ["stamp", "انطبع لك ختم", "باقي ختمين على مشروبك المجاني."]].map(([ic, t, p]) => `<div class="tw-note show tw-note-l"><span class="tw-ic">${ic === "stamp" ? st("cup") : I("bell", "i")}</span><div><b>${t}</b><p>${p}</p></div></div>`).join("")}</div>
      <div class="tw-try"><h3>جرّب صمّم بطاقتك</h3><div id="lcPrev"></div>
      <p class="tw-lbl">شكل الختم</p><div class="tw-shapes">${STAMPS.map(([k, t]) => `<button type="button" data-st="${k}" aria-pressed="${k === L.icon}" aria-label="${t}">${st(k)}</button>`).join("")}</div>
      <p class="tw-lbl">عدد الأختام</p><div class="tw-step"><button type="button" id="gm" aria-label="أقل">−</button><b id="gv" class="disp">${AR(L.goal)}</b><button type="button" id="gp" aria-label="أكثر">+</button></div>
      <p class="tw-lbl">الجائزة</p><div class="tw-seg">${["مشروبك علينا", "حلا مجاني", "خصم ٥٠٪"].map((r) => `<button type="button" data-rw="${r}" aria-pressed="${r === L.reward}">${r}</button>`).join("")}</div>
      <a class="tw-btn tw-ink" href="#signup">صمّم بطاقة محلك</a></div>
    </div>
  </div></div>
</section>

<section class="tw-wrap tw-block" id="why">
  <h2 class="disp">ليش Tonsa؟</h2>
  <p class="tw-mut">مقارنة مع أجهزة البيجر العادية اللي تعطيها للعميل.</p>
  <div class="tw-cmp" role="table" aria-label="مقارنة Tonsa مع أجهزة البيجر">
    <div class="tw-cmp-r tw-cmp-h" role="row"><span role="columnheader"></span><span role="columnheader">أجهزة البيجر</span><span role="columnheader" class="us">Tonsa</span></div>
    ${[["تبدأ فيه", "تشتري أجهزة وشاحن", "بدون أجهزة، جوال العميل يكفي"], ["يضيع أو يخرب", "يصير، وتشتري بداله", "ما فيه جهاز يضيع"], ["الشحن", "لازم تشحنها كل يوم", "ما تحتاج"], ["النظافة", "يتنقل بين أيادي العملاء", "كل واحد بجواله"], ["العميل يطلع برا المحل", "الإشارة تنقطع", "يوصله التنبيه وين ما كان"], ["بطاقة ولاء", false, true], ["تقييم العميل وتقارير", false, true], ["اسم محلك وألوانك", false, true]]
      .map(([t, a, b]) => `<div class="tw-cmp-r" role="row"><b role="rowheader">${t}</b><span role="cell">${a === false ? `${I("x", "i")} ما فيه` : a}</span><span role="cell" class="us">${b === true ? `${I("check", "i")} موجود` : b}</span></div>`).join("")}
  </div>
</section>

<section class="tw-how" id="how"><div class="tw-wrap">
  <h2 class="disp">ثلاث خطوات،<br>ومحلك يشتغل.</h2>
  <ol class="tw-steps">
    <li><div class="tw-num" style="--c:#E5303C">١</div><h3>سجّل برقم جوالك</h3><p>تختار البيجر أو الولاء أو الاثنين، وتسمّي محلك. ياخذ دقيقة.</p></li>
    <li><div class="tw-num" style="--c:#F5B82E">٢</div><h3>صمّم بطاقتك واطبع الباركود</h3><p>الشكل والعدد والجائزة، والباركود جاهز للطباعة قدام العميل.</p></li>
    <li><div class="tw-num" style="--c:#FF6B45">٣</div><h3>اضغط «جاهز» واختم</h3><p>جواله يرن وهو جالس، ولما يستلم ينطبع له ختم.</p></li>
  </ol>
</div></section>

<section id="prices" class="tw-wrap tw-block">
  <div class="tw-ph"><div><h2 class="disp">اختر اللي يناسبك</h2>
  <p class="tw-mut">لكل فرع بالشهر، والسنة بسعر ١٠ شهور. كل الباقات فيها ١٤ يوم مجانًا.</p></div>
  <div class="tw-seg tw-pk" role="group" aria-label="الاشتراك"><button type="button" data-pkb="both" aria-pressed="true">البيجر والولاء</button><button type="button" data-pkb="loyalty" aria-pressed="false">الولاء بس</button></div></div>
  <div class="tw-plans" id="plans"></div>
  <p class="tw-small">تدفع بتحويل بنكي أو على الواتساب، ومدى وApple Pay قريب.</p>
</section>

<section id="faq" class="tw-wrap tw-block tw-faq">
  <h2 class="disp">أسئلة تتكرر</h2>
  <div>${FAQ.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</div>
</section>
`;
  const LOY = `<section class="tw-wrap tw-hero">
  <div class="tw-hero-copy">
    <p class="tw-pill"><span class="tw-dot"></span>بطاقة الولاء، اشتراك لحاله بدون البيجر</p>
    <h1 class="disp">ختم مع كل طلب،<br>والعميل <span class="tw-accent">يرجع.</span></h1>
    <p class="tw-lead">بطاقة أختام بشكل محلك وألوانك، يحفظها العميل في جواله بدون تطبيق. تختم له بضغطة، ولما يكمّل يستلم مكافأته ويرجع يجمع من جديد.</p>
    <div class="tw-row"><a class="tw-btn tw-primary tw-lg" href="#signup" data-kind="loyalty">ابدأ ١٤ يوم مجانًا</a><a class="tw-btn tw-line tw-lg" href="#" data-go="prices">شوف الأسعار</a></div>
    ${BADGE}
    <ul class="tw-ticks"><li>بدون تطبيق للعميل</li><li>بدون بطاقة بنكية</li><li>تلغي أي وقت</li></ul>
  </div>
  <div class="tw-stage tw-stage-y"><div class="tw-rim">
    <div class="tw-stage-top"><span>جرّب صمّم بطاقتك</span><span class="leds chase" aria-hidden="true">${led()}</span></div>
    <div class="tw-try tw-try-in"><div id="lcPrev"></div>
      <p class="tw-lbl">شكل الختم</p><div class="tw-shapes">${STAMPS.map(([k, t]) => `<button type="button" data-st="${k}" aria-pressed="${k === L.icon}" aria-label="${t}">${st(k)}</button>`).join("")}</div>
      <div class="tw-row" style="align-items:flex-end;gap:16px"><div><p class="tw-lbl">عدد الأختام</p><div class="tw-step"><button type="button" id="gm" aria-label="أقل">−</button><b id="gv" class="disp">${AR(L.goal)}</b><button type="button" id="gp" aria-label="أكثر">+</button></div></div>
      <div style="flex:1;min-width:200px"><p class="tw-lbl">الجائزة</p><div class="tw-seg">${["مشروبك علينا", "حلا مجاني", "خصم ٥٠٪"].map((r) => `<button type="button" data-rw="${r}" aria-pressed="${r === L.reward}">${r}</button>`).join("")}</div></div></div>
    </div>
  </div></div>
</section>

<section class="tw-wrap tw-block" id="how">
  <h2 class="disp">ثلاث خطوات،<br>وعميلك يرجع.</h2>
  <ol class="tw-lsteps">${[["loy1", "يحفظ بطاقته في جواله", "يمسح باركود محلك، وتنحفظ عنده بدون تطبيق."], ["loy2", "ختم مع كل طلب", "تختم له من الجوال أو الكمبيوتر برقم بطاقته."], ["loy3", "يكمّل ويستلم مكافأته", "ويرجع يجمع من جديد."]].map(([k, t, d], i) => `<li><div class="tw-lart">${Art.scene(k)}</div><span class="tw-num" style="--c:${["#E5303C", "#F5B82E", "#FF6B45"][i]}">${AR(i + 1)}</span><h3>${t}</h3><p>${d}</p></li>`).join("")}</ol>
</section>

<section class="tw-wrap tw-block"><div class="tw-panel p-loy"><div class="tw-split">
  <div class="tw-txt"><h2 class="disp">يذكّر عميلك<br>بنفسه.</h2>
    <p class="tw-lead">ما تحتاج ترسل رسائل. البطاقة تنبّه العميل لما يقرّب، ولما تجهز مكافأته. وأنت تعرف مين بدأ يغيب عشان تكلمه.</p></div>
  <div class="tw-art"><div class="tw-try"><h3>إشعارات تطلع لعميلك</h3>
    ${[["انطبع لك ختم", "باقي ٣ أختام على مشروبك المجاني."], ["قرّبت!", "باقي ختم واحد وتاخذ مشروبك علينا."], ["مكافأتك جاهزة 🎉", "مرّنا اليوم واستلم مشروبك المجاني."]].map(([t, p]) => `<div class="tw-note show tw-note-l"><span class="tw-ic">${st("cup")}</span><div><b>${t}</b><p>${p}</p></div></div>`).join("")}
  </div></div>
</div></div></section>

<section class="tw-wrap tw-block" id="lfeat">
  <h2 class="disp">كل اللي في البطاقة</h2>
  <p class="tw-mut">المميزات اللي عليها «الاحترافية» تكون في الباقة الاحترافية بس.</p>
  <div class="tw-lfeat">${LOYF.map((f) => `<div class="tw-cell2"><b>${esc(f.t)}</b>${f.d ? `<p>${esc(f.d)}</p>` : ""}${f.soon ? '<span class="tw-tag">قريبًا</span>' : f.pro ? '<span class="tw-tag pro">الاحترافية</span>' : ""}</div>`).join("")}</div>
</section>

<section id="prices" class="tw-wrap tw-block">
  <div class="tw-ph"><div><h2 class="disp">أسعار بطاقة الولاء</h2>
  <p class="tw-mut">لكل فرع بالشهر، والسنة بسعر ١٠ شهور. فيها ١٤ يوم مجانًا.</p></div></div>
  <div class="tw-plans" id="plans"></div>
  <a class="tw-solo tw-solo-d" href="#"><b>تبي البيجر معها؟</b><span>خذ الباقة الكاملة: «طلبك جاهز» على جوال العميل، وتختم له وقت ما يستلم.</span></a>
</section>

<section id="faq" class="tw-wrap tw-block tw-faq">
  <h2 class="disp">أسئلة عن الولاء</h2>
  <div>${LFAQ.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</div>
</section>
`;
  const TAIL = `<section class="tw-wrap tw-block"><div class="tw-cta">
  <div style="flex:1 1 400px"><h2 class="disp">جرّبه في<br>محلك اليوم.</h2>
    <p class="tw-cta-p">١٤ يوم بكل المميزات، وما نطلب بطاقة بنكية.</p>
    <div class="tw-row"><a class="tw-btn tw-primary tw-lg" href="#signup"${page === "loyalty" ? ' data-kind="loyalty"' : ""}>ابدأ الحين</a><a class="tw-btn tw-line-d tw-lg" href="${WA}" target="_blank" rel="noopener">كلّمنا واتساب</a></div>
    <div style="margin-top:14px">${BADGE}</div>
    <p class="tw-small" style="color:#B9B9C0">واتساب: <span dir="ltr">+966 50 548 4034</span>. عندك أكثر من فرع؟ <a href="${WA}?text=${encodeURIComponent("أبي عرض لأكثر من فرع")}" target="_blank" rel="noopener">نرتب لك عرض</a></p></div>
  <div class="tw-seal" aria-hidden="true"><div class="o"></div><div class="i"></div><div><b class="disp" dir="ltr">Tonsa</b><span>جواله يناديه</span></div></div>
</div></section>

<section class="tw-wrap tw-share"><div class="tw-share-in">
  <div><b>تعرف صاحب محل يحتاجه؟</b><p>أرسل له الفكرة برسالة جاهزة على الواتساب.</p></div>
  <a class="tw-btn tw-line tw-lg" href="https://wa.me/?text=${encodeURIComponent("شف هالفكرة: بيجر على جوال العميل، وبطاقة ولاء بدون تطبيق. يمكن تفيد محلك 👇\nhttps://tonsa-app.github.io/")}" target="_blank" rel="noopener">${I("share", "i")} شارك مع صاحب محل</a>
</div></section>

<footer class="tw-foot"><div class="tw-wrap">
  <span><b class="disp" dir="ltr">Tonsa</b> بيجر وبطاقة ولاء للكوفيهات والمطاعم. صنع بواسطة <a href="https://digitalinsights.sa" target="_blank" rel="noopener">رؤى الرقمية</a></span>
  <nav aria-label="روابط"><a href="#">البيجر والولاء</a><a href="#loyalty">بطاقة الولاء</a><a href="#" data-go="prices">الأسعار</a><a href="#" data-go="faq">الأسئلة</a><a href="${STORE}" target="_blank" rel="noopener">App Store</a><a href="support.html">الدعم</a><a href="privacy.html">الخصوصية</a></nav>
</div></footer>
<a class="tw-wa" href="${WA}?text=${encodeURIComponent("السلام عليكم، عندي سؤال عن Tonsa")}" target="_blank" rel="noopener" aria-label="كلّمنا واتساب">${WAICON}<span>كلّمنا</span></a>`;
  $("#root").innerHTML = `<div class="tw">${NAV}${page === "loyalty" ? LOY : HOME}${TAIL}</div>`;
  window.scrollTo(0, 0);

  // ===== التنقل والباقات =====
  const drawPlans = () => {
    $$("[data-pkb]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.pkb === pk));
    $("#plans").innerHTML = PLANS[pk].map((p) => `<div class="tw-plan${p.best ? " best" : ""}">${p.best ? '<span class="tw-badge">ننصح فيها</span>' : ""}<h3>${p.t}</h3><p class="tw-pd">${p.d}</p>
      <div class="tw-price"><b class="disp">${AR(p.p)}</b><span>ريال بالشهر</span></div>
      <ul>${p.f.map((t) => `<li>${I("check", "i")}${t}</li>`).join("")}${(p.no || []).map((t) => `<li class="no">${I("x", "i")}${t}</li>`).join("")}</ul>
      <a class="tw-btn ${p.best ? "tw-primary" : "tw-line"}" href="#signup">ابدأ مجانًا</a></div>`).join("");
  };
  $$("[data-pkb]").forEach((b) => (b.onclick = () => { pk = b.dataset.pkb; drawPlans(); }));
  $$("[data-go]").forEach((a) => (a.onclick = (e) => { e.preventDefault(); if (a.dataset.pk) { pk = a.dataset.pk; drawPlans(); } $("#" + a.dataset.go).scrollIntoView({ behavior: "smooth" }); }));
  // قائمة الجوال
  const nav = $(".tw-nav"), mb = $("#twMenu");
  const closeMenu = () => { const n = $(".tw-nav"), b = $("#twMenu"); if (!n || !b) return; n.classList.remove("open"); b.setAttribute("aria-expanded", "false"); };
  mb.onclick = () => { const o = !nav.classList.contains("open"); nav.classList.toggle("open", o); mb.setAttribute("aria-expanded", o); };
  $$("#twLinks a").forEach((a) => a.addEventListener("click", closeMenu));
  if (!window.__twEsc) { window.__twEsc = true; document.addEventListener("keydown", (e) => { if (e.key === "Escape") { const n = document.querySelector(".tw-nav"); n?.classList.remove("open"); document.querySelector("#twMenu")?.setAttribute("aria-expanded", "false"); } }); }
  $("[data-top]").onclick = (e) => { e.preventDefault(); scrollTo({ top: 0, behavior: "smooth" }); };
  drawPlans();

  // ===== بطاقة الولاء (معاينة) =====
  const card = (mini) => { const n = L.goal; let h = ""; for (let i = 0; i < n; i++) h += i === n - 1 ? `<span class="s last">${st("gift")}</span>` : `<span class="s${i < L.stamps ? " on" : ""}">${st(L.icon)}</span>`;
    return `<div class="tw-card${mini ? " mini" : ""}"><div class="tw-card-h"><span class="tw-card-l">م</span><div><b>${mini ? "كوفي الهيل" : "بطاقة محلك"}</b><small>ختم مع كل طلب</small></div><span class="tw-card-c" dir="ltr">${L.stamps}/${n}</span></div>
      <div class="tw-grid" style="--n:${Math.min(4, Math.ceil(n / 2))}">${h}</div><p class="tw-card-f">باقي ${AR(n - 1 - L.stamps)} أختام على <b>${esc(L.reward)}</b></p></div>`; };
  const drawCard = () => { $("#lcPrev").innerHTML = card(false); $("#gv").textContent = AR(L.goal); };
  $$("[data-st]").forEach((b) => (b.onclick = () => { L.icon = b.dataset.st; $$("[data-st]").forEach((x) => x.setAttribute("aria-pressed", x === b)); drawCard(); }));
  $$("[data-rw]").forEach((b) => (b.onclick = () => { L.reward = b.dataset.rw; $$("[data-rw]").forEach((x) => x.setAttribute("aria-pressed", x === b)); drawCard(); }));
  $("#gm").onclick = () => { L.goal = Math.max(4, L.goal - 1); L.stamps = Math.min(L.stamps, L.goal - 2); drawCard(); };
  $("#gp").onclick = () => { L.goal = Math.min(12, L.goal + 1); drawCard(); };
  drawCard();

  // ===== التجربة: جاهز ← الجوال يرن ← استلم واختم ← ينطبع ختم (الصفحة الرئيسية بس) =====
  if ($("#dBtn")) {
  let step = 0, auto;
  const ring = () => { try { const c = new (window.AudioContext || window.webkitAudioContext)(), t = c.currentTime; [988, 1319].forEach((f, i) => { const o = c.createOscillator(), g = c.createGain(); o.frequency.value = f; g.gain.setValueAtTime(.0001, t + i * .15); g.gain.exponentialRampToValueAtTime(.2, t + i * .15 + .02); g.gain.exponentialRampToValueAtTime(.0001, t + i * .15 + .45); o.connect(g).connect(c.destination); o.start(t + i * .15); o.stop(t + i * .15 + .5); }); } catch {} };
  const setStep = (s, sound) => {
    if (!$("#dBtn")) return;
    step = s;
    const note = $("#dNote"), btn = $("#dBtn");
    $("#dLeds").classList.toggle("on", s >= 1); $(".tw-phone").classList.toggle("buzz", s === 1);
    note.classList.toggle("show", s >= 1);
    $("#dCard").innerHTML = s === 2 ? card(true) : ""; $("#dCard").classList.toggle("show", s === 2);
    if (s === 2) { $("#dT").textContent = "انطبع لك ختم"; $("#dP").textContent = `باقي ${AR(L.goal - 2 - L.stamps)} أختام على ${L.reward}.`; $("#dIc").innerHTML = st("cup"); }
    else { $("#dT").textContent = "طلبك جاهز"; $("#dP").textContent = "طلب ٢٧ جاهز في كوفي الهيل، تفضّل استلمه."; $("#dIc").innerHTML = I("bell", "i"); }
    $("#dState").textContent = ["نحضّر", "جاهز", "استلم"][s];
    btn.textContent = ["جاهز", "استلم واختم", "من جديد"][s];
    $("#dHint").textContent = ["اضغط «جاهز» وشوف جوال العميل", "وصله التنبيه وهو جالس. لما يستلم، اختم له.", "انطبع له ختم في بطاقته."][s];
    if (s === 1 && sound) ring();
  };
  $("#dBtn").onclick = () => { clearTimeout(auto); if (step === 2) L.stamps = 3; else if (step === 1) L.stamps = Math.min(L.goal - 2, L.stamps + 1); setStep((step + 1) % 3, true); };
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) auto = setTimeout(() => setStep(1, false), 1800);
  }
  // «ابدأ مجانًا» من صفحة الولاء: نختار «بطاقة ولاء بس» في التسجيل
  $$("[data-kind]").forEach((x) => x.addEventListener("click", () => { try { sessionStorage.setItem("tonsa.kind", x.dataset.kind); } catch {} }));
};
