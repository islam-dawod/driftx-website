/* DRIFTX MDQ — Marketing Diagnostic Questionnaire (ice-cream).
   Trilingual data + scoring engine. One source of truth for questionnaire,
   scoring and the agency report. (Static build for Cloudflare.) */
(function () {
  "use strict";
  var T = function (he, en, ar) { return { he: he, en: en, ar: ar }; };

  var UI = {
    title: T("אבחון שיווקי", "Marketing Diagnostic", "تشخيص تسويقي"),
    brand: T("DRIFTX · שאלון אבחון", "DRIFTX · Diagnostic", "DRIFTX · استبيان تشخيص"),
    introH: T("בוא נבדוק את הפוטנציאל השיווקי של העסק", "Let's assess your business's marketing potential", "لنقيّم الإمكان التسويقي لعملك"),
    introP: T("שאלון קצר של 35 שאלות. בסוף נבנה לכם המלצה: למי לכוון את הפרסום ומה כדאי לשפר לפני שעולים לאוויר.",
      "A short 35-question survey. We'll build a recommendation: who to target and what to improve before going live.",
      "استبيان قصير من 35 سؤالاً. سنبني توصية: لمن توجّه الإعلان وما الذي يجب تحسينه قبل الإطلاق."),
    time: T("כ-8 דקות", "~8 minutes", "~8 دقائق"),
    start: T("מתחילים", "Start", "لنبدأ"),
    back: T("חזרה", "Back", "رجوع"),
    next: T("המשך", "Continue", "متابعة"),
    submit: T("שליחה", "Submit", "إرسال"),
    partOf: T("חלק {n} מתוך 7", "Part {n} of 7", "القسم {n} من 7"),
    required: T("יש לבחור תשובה", "Please choose an answer", "يرجى اختيار إجابة"),
    max2: T("אפשר לבחור עד שתי תשובות", "Choose up to two", "اختر إجابتين كحدّ أقصى"),
    sending: T("שולח…", "Sending…", "جارٍ الإرسال…"),
    optional: T("רשות", "optional", "اختياري"),
    thankH: T("תודה רבה!", "Thank you!", "شكراً جزيلاً!"),
    thankP: T("התשובות התקבלו. נחזור אליכם עם המלצה שיווקית מותאמת.",
      "Your answers were received. We'll get back to you with a tailored marketing recommendation.",
      "تم استلام إجاباتك. سنعاود التواصل معك بتوصية تسويقية مخصّصة."),
    privacy: T("התשובות נשלחות ל-DRIFTX בלבד.", "Your answers are sent to DRIFTX only.", "تُرسل إجاباتك إلى DRIFTX فقط."),
    // business details (screen 2)
    bizH: T("פרטי העסק", "Business details", "تفاصيل العمل"),
    bizSub: T("כדי שנדע עם מי אנחנו מדברים.", "So we know who we're talking to.", "لنعرف من نخاطب."),
    fBiz: T("שם העסק", "Business name", "اسم العمل"),
    fName: T("שם וממלא/ת השאלון ותפקיד", "Your name & role", "اسمك ودورك"),
    fPhone: T("טלפון", "Phone", "الهاتف"),
    fEmail: T("אימייל", "Email", "البريد الإلكتروني"),
    openPlaceholderMax: T("עד 400 תווים", "Up to 400 characters", "حتى 400 حرف"),
    // report
    rTitle: T("דוח אבחון שיווקי", "Marketing Diagnostic Report", "تقرير التشخيص التسويقي"),
    rPotential: T("ציון פוטנציאל", "Potential score", "درجة الإمكان"),
    rAudience: T("למי לכוון את הפרסום", "Who to target", "لمن توجّه الإعلان"),
    rPrimary: T("קהל ראשי", "Primary audience", "الجمهور الرئيسي"),
    rSecondary: T("קהל משני", "Secondary audience", "الجمهور الثانوي"),
    rSecRec: T("הפער קטן — שווה לבחון קמפיין משני גם לקהל הזה.", "Small gap — worth testing a secondary campaign for this audience too.", "الفارق صغير — يستحق اختبار حملة ثانوية لهذا الجمهور أيضاً."),
    rPlatforms: T("המלצת פלטפורמות", "Platform recommendation", "توصية المنصّات"),
    rReadiness: T("מוכנות לפרסום", "Advertising readiness", "الجاهزية للإعلان"),
    rImprove: T("מה כדאי לשפר", "What to improve", "ما الذي يجب تحسينه"),
    rNoImprove: T("לא נמצאו חסמים. אפשר להתקדם.", "No blockers found. You can proceed.", "لا توجد عوائق. يمكن المضي قدماً."),
    rVision: T("החזון לחמש שנים", "5-year vision", "رؤية 5 سنوات"),
    rAllAnswers: T("כל התשובות", "All answers", "كل الإجابات"),
    rFooter: T("הציון וחלוקת התקציב הם המלצת פתיחה אוטומטית לפי התשובות, ולא תחליף לשיחת אפיון עם הלקוח.",
      "The score and budget split are an automatic starting recommendation based on the answers, not a substitute for a scoping call.",
      "الدرجة وتوزيع الميزانية توصية بدء آلية حسب الإجابات، وليست بديلاً عن مكالمة تحديد."),
    pct: T("%", "%", "%"),
    agencyOnly: T("מסך זה מיועד לסוכנות בלבד", "This screen is for the agency only", "هذه الشاشة للوكالة فقط"),
    priorities: { 1: T("חובה לפני עלייה לאוויר", "Must fix before launch", "إلزامي قبل الإطلاق"),
      2: T("חשוב", "Important", "مهم"), 3: T("שיפור", "Improvement", "تحسين") },
    audienceNames: { C: T("צרכנים פרטיים", "Consumers", "المستهلكون"),
      S: T("חנויות ורשתות", "Stores & chains", "المتاجر والسلاسل"),
      B: T("לקוחות עסקיים", "Business clients", "عملاء الأعمال") },
    verdictWord: { high: T("פוטנציאל גבוה", "High potential", "إمكان عالٍ"),
      mid: T("פוטנציאל בינוני", "Medium potential", "إمكان متوسط"),
      low: T("פוטנציאל נמוך", "Low potential", "إمكان منخفض") },
  };

  var PARTS = [
    { title: T("העסק והמודל", "Business & model", "العمل والنموذج"), sub: T("איך הגלידה נמכרת היום ולאן רוצים לגדול.", "How it's sold today and where you want to grow.", "كيف تُباع اليوم وأين تريد النمو.") },
    { title: T("מוצר ובידול", "Product & differentiation", "المنتج والتمايز"), sub: T("מה אתם מוכרים ולמה שיבחרו בכם.", "What you sell and why they'd choose you.", "ماذا تبيع ولماذا يختارونك.") },
    { title: T("לקוחות ומכירות", "Customers & sales", "العملاء والمبيعات"), sub: T("כמה שווה לקוח ומי מטפל בפניות.", "What a customer is worth and who handles inquiries.", "كم يساوي العميل ومن يعالج الطلبات.") },
    { title: T("נכסים דיגיטליים", "Digital assets", "الأصول الرقمية"), sub: T("מה כבר קיים ועל מה אפשר לבנות.", "What exists and what to build on.", "ما الموجود وعلى ماذا نبني.") },
    { title: T("פרסום ותקציב", "Advertising & budget", "الإعلان والميزانية"), sub: T("ניסיון קודם, תקציב ומה ייחשב הצלחה.", "Past experience, budget and what success means.", "التجربة السابقة والميزانية ومعنى النجاح.") },
    { title: T("החזון לחמש שנים", "5-year vision", "رؤية 5 سنوات"), sub: T("איפה אתם רואים את העסק ב-2031.", "Where you see the business in 2031.", "أين ترى العمل في 2031.") },
  ];

  // helper to build an option (label fields spread onto the option so P(o) works)
  function O(id, label, score) { score = score || {}; score.id = id; score.en = label.en; score.he = label.he; score.ar = label.ar; return score; }

  var Q = [
    // ---------- Part 1 ----------
    { id: "q1", part: 0, type: "multi", text: T("איך הגלידה שלכם נמכרת היום?", "How is your ice cream sold today?", "كيف تُباع جلاتتكم اليوم؟"), opts: [
      O("a", T("גלידריות / סניפים בבעלות החברה", "Own gelaterias / branches", "محلات/فروع خاصة بالشركة"), { c: 3 }),
      O("b", T("מדף ברשתות שיווק וסופרמרקטים", "Shelf in retail chains & supermarkets", "رفوف في السلاسل والسوبرماركت"), { s: 3 }),
      O("c", T("חנויות קטנות, קיוסקים ומינימרקטים", "Small shops, kiosks & minimarkets", "متاجر صغيرة وأكشاك وميني ماركت"), { s: 2 }),
      O("d", T("מסעדות, בתי קפה ומלונות", "Restaurants, cafes & hotels", "مطاعم ومقاهٍ وفنادق"), { b: 3 }),
      O("e", T("אירועים וקייטרינג", "Events & catering", "فعاليات وتموين"), { c: 1, b: 2 }),
      O("f", T("משלוחים ישירות לבית", "Home delivery", "توصيل للمنازل"), { c: 3 }),
    ] },
    { id: "q2", part: 0, type: "single", text: T("מאיזה ערוץ מגיעות רוב ההכנסות?", "Which channel brings most revenue?", "من أي قناة يأتي معظم الإيراد؟"), opts: [
      O("a", T("מכירה ישירה לצרכנים", "Direct to consumers", "بيع مباشر للمستهلكين"), { c: 4 }),
      O("b", T("חנויות ורשתות", "Stores & chains", "المتاجر والسلاسل"), { s: 4 }),
      O("c", T("לקוחות עסקיים", "Business clients", "عملاء الأعمال"), { b: 4 }),
      O("d", T("אין ערוץ אחד דומיננטי", "No single dominant channel", "لا قناة مهيمنة واحدة"), {}),
    ] },
    { id: "q3", part: 0, type: "single", text: T("איפה הכי חשוב לכם לגדול בשנה הקרובה?", "Where is it most important to grow next year?", "أين الأهمّ أن تنمو العام القادم؟"), opts: [
      O("a", T("יותר צרכנים שקונים ישירות", "More consumers buying directly", "مستهلكون أكثر يشترون مباشرة"), { c: 5 }),
      O("b", T("יותר חנויות ורשתות", "More stores & chains", "متاجر وسلاسل أكثر"), { s: 5 }),
      O("c", T("יותר לקוחות עסקיים", "More business clients", "عملاء أعمال أكثر"), { b: 5 }),
      O("d", T("עדיין לא החלטנו", "Not decided yet", "لم نقرّر بعد"), {}),
    ] },
    { id: "q4", part: 0, type: "single", text: T("מה הפריסה הגיאוגרפית שלכם?", "What is your geographic spread?", "ما انتشاركم الجغرافي؟"), opts: [
      O("a", T("עיר או יישוב אחד", "One city/town", "مدينة/بلدة واحدة"), {}),
      O("b", T("אזור אחד", "One region", "منطقة واحدة"), {}),
      O("c", T("פריסה ארצית", "National", "على مستوى الدولة"), {}),
      O("d", T("ארצית וגם חו\"ל", "National + abroad", "محلي وخارجي"), {}),
    ] },
    { id: "q5", part: 0, type: "single", text: T("כמה זמן העסק פעיל?", "How long has the business been active?", "منذ متى يعمل النشاط؟"), opts: [
      O("a", T("פחות משנה", "Less than a year", "أقل من سنة"), {}),
      O("b", T("1–3 שנים", "1–3 years", "1–3 سنوات"), {}),
      O("c", T("3–10 שנים", "3–10 years", "3–10 سنوات"), {}),
      O("d", T("יותר מ-10 שנים", "More than 10 years", "أكثر من 10 سنوات"), {}),
    ] },
    { id: "q6", part: 0, type: "single", text: T("מה המחזור השנתי המשוער?", "Approximate annual turnover?", "ما الدوران السنوي التقريبي؟"), opts: [
      O("a", T("עד 500 אלף ₪", "Up to 500K ₪", "حتى 500 ألف ₪"), {}),
      O("b", T("500 אלף – 2 מיליון ₪", "500K – 2M ₪", "500 ألف – 2 مليون ₪"), {}),
      O("c", T("2–10 מיליון ₪", "2–10M ₪", "2–10 مليون ₪"), {}),
      O("d", T("מעל 10 מיליון ₪", "Over 10M ₪", "أكثر من 10 مليون ₪"), {}),
      O("e", T("מעדיף/ה לא לציין", "Prefer not to say", "أفضّل عدم الذكر"), {}),
    ] },
    // ---------- Part 2 ----------
    { id: "q7", part: 1, type: "multi", rule: "q7", text: T("מה מבדיל אתכם מהמתחרים?", "What differentiates you from competitors?", "ما الذي يميّزكم عن المنافسين؟"), opts: [
      O("a", T("איכות פרימיום / גלידה בעבודת יד", "Premium quality / handmade", "جودة فاخرة / صناعة يدوية"), {}),
      O("b", T("טבעוני, ללא סוכר או קו בריאות", "Vegan, sugar-free or health line", "نباتي، بلا سكر أو خط صحّي"), {}),
      O("c", T("טעמים ייחודיים", "Unique flavors", "نكهات فريدة"), {}),
      O("d", T("מחיר אטרקטיבי", "Attractive price", "سعر جذّاب"), {}),
      O("e", T("מותג ותיק ומוכר", "Established, well-known brand", "علامة عريقة ومعروفة"), {}),
      O("none", T("אין לנו כרגע בידול ברור", "No clear differentiation right now", "لا تمايز واضح حالياً"), {}),
    ] },
    { id: "q8", part: 1, type: "single", text: T("איפה אתם ממוקמים במחיר?", "Where are you positioned on price?", "أين موقعكم في السعر؟"), opts: [
      O("a", T("זולים מהשוק", "Cheaper than market", "أرخص من السوق"), {}),
      O("b", T("מחיר שוק ממוצע", "Average market price", "سعر السوق المتوسط"), {}),
      O("c", T("פרימיום – יקרים מהממוצע", "Premium – above average", "فاخر – أعلى من المتوسط"), {}),
    ] },
    { id: "q9", part: 1, type: "multi", text: T("אילו מוצרים יש לכם?", "Which products do you have?", "ما المنتجات لديكم؟"), opts: [
      O("a", T("כדורים וגביעים במקום", "Scoops & cups on-site", "كرات وأكواب في الموقع"), { c: 1 }),
      O("b", T("מארזים לבית", "Home packs", "عبوات منزلية"), { c: 2, s: 1 }),
      O("c", T("עוגות גלידה וקינוחים", "Ice-cream cakes & desserts", "كيك آيس كريم وحلويات"), { c: 2, b: 1 }),
      O("d", T("שלגונים ומוצרים ארוזים ליחיד", "Single-serve packaged", "منتجات مغلّفة فردية"), { c: 1, s: 2 }),
      O("e", T("אריזות גדולות לעסקים (5 ליטר ומעלה)", "Large business packs (5L+)", "عبوات كبيرة للأعمال (5 لتر+)"), { b: 3 }),
      O("f", T("ייצור במותג פרטי לרשתות", "Private label for chains", "علامة خاصة للسلاسل"), { s: 3 }),
    ] },
    // ---------- Part 3 ----------
    { id: "q10", part: 2, type: "single", text: T("אם ההזמנות יגדלו ב-30% – תעמדו בזה?", "If orders grow 30% — can you handle it?", "إذا زادت الطلبات 30% — هل تتحمّلون؟"), opts: [
      O("a", T("כן, מיידית", "Yes, immediately", "نعم، فوراً"), { dim: ["ops", 3] }),
      O("b", T("כן, עם היערכות של כמה שבועות", "Yes, with a few weeks' prep", "نعم، باستعداد بضعة أسابيع"), { dim: ["ops", 2] }),
      O("c", T("לא, אנחנו קרובים למקסימום", "No, we're near maximum", "لا، نحن قرب الحدّ الأقصى"), { dim: ["ops", 0] }),
    ] },
    { id: "q11", part: 2, type: "single", text: T("איזה חלק מהמכירות מגיע בחודשי החורף?", "What share of sales comes in winter?", "ما نسبة المبيعات في الشتاء؟"), opts: [
      O("a", T("כמעט אפס", "Almost zero", "شبه معدوم"), { dim: ["product", 0] }),
      O("b", T("עד 20%", "Up to 20%", "حتى 20%"), { dim: ["product", 1] }),
      O("c", T("20%–40%", "20%–40%", "20%–40%"), { dim: ["product", 2] }),
      O("d", T("המכירות יציבות כל השנה", "Stable all year", "مستقرة طوال العام"), { dim: ["product", 3] }),
    ] },
    { id: "q12", part: 2, type: "single", text: T("מה סכום הקנייה הממוצע של צרכן פרטי?", "Average purchase of a private consumer?", "متوسط شراء المستهلك الفرد؟"), opts: [
      O("a", T("עד 30 ₪", "Up to 30 ₪", "حتى 30 ₪"), { c: 1 }),
      O("b", T("30–70 ₪", "30–70 ₪", "30–70 ₪"), { c: 2 }),
      O("c", T("70–150 ₪", "70–150 ₪", "70–150 ₪"), { c: 3 }),
      O("d", T("מעל 150 ₪", "Over 150 ₪", "أكثر من 150 ₪"), { c: 3 }),
      O("e", T("לא מוכרים ישירות לצרכנים", "We don't sell directly to consumers", "لا نبيع مباشرة للمستهلكين"), { s: 1, b: 1 }),
    ] },
    { id: "q13", part: 2, type: "single", text: T("מה ההזמנה החודשית הממוצעת של לקוח עסקי או חנות?", "Average monthly order of a business client / store?", "متوسط الطلب الشهري لعميل أعمال أو متجر؟"), opts: [
      O("a", T("אין לנו לקוחות כאלה", "We have no such clients", "لا عملاء من هذا النوع"), {}),
      O("b", T("עד 2,000 ₪", "Up to 2,000 ₪", "حتى 2,000 ₪"), { b: 1, s: 1 }),
      O("c", T("2,000–10,000 ₪", "2,000–10,000 ₪", "2,000–10,000 ₪"), { b: 2, s: 2 }),
      O("d", T("מעל 10,000 ₪", "Over 10,000 ₪", "أكثر من 10,000 ₪"), { b: 3, s: 3 }),
    ] },
    { id: "q14", part: 2, type: "single", text: T("כמה לקוחות עסקיים ונקודות מכירה פעילים יש לכם?", "How many active business clients & sales points?", "كم عميل أعمال ونقطة بيع نشطة لديكم؟"), opts: [
      O("a", T("אין", "None", "لا يوجد"), {}),
      O("b", T("1–10", "1–10", "1–10"), { b: 1, s: 1 }),
      O("c", T("11–50", "11–50", "11–50"), { b: 2, s: 2 }),
      O("d", T("מעל 50", "Over 50", "أكثر من 50"), { b: 2, s: 3 }),
    ] },
    { id: "q15", part: 2, type: "single", text: T("מי מטפל בפניות של עסקים וחנויות?", "Who handles business & store inquiries?", "من يعالج طلبات الأعمال والمتاجر؟"), opts: [
      O("a", T("איש או צוות מכירות ייעודי", "Dedicated salesperson / team", "مندوب/فريق مبيعات مخصّص"), { dim: ["ops", 3], b: 2, s: 2 }),
      O("b", T("הבעלים בעצמו", "The owner", "المالك نفسه"), { dim: ["ops", 2], b: 1, s: 1 }),
      O("c", T("אין מי שמטפל בזה כרגע", "No one currently", "لا أحد حالياً"), { dim: ["ops", 0], c: 1 }),
    ] },
    { id: "q16", part: 2, type: "single", text: T("תוך כמה זמן חוזרים אצלכם לפנייה חדשה?", "How fast do you respond to a new inquiry?", "كم تستغرقون للردّ على طلب جديد؟"), opts: [
      O("a", T("תוך שעה", "Within an hour", "خلال ساعة"), { dim: ["ops", 3] }),
      O("b", T("באותו יום", "Same day", "نفس اليوم"), { dim: ["ops", 2] }),
      O("c", T("תוך כמה ימים", "Within a few days", "خلال بضعة أيام"), { dim: ["ops", 1] }),
      O("d", T("אין תהליך מסודר", "No orderly process", "لا عملية منظّمة"), { dim: ["ops", 0] }),
    ] },
    // ---------- Part 4 ----------
    { id: "q17", part: 3, type: "single", text: T("מה מצב האתר?", "What's your website status?", "ما حالة الموقع؟"), opts: [
      O("a", T("אין אתר", "No website", "لا يوجد موقع"), { dim: ["site", 0] }),
      O("b", T("אתר תדמית בלבד", "Brochure site only", "موقع تعريفي فقط"), { dim: ["site", 1] }),
      O("c", T("אתר עם טופס השארת פרטים", "Site with a lead form", "موقع بنموذج تواصل"), { dim: ["site", 2], b: 1, s: 1 }),
      O("d", T("חנות אונליין או מערכת הזמנות", "Online store / ordering system", "متجر إلكتروني أو نظام طلبات"), { dim: ["site", 3], c: 2 }),
    ] },
    { id: "q18", part: 3, type: "single", text: T("האם מותקן מעקב (פיקסל מטא, Google Analytics, מעקב המרות)?", "Is tracking installed (Meta pixel, GA, conversions)?", "هل التتبّع مثبّت (بكسل ميتا، GA، تحويلات)؟"), opts: [
      O("a", T("כן, הכול מוגדר ועובד", "Yes, all set & working", "نعم، كله مُعدّ ويعمل"), { dim: ["site", 3] }),
      O("b", T("חלקית", "Partial", "جزئي"), { dim: ["site", 2] }),
      O("c", T("לא", "No", "لا"), { dim: ["site", 0] }),
      O("d", T("לא יודע/ת", "Don't know", "لا أعرف"), { dim: ["site", 0] }),
    ] },
    { id: "q19", part: 3, type: "single", text: T("כמה אתם פעילים ברשתות החברתיות?", "How active are you on social media?", "ما مدى نشاطكم على التواصل؟"), opts: [
      O("a", T("לא פעילים", "Not active", "غير نشطين"), { dim: ["content", 0] }),
      O("b", T("מעלים תוכן מדי פעם", "Post occasionally", "ننشر أحياناً"), { dim: ["content", 1] }),
      O("c", T("מעלים תוכן כל שבוע", "Post weekly", "ننشر أسبوعياً"), { dim: ["content", 2] }),
      O("d", T("פעילים מאוד, עם קהילה מעורבת", "Very active, engaged community", "نشطون جداً مع مجتمع متفاعل"), { dim: ["content", 3] }),
    ] },
    { id: "q20", part: 3, type: "single", text: T("יש לכם פרופיל עסק בגוגל (Google Business)?", "Do you have a Google Business profile?", "هل لديكم ملف Google Business؟"), opts: [
      O("a", T("כן, לכל נקודת מכירה, עם הרבה ביקורות", "Yes, per location, many reviews", "نعم، لكل نقطة بيع مع تقييمات كثيرة"), { dim: ["content", 3], c: 2 }),
      O("b", T("יש פרופיל בסיסי", "Basic profile", "ملف أساسي"), { dim: ["content", 2], c: 1 }),
      O("c", T("אין", "None", "لا يوجد"), { dim: ["content", 0] }),
      O("d", T("לא רלוונטי – אין לנו נקודת מכירה לקהל", "Not relevant – no public sales point", "غير ذي صلة – لا نقطة بيع للجمهور"), { dim: ["content", null] }),
    ] },
    { id: "q21", part: 3, type: "single", text: T("יש לכם מאגר לקוחות?", "Do you have a customer database?", "هل لديكم قاعدة عملاء؟"), opts: [
      O("a", T("אין", "None", "لا يوجد"), { dim: ["content", 0] }),
      O("b", T("יש רשימה לא מסודרת (אקסל, וואטסאפ)", "Unorganized list (Excel, WhatsApp)", "قائمة غير منظّمة (إكسل، واتساب)"), { dim: ["content", 1] }),
      O("c", T("יש מערכת CRM או מועדון לקוחות", "CRM or loyalty club", "نظام CRM أو نادي عملاء"), { dim: ["content", 3] }),
    ] },
    { id: "q22", part: 3, type: "single", text: T("אילו חומרים ויזואליים יש לכם?", "What visual materials do you have?", "ما المواد البصرية لديكم؟"), opts: [
      O("a", T("וידאו ותמונות מקצועיים ועדכניים", "Professional, current video & photos", "فيديو وصور احترافية وحديثة"), { dim: ["content", 3] }),
      O("b", T("תמונות מקצועיות בלבד", "Professional photos only", "صور احترافية فقط"), { dim: ["content", 2] }),
      O("c", T("חומרים ישנים או צילומי טלפון", "Old materials or phone shots", "مواد قديمة أو تصوير هاتف"), { dim: ["content", 1] }),
      O("d", T("אין חומרים", "No materials", "لا مواد"), { dim: ["content", 0] }),
    ] },
    // ---------- Part 5 ----------
    { id: "q23", part: 4, type: "single", text: T("פרסמתם בעבר בממומן (מטא או גוגל)?", "Have you advertised before (Meta/Google)?", "هل أعلنتم سابقاً (ميتا/جوجل)؟"), opts: [
      O("a", T("לא", "No", "لا"), {}),
      O("b", T("ניסינו לבד", "We tried ourselves", "جرّبنا بأنفسنا"), {}),
      O("c", T("עבדנו עם סוכנות וזה לא עבד", "Worked with an agency and it didn't work", "عملنا مع وكالة ولم ينجح"), {}),
      O("d", T("יש קמפיינים שרצים עכשיו ועובדים", "Campaigns running now and working", "حملات تعمل الآن وتنجح"), {}),
    ] },
    { id: "q24", part: 4, type: "single", text: T("מה תקציב המדיה החודשי שאתם מתכננים? (לא כולל דמי ניהול)", "Planned monthly media budget? (excl. management fee)", "ما ميزانية الإعلان الشهرية المخطّطة؟ (بلا رسوم إدارة)"), opts: [
      O("a", T("עד 3,000 ₪", "Up to 3,000 ₪", "حتى 3,000 ₪"), { dim: ["budget", 0] }),
      O("b", T("3,000–8,000 ₪", "3,000–8,000 ₪", "3,000–8,000 ₪"), { dim: ["budget", 1] }),
      O("c", T("8,000–20,000 ₪", "8,000–20,000 ₪", "8,000–20,000 ₪"), { dim: ["budget", 2] }),
      O("d", T("מעל 20,000 ₪", "Over 20,000 ₪", "أكثر من 20,000 ₪"), { dim: ["budget", 3] }),
    ] },
    { id: "q25", part: 4, type: "single", text: T("לכמה זמן אתם מוכנים להתחייב?", "How long are you willing to commit?", "كم مدّة أنتم مستعدّون للالتزام؟"), opts: [
      O("a", T("חודש ניסיון", "A trial month", "شهر تجريبي"), { dim: ["budget", 0] }),
      O("b", T("3 חודשים", "3 months", "3 أشهر"), { dim: ["budget", 2] }),
      O("c", T("6 חודשים ומעלה", "6 months or more", "6 أشهر فأكثر"), { dim: ["budget", 3] }),
    ] },
    { id: "q26", part: 4, type: "single", text: T("מה המטרה העיקרית של הקמפיין?", "What's the campaign's main goal?", "ما الهدف الرئيسي للحملة؟"), opts: [
      O("a", T("יותר מכירות לצרכנים", "More sales to consumers", "مبيعات أكثر للمستهلكين"), { c: 5 }),
      O("b", T("פניות מלקוחות עסקיים", "Inquiries from business clients", "طلبات من عملاء الأعمال"), { b: 5 }),
      O("c", T("כניסה לחנויות ורשתות נוספות", "Entering more stores & chains", "دخول متاجر وسلاسل أكثر"), { s: 5 }),
      O("d", T("חיזוק המודעות למותג", "Strengthening brand awareness", "تعزيز الوعي بالعلامة"), { c: 2, s: 2 }),
      O("e", T("גיוס זכיינים", "Recruiting franchisees", "استقطاب أصحاب امتياز"), { b: 3 }),
    ] },
    { id: "q27", part: 4, type: "single", text: T("איך תדעו שהקמפיין הצליח?", "How will you know the campaign succeeded?", "كيف ستعرفون نجاح الحملة؟"), opts: [
      O("a", T("עלייה במכירות ובהזמנות", "Rise in sales & orders", "ارتفاع المبيعات والطلبات"), {}),
      O("b", T("מספר הפניות שהתקבלו", "Number of inquiries received", "عدد الطلبات الواردة"), {}),
      O("c", T("חשיפה ועוקבים", "Exposure & followers", "وصول ومتابعون"), {}),
      O("d", T("עוד לא הגדרנו", "Not defined yet", "لم نحدّد بعد"), {}),
    ] },
    { id: "q28", part: 4, type: "single", text: T("מתי רוצים לעלות לאוויר?", "When do you want to go live?", "متى تريدون الإطلاق؟"), opts: [
      O("a", T("מיד", "Immediately", "فوراً"), {}),
      O("b", T("בחודש–חודשיים הקרובים", "In the next month or two", "خلال شهر أو شهرين"), {}),
      O("c", T("לקראת הקיץ", "Toward summer", "قرب الصيف"), {}),
    ] },
    // ---------- Part 6 ----------
    { id: "q29", part: 5, type: "single", text: T("איך נראה העסק בעוד 5 שנים?", "How will the business look in 5 years?", "كيف سيبدو العمل بعد 5 سنوات؟"), opts: [
      O("a", T("מותג ארצי שנמצא בכל רשת", "National brand in every chain", "علامة وطنية في كل سلسلة"), { s: 3, c: 1, vision: "S" }),
      O("b", T("רשת גלידריות (בבעלות או בזכיינות)", "Chain of gelaterias (owned/franchised)", "سلسلة محلات (ملك/امتياز)"), { c: 3, b: 1, vision: "C" }),
      O("c", T("ספק מוביל למסעדות, בתי קפה ומלונות", "Leading supplier to restaurants, cafes, hotels", "مورّد رائد للمطاعم والمقاهي والفنادق"), { b: 3, vision: "B" }),
      O("d", T("מותג בוטיק קטן, איכותי ורווחי", "Small boutique, quality & profitable brand", "علامة بوتيك صغيرة، جيدة ومربحة"), { c: 2, vision: "C" }),
      O("e", T("מותג שמיוצא לחו\"ל", "Brand exported abroad", "علامة تُصدَّر للخارج"), { s: 2, b: 2, vision: null }),
      O("f", T("עסק שנמכר (אקזיט)", "A business that's sold (exit)", "عمل يُباع (خروج)"), { vision: null }),
    ] },
    { id: "q30", part: 5, type: "single", text: T("מה יעד הצמיחה במחזור בתוך 5 שנים?", "Revenue growth target in 5 years?", "هدف نمو الإيراد خلال 5 سنوات؟"), opts: [
      O("a", T("לשמור על הקיים", "Keep current", "الحفاظ على الحالي"), {}),
      O("b", T("להכפיל (פי 2)", "Double (x2)", "المضاعفة (×2)"), {}),
      O("c", T("פי 3–5", "x3–5", "×3–5"), {}),
      O("d", T("פי 10 ומעלה", "x10 or more", "×10 فأكثر"), {}),
    ] },
    { id: "q31", part: 5, type: "multi", maxSel: 2, text: T("מה יהיו מנועי הצמיחה העיקריים? (עד שתי תשובות)", "Main growth engines? (up to two)", "ما محرّكات النمو الرئيسية؟ (حتى إجابتين)"), opts: [
      O("a", T("פתיחת סניפים חדשים", "Opening new branches", "فتح فروع جديدة"), { c: 2 }),
      O("b", T("זכיינים", "Franchisees", "أصحاب امتياز"), { b: 2 }),
      O("c", T("כניסה לרשתות שיווק", "Entering retail chains", "دخول سلاسل التجزئة"), { s: 2 }),
      O("d", T("לקוחות עסקיים", "Business clients", "عملاء الأعمال"), { b: 2 }),
      O("e", T("מכירות אונליין ומשלוחים", "Online sales & delivery", "مبيعات أونلاين وتوصيل"), { c: 2 }),
      O("f", T("מוצרים חדשים", "New products", "منتجات جديدة"), {}),
      O("g", T("ייצוא", "Export", "تصدير"), { s: 1, b: 1 }),
    ] },
    { id: "q32", part: 5, type: "single", text: T("איך תממנו את הצמיחה?", "How will you finance growth?", "كيف ستموّلون النمو؟"), opts: [
      O("a", T("מהרווחים השוטפים", "From current profits", "من الأرباح الجارية"), {}),
      O("b", T("הלוואה או משקיע", "Loan or investor", "قرض أو مستثمر"), {}),
      O("c", T("לא מתכננים השקעה משמעותית", "No significant investment planned", "لا استثمار كبير مخطّط"), {}),
    ] },
    { id: "q33", part: 5, type: "single", text: T("מה החסם הגדול ביותר בדרך לשם?", "What's the biggest barrier on the way?", "ما العائق الأكبر في الطريق؟"), opts: [
      O("a", T("עונתיות", "Seasonality", "الموسمية"), {}),
      O("b", T("תחרות", "Competition", "المنافسة"), {}),
      O("c", T("כוח אדם", "Manpower", "القوى العاملة"), {}),
      O("d", T("הון", "Capital", "رأس المال"), {}),
      O("e", T("חוסר ידע שיווקי", "Lack of marketing knowledge", "نقص المعرفة التسويقية"), {}),
      O("f", T("כושר ייצור", "Production capacity", "طاقة الإنتاج"), {}),
    ] },
    { id: "q34", part: 5, type: "single", text: T("כמה תהיו מעורבים בעבודה השיווקית?", "How involved will you be in the marketing work?", "ما مدى مشاركتكم في العمل التسويقي؟"), opts: [
      O("a", T("זמינים לפגישה ולאישורים כל שבוע", "Available for weekly meetings & approvals", "متاحون لاجتماعات وموافقات أسبوعية"), {}),
      O("b", T("נמנה איש קשר מטעמנו", "We'll appoint a contact person", "سنعيّن شخص تواصل"), {}),
      O("c", T("מעדיפים שתטפלו בהכול בלי מעורבות שלנו", "Prefer you handle everything without our involvement", "نفضّل أن تتولّوا كل شيء دون مشاركتنا"), {}),
    ] },
    { id: "q35", part: 5, type: "text", text: T("במשפט אחד: איך נראה העסק שלכם בשנת 2031?", "In one sentence: how does your business look in 2031?", "بجملة واحدة: كيف سيبدو عملكم في 2031؟") },
  ];

  var DIMS = {
    site: { q: ["q17", "q18"], w: 20, name: T("אתר ומדידה", "Site & measurement", "الموقع والقياس") },
    content: { q: ["q19", "q20", "q21", "q22"], w: 20, name: T("תוכן ונכסים דיגיטליים", "Content & digital assets", "المحتوى والأصول الرقمية") },
    budget: { q: ["q24", "q25"], w: 25, name: T("תקציב והתחייבות", "Budget & commitment", "الميزانية والالتزام") },
    ops: { q: ["q10", "q15", "q16"], w: 20, name: T("תפעול וטיפול בפניות", "Operations & inquiries", "التشغيل ومعالجة الطلبات") },
    product: { q: ["q7", "q9", "q11"], w: 15, name: T("מוצר, בידול ועונתיות", "Product, differentiation & seasonality", "المنتج والتمايز والموسمية") },
  };

  var VERDICT = [
    { min: 70, key: "high", sentence: T("אפשר להתקדם לבניית תוכנית עבודה.", "You can proceed to build a work plan.", "يمكن المضي لبناء خطة عمل.") },
    { min: 45, key: "mid", sentence: T("כדאי להתקדם אחרי טיפול בנקודות המסומנות באדום.", "Proceed after handling the red items.", "تابع بعد معالجة البنود الحمراء.") },
    { min: 0, key: "low", sentence: T("כרגע נדרשת תקופת הכנה לפני שמשקיעים תקציב מדיה.", "A preparation period is needed before investing media budget.", "تلزم فترة إعداد قبل استثمار ميزانية الإعلان.") },
  ];

  var PLATFORMS = {
    C: { meta: T("כ-65%: וידאו קצר ורילס, קהלים מקומיים סביב נקודות המכירה, רימרקטינג.", "~65%: short video & reels, local audiences around sales points, remarketing.", "~65%: فيديو قصير وريلز، جماهير محلية حول نقاط البيع، إعادة استهداف."),
         google: T("כ-35%: מפות וחיפושים מקומיים (\"גלידריה ליד\"), וקמפיין מכירות אם יש חנות אונליין.", "~35%: maps & local search (\"gelateria near me\"), and a sales campaign if there's an online store.", "~35%: خرائط وبحث محلي، وحملة مبيعات إن وُجد متجر إلكتروني.") },
    S: { meta: T("כ-60%: טופסי לידים לבעלי חנויות ומנהלי רכש, וקמפיין צרכני \"איפה קונים\" שיוצר ביקוש במדף.", "~60%: lead forms for shop owners & buyers, and a consumer \"where to buy\" campaign to create shelf demand.", "~60%: نماذج عملاء لأصحاب المتاجر والمشترين، وحملة \"أين تشتري\" لخلق طلب على الرفّ."),
         google: T("כ-40%: חיפושים כמו \"מפיץ גלידה\" ו\"ספק גלידה לחנויות\", וחיפושי מותג.", "~40%: searches like \"ice-cream distributor\" and \"supplier for shops\", plus brand search.", "~40%: عمليات بحث مثل \"موزّع آيس كريم\" و\"مورّد للمتاجر\"، وبحث العلامة.") },
    B: { meta: T("כ-45%: טופסי לידים לבעלי מסעדות, בתי קפה ומפיקי אירועים, ורימרקטינג לגולשי האתר.", "~45%: lead forms for restaurant/cafe owners & event planners, and site remarketing.", "~45%: نماذج عملاء لأصحاب المطاعم والمقاهي ومنظّمي الفعاليات، وإعادة استهداف زوّار الموقع."),
         google: T("כ-55%: חיפושים עם כוונת קנייה (\"ספק גלידה למסעדות\", \"גלידה לאירועים\").", "~55%: purchase-intent searches (\"ice-cream supplier for restaurants\", \"ice cream for events\").", "~55%: عمليات بحث بنيّة الشراء (\"مورّد آيس كريم للمطاعم\"، \"آيس كريم للفعاليات\").") },
  };

  // improvement rules: cond(a) where a = answers map (single: optid string, multi: array)
  function has(a, q, id) { var v = a[q]; return Array.isArray(v) ? v.indexOf(id) > -1 : v === id; }
  function is(a, q, ids) { return ids.indexOf(a[q]) > -1; }
  var IMP = [
    { p: 1, c: function (a) { return is(a, "q18", ["c", "d"]); }, t: T("להתקין פיקסל מטא, Google Analytics ומעקב המרות לפני העלייה לאוויר. בלי מדידה אי אפשר לדעת מה עובד.", "Install Meta pixel, Google Analytics and conversion tracking before launch. Without measurement you can't know what works.", "ثبّتوا بكسل ميتا وGoogle Analytics وتتبّع التحويلات قبل الإطلاق. بلا قياس لا يمكن معرفة ما ينجح.") },
    { p: 2, c: function (a) { return is(a, "q18", ["b"]); }, t: T("להשלים את הגדרות המעקב וההמרות שקיימות רק חלקית.", "Complete the partially-set tracking and conversion setup.", "أكملوا إعدادات التتبّع والتحويلات الموجودة جزئياً.") },
    { p: 1, c: function (a) { return is(a, "q17", ["a"]); }, t: T("להקים דף נחיתה או אתר שאליו הקמפיין יפנה.", "Build a landing page or site for the campaign to point to.", "أنشئوا صفحة هبوط أو موقعاً توجّه إليه الحملة.") },
    { p: 2, c: function (a) { return is(a, "q17", ["b"]); }, t: T("להוסיף לאתר פעולה מדידה: טופס פנייה, הזמנה אונליין או קופון.", "Add a measurable action to the site: a form, online order or coupon.", "أضيفوا إجراءً قابلاً للقياس للموقع: نموذج، طلب أونلاين أو قسيمة.") },
    { p: 1, c: function (a) { return is(a, "q22", ["c", "d"]); }, t: T("להפיק צילומי וידאו וסטילס עדכניים. בגלידה, הוויזואל קובע את ביצועי המודעות.", "Produce fresh video & stills. In ice cream, visuals drive ad performance.", "أنتجوا فيديو وصوراً حديثة. في الآيس كريم، البصريات تحدّد أداء الإعلانات.") },
    { p: 3, c: function (a) { return is(a, "q22", ["b"]); }, t: T("להוסיף חומרי וידאו קצרים לצד התמונות הקיימות.", "Add short video alongside the existing photos.", "أضيفوا فيديو قصيراً بجانب الصور الحالية.") },
    { p: 2, c: function (a) { return is(a, "q19", ["a", "b"]); }, t: T("לבנות שגרת תוכן שבועית ברשתות, כדי שמי שמגיע מהמודעה יפגוש עמוד חי.", "Build a weekly social content routine so ad visitors meet a live page.", "ابنوا روتين محتوى أسبوعياً كي يجد زائر الإعلان صفحة حيّة.") },
    { p: 2, c: function (a) { return is(a, "q20", ["c"]); }, t: T("לפתוח פרופיל עסק בגוגל לכל נקודת מכירה ולהתחיל לאסוף ביקורות.", "Open a Google Business profile per sales point and start collecting reviews.", "افتحوا ملف Google Business لكل نقطة بيع وابدأوا جمع التقييمات.") },
    { p: 3, c: function (a) { return is(a, "q20", ["b"]); }, t: T("לשדרג את פרופיל העסק בגוגל: תמונות, שעות פתיחה ואיסוף ביקורות.", "Upgrade the Google Business profile: photos, hours and reviews.", "طوّروا ملف Google Business: صور وساعات عمل وتقييمات.") },
    { p: 3, c: function (a) { return is(a, "q21", ["a"]); }, t: T("להתחיל לאסוף פרטי לקוחות (מועדון, וואטסאפ או דיוור) לשיווק חוזר.", "Start collecting customer details (club, WhatsApp or email) for remarketing.", "ابدأوا جمع بيانات العملاء (نادٍ، واتساب أو نشرة) لإعادة التسويق.") },
    { p: 1, c: function (a) { return is(a, "q24", ["a"]); }, t: T("התקציב נמוך: להתמקד בקהל יעד אחד ובפלטפורמה אחת במקום לפזר.", "Budget is low: focus on one audience and one platform instead of spreading thin.", "الميزانية منخفضة: ركّزوا على جمهور واحد ومنصّة واحدة بدل التشتّت.") },
    { p: 1, c: function (a) { return is(a, "q25", ["a"]); }, t: T("חודש אחד לא מספיק ללמידת המערכות. מומלץ להתחייב ל-3 חודשים לפחות.", "One month isn't enough for the systems to learn. Commit to at least 3 months.", "شهر واحد لا يكفي لتعلّم الأنظمة. التزموا بثلاثة أشهر على الأقل.") },
    { p: 1, c: function (a) { return is(a, "q10", ["c"]); }, t: T("לפתור את מגבלת כושר הייצור לפני שמגדילים ביקוש.", "Solve the production-capacity limit before scaling demand.", "حلّوا حدّ طاقة الإنتاج قبل زيادة الطلب.") },
    { p: 1, c: function (a, r) { return is(a, "q15", ["c"]) && r.primary !== "C"; }, t: T("למנות אחראי לטיפול בפניות של עסקים וחנויות. בלי זה לידים ילכו לאיבוד.", "Appoint someone to handle business/store inquiries. Otherwise leads get lost.", "عيّنوا مسؤولاً عن طلبات الأعمال والمتاجر، وإلا ستضيع الفرص.") },
    { pFn: function (a, r) { return r.primary === "C" ? 3 : 1; }, c: function (a) { return is(a, "q16", ["c", "d"]); }, t: T("לקצר את זמן המענה לפניות לאותו יום לכל היותר.", "Shorten inquiry response time to same-day at most.", "قلّصوا زمن الردّ على الطلبات إلى نفس اليوم كحدّ أقصى.") },
    { p: 1, c: function (a) { return is(a, "q7", ["none"]) || (Array.isArray(a.q7) && a.q7.indexOf("none") > -1); }, t: T("לגבש הצעת ערך ברורה: למה לבחור דווקא בכם. בלי בידול עלות הלקוח תהיה גבוהה.", "Define a clear value proposition: why choose you. Without differentiation, cost per customer will be high.", "صيغوا عرض قيمة واضحاً: لماذا أنتم. بلا تمايز ستكون كلفة العميل عالية.") },
    { p: 2, c: function (a) { return is(a, "q11", ["a", "b"]); }, t: T("לפתח מוצר או ערוץ לחורף (עוגות גלידה, מארזים, אירועים, לקוחות עסקיים).", "Develop a winter product or channel (cakes, packs, events, business clients).", "طوّروا منتجاً أو قناة للشتاء (كيك، عبوات، فعاليات، عملاء أعمال).") },
    { p: 2, c: function (a) { return is(a, "q11", ["a", "b"]) && is(a, "q28", ["a"]); }, t: T("עלייה מיידית בעונה חלשה: לשקול קמפיין חורף ממוקד או בניית תשתית לקראת הקיץ.", "Immediate launch in a weak season: consider a focused winter campaign or build toward summer.", "إطلاق فوري في موسم ضعيف: فكّروا بحملة شتاء مركّزة أو بناء البنية نحو الصيف.") },
    { p: 2, c: function (a) { return is(a, "q27", ["d"]); }, t: T("להגדיר יעד מדיד לקמפיין (מכירות, פניות או עלות ללקוח).", "Define a measurable campaign goal (sales, inquiries or cost per customer).", "حدّدوا هدفاً قابلاً للقياس (مبيعات، طلبات أو كلفة لكل عميل).") },
    { p: 2, c: function (a) { return is(a, "q27", ["c"]) && is(a, "q26", ["a", "b", "c"]); }, t: T("פער בציפיות: המטרה היא מכירות או פניות, אבל ההצלחה נמדדת בחשיפה. ליישר קו לפני ההתחלה.", "Expectation gap: the goal is sales/inquiries but success is measured by exposure. Align before starting.", "فجوة توقّعات: الهدف مبيعات/طلبات لكن النجاح يُقاس بالوصول. وحّدوا الرؤية قبل البدء.") },
    { p: 3, c: function (a) { return is(a, "q23", ["c"]); }, t: T("לבקש גישה לנתוני הקמפיינים הקודמים כדי להבין למה הם לא עבדו.", "Request access to previous campaign data to understand why it didn't work.", "اطلبوا الوصول لبيانات الحملات السابقة لفهم سبب الإخفاق.") },
    { p: 2, c: function (a) { return is(a, "q30", ["d"]) && is(a, "q32", ["c"]); }, t: T("פער בין השאיפה (צמיחה פי 10) לנכונות להשקיע. לתאם ציפיות.", "Gap between the ambition (x10) and willingness to invest. Align expectations.", "فجوة بين الطموح (×10) والاستعداد للاستثمار. وحّدوا التوقّعات.") },
    { p: 3, c: function (a) { return is(a, "q34", ["c"]); }, t: T("לקבוע איש קשר מטעם הלקוח לאישור חומרים, גם אם המעורבות מינימלית.", "Set a client-side contact for approving materials, even with minimal involvement.", "عيّنوا شخص تواصل من العميل لاعتماد المواد، ولو بمشاركة قليلة.") },
    { p: 2, c: function (a, r) { return r.visionAudience && r.primary && r.visionAudience !== r.primary; }, tFn: function (a, r, L) {
        return pick({ he: "החזון לחמש שנים מכוון אל " + nm(r.visionAudience, "he") + ", אבל המצב היום מצביע על " + nm(r.primary, "he") + ". להחליט אם הקמפיין משרת את ההווה או בונה את היעד.",
          en: "The 5-year vision aims at " + nm(r.visionAudience, "en") + ", but today points to " + nm(r.primary, "en") + ". Decide whether the campaign serves the present or builds the goal.",
          ar: "رؤية 5 سنوات تستهدف " + nm(r.visionAudience, "ar") + "، لكن الوضع اليوم يشير إلى " + nm(r.primary, "ar") + ". قرّروا هل الحملة تخدم الحاضر أم تبني الهدف." }, L); } },
    { p: 3, c: function (a) { return is(a, "q26", ["e"]); }, t: T("גיוס זכיינים דורש קמפיין נפרד עם חומרי הסבר ותהליך מיון. לא לערבב עם קמפיין המכירות.", "Franchisee recruitment needs a separate campaign with explainer materials and screening. Don't mix with sales.", "استقطاب أصحاب الامتياز يحتاج حملة منفصلة بمواد توضيحية وفرز. لا تخلطوها بحملة المبيعات.") },
  ];
  function nm(k, L) { return MDQ.ui.audienceNames[k][L]; }
  function pick(o, L) { return o[L] != null ? o[L] : o.en; }

  // ----- compute -----
  function compute(a) {
    var aud = { C: 0, S: 0, B: 0 };
    var visionAudience = null;
    Q.forEach(function (q) {
      if (q.type === "text") return;
      var sel = a[q.id]; if (sel == null) return;
      var ids = Array.isArray(sel) ? sel : [sel];
      ids.forEach(function (oid) {
        var opt = q.opts.filter(function (o) { return o.id === oid; })[0]; if (!opt) return;
        if (opt.c) aud.C += opt.c; if (opt.s) aud.S += opt.s; if (opt.b) aud.B += opt.b;
        if (q.id === "q29" && opt.vision !== undefined) visionAudience = opt.vision;
      });
    });
    var total = aud.C + aud.S + aud.B;
    var audPct = { C: total ? Math.round(aud.C / total * 100) : 0, S: total ? Math.round(aud.S / total * 100) : 0, B: total ? Math.round(aud.B / total * 100) : 0 };
    var order = ["C", "S", "B"].sort(function (x, y) { return aud[y] - aud[x]; });
    var primary = order[0], secondary = order[1];
    var gap = audPct[primary] - audPct[secondary];
    var recommendSecondary = gap <= 8 && aud[secondary] > 0;

    // dimension values
    function dimVal(qid) {
      if (qid === "q7") { // product diff
        var v = a.q7; if (!Array.isArray(v)) v = v ? [v] : [];
        if (v.indexOf("none") > -1) return { val: 0, max: 3 };
        if (v.length === 0) return { val: 0, max: 3 };
        return { val: Math.min(v.length + 1, 3), max: 3 };
      }
      if (qid === "q9") { var w = a.q9; if (!Array.isArray(w)) w = w ? [w] : []; return { val: Math.min(w.length, 3), max: 3 }; }
      var sel = a[qid]; if (sel == null) return { val: 0, max: 3 };
      var q = Q.filter(function (x) { return x.id === qid; })[0];
      var opt = q.opts.filter(function (o) { return o.id === sel; })[0];
      if (!opt || !opt.dim) return { val: 0, max: 3 };
      if (opt.dim[1] === null) return { val: 0, max: 0 }; // not relevant → excluded
      return { val: opt.dim[1], max: 3 };
    }
    var dims = {}, potNum = 0, potDen = 0;
    Object.keys(DIMS).forEach(function (k) {
      var got = 0, max = 0;
      DIMS[k].q.forEach(function (qid) { var d = dimVal(qid); got += d.val; max += d.max; });
      var pct = max ? Math.round(got / max * 100) : 0;
      dims[k] = pct;
      potNum += pct * DIMS[k].w; potDen += DIMS[k].w;
    });
    var potential = potDen ? Math.round(potNum / potDen) : 0;
    var verdict = VERDICT.filter(function (v) { return potential >= v.min; })[0];

    var r = { audiencePoints: aud, audienceScores: audPct, primary: primary, secondary: secondary,
      recommendSecondary: recommendSecondary, dims: dims, potential: potential, verdict: verdict,
      visionAudience: visionAudience, platform: PLATFORMS[primary] };

    var improvements = [];
    IMP.forEach(function (rule) {
      if (!rule.c(a, r)) return;
      var p = rule.pFn ? rule.pFn(a, r) : rule.p;
      improvements.push({ p: p, rule: rule });
    });
    improvements.sort(function (x, y) { return x.p - y.p; });
    r.improvements = improvements;
    return r;
  }

  window.MDQ = { ui: UI, parts: PARTS, questions: Q, dims: DIMS, verdict: VERDICT, platforms: PLATFORMS, compute: compute,
    label: function (o, L) { return o[L] != null ? o[L] : o.en; },
    impText: function (item, L) { return item.rule.tFn ? item.rule.tFn(null, null, L) : MDQ.label(item.rule.t, L); } };
  // impText needs answers/r for tFn; patch below
  window.MDQ.impText = function (item, L, a, r) { return item.rule.tFn ? item.rule.tFn(a, r, L) : MDQ.label(item.rule.t, L); };
})();
