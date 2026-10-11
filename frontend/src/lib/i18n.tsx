import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";

export type Lang = "en" | "ar";

type Entry = { en: string; ar: string };

// Every UI string in the site, EN + AR. Arabic is Modern Standard with Gulf automotive
// vocabulary (الحجرة/الفحمات/فرقعة) — reviewed for natural phrasing, not machine-translated.
const DICT: Record<string, Entry> = {
  // ── Navigation / chrome ──────────────────────────────────────────────────────
  "nav.home": { en: "Home", ar: "الرئيسية" },
  "nav.tyres": { en: "Tyres & Brands", ar: "الإطارات والعلامات" },
  "nav.services": { en: "Services", ar: "خدماتنا" },
  "nav.about": { en: "About Us", ar: "من نحن" },
  "nav.reviews": { en: "Reviews", ar: "آراء العملاء" },
  "nav.contact": { en: "Contact", ar: "اتصل بنا" },
  "nav.call": { en: "Call Now", ar: "اتصل الآن" },
  "nav.menu": { en: "Menu", ar: "القائمة" },
  "nav.close": { en: "Close", ar: "إغلاق" },
  "nav.guide": { en: "WP Guide", ar: "دليل التنفيذ" },
  "ann.hours": { en: "Open 24 hours · 7 days a week", ar: "مفتوح ٢٤ ساعة · ٧ أيام في الأسبوع" },
  "ann.cta": { en: "Call the workshop", ar: "اتصل بالورشة" },

  // ── Hero ─────────────────────────────────────────────────────────────────────
  "hero.eyebrow": { en: "Doha’s 24-Hour Tyre Workshop", ar: "ورشة إطارات الدوحة — على مدار الساعة" },
  "hero.h1a": { en: "Confidence Starts Where", ar: "الثقة تبدأ حيث" },
  "hero.h1b": { en: "the Road Meets Your Tyres.", ar: "يلتقي الطريق بإطاراتك." },
  "hero.sub": {
    en: "Winner Tyre Trading keeps Doha moving around the clock — genuine-brand tyres, precise fitting, balancing and repairs, with honest pricing from a team drivers return to year after year.",
    ar: "وينر تاير تريدينج تحافظ على حركة الدوحة على مدار الساعة — إطارات أصلية من علامات عالمية، تركيب دقيق، موازنة وإصلاحات، بأسعار صادقة من فريق يعود إليه السائقون عامًا بعد عام.",
  },
  "hero.ctaCall": { en: "Call +974 5514 8736", ar: "اتصل +974 5514 8736" },
  "hero.ctaServices": { en: "Explore Services", ar: "استكشف خدماتنا" },
  "hero.proofRating": { en: "4.8 on Google", ar: "٤٫٨ على جوجل" },
  "hero.proofReviews": { en: "19 Google reviews", ar: "١٩ تقييمًا على جوجل" },
  "hero.proofAddress": { en: "26 Al Kassarat St, Doha", ar: "شارع الكسارات ٢٦، الدوحة" },
  "hero.proofBrands": { en: "Genuine global brands", ar: "علامات عالمية أصلية" },

  // ── Brands / trust ───────────────────────────────────────────────────────────
  "brands.kicker": { en: "Genuine Tyres", ar: "إطارات أصلية" },
  "brands.h2": { en: "The brands we source for you", ar: "العلامات التي نوفرها لك" },
  "brands.sub": {
    en: "We fit and order the world’s trusted tyre makers — matched to your car, your size and the way you drive in Qatar.",
    ar: "نركّب ونطلب إطارات أشهر المصانع العالمية — بما يناسب سيارتك ومقاسك وأسلوب قيادتك في قطر.",
  },
  "brands.disclaimer": {
    en: "Brands we source — stock varies by size and brand. Call or WhatsApp us to confirm availability and today’s price.",
    ar: "علامات نوفرها — التوفر يختلف حسب المقاس والعلامة. اتصل أو راسلنا على واتساب للتأكد من التوفر وسعر اليوم.",
  },
  "brands.ratingBadge": { en: "Rated 4.8 from 19 Google reviews", ar: "تقييم ٤٫٨ من ١٩ مراجعة على جوجل" },
  "brands.origin": { en: "Origin", ar: "بلد المنشأ" },
  "brands.tier": { en: "Class", ar: "الفئة" },
  "brands.askCta": { en: "Ask about this brand", ar: "اسأل عن هذه العلامة" },

  // ── Services ─────────────────────────────────────────────────────────────────
  "services.kicker": { en: "Workshop Services", ar: "خدمات الورشة" },
  "services.h2": { en: "Everything your wheels need, under one roof", ar: "كل ما تحتاجه عجلاتك تحت سقف واحد" },
  "services.sub": {
    en: "From a night-time puncture to a full set of new tyres — the services our Google profile confirms, done while you wait.",
    ar: "من ثقب منتصف الليل إلى طقم إطارات جديد — الخدمات التي يؤكدها ملفنا على جوجل، تُنجز أثناء انتظارك.",
  },
  "services.enquire": { en: "Enquire", ar: "اطلب الخدمة" },
  "services.details": { en: "Details", ar: "التفاصيل" },
  "services.viewAll": { en: "See all services", ar: "كل الخدمات" },
  "services.note": {
    en: "This list mirrors the services verified on the shop’s Google profile. Confirm any specific job by phone before visiting.",
    ar: "هذه القائمة تعكس الخدمات الموثقة في ملف المحل على جوجل. تأكد من أي خدمة محددة عبر الهاتف قبل الزيارة.",
  },

  // ── Tyre enquiry tool ────────────────────────────────────────────────────────
  "enquiry.kicker": { en: "Free Quote", ar: "عرض سعر مجاني" },
  "enquiry.h2": { en: "Tell us your size — get today’s price", ar: "أرسل مقاسك — واستلم سعر اليوم" },
  "enquiry.sub": {
    en: "Three numbers off your tyre’s sidewall is all it takes. We reply with availability and a fitted price — by phone or WhatsApp.",
    ar: "ثلاثة أرقام من جانب إطارك تكفي. نرد عليك بالتوفر والسعر شامل التركيب — عبر الهاتف أو واتساب.",
  },
  "enquiry.width": { en: "Width", ar: "العرض" },
  "enquiry.aspect": { en: "Aspect ratio", ar: "نسبة الارتفاع" },
  "enquiry.rim": { en: "Rim diameter", ar: "قطر الجنط" },
  "enquiry.vehicle": { en: "Vehicle make & model", ar: "طراز السيارة" },
  "enquiry.vehiclePh": { en: "e.g. Toyota Land Cruiser", ar: "مثال: تويوتا لاند كروزر" },
  "enquiry.brand": { en: "Preferred brand", ar: "العلامة المفضلة" },
  "enquiry.brandNone": { en: "No preference", ar: "لا تفضيل" },
  "enquiry.name": { en: "Your name", ar: "الاسم" },
  "enquiry.namePh": { en: "Full name", ar: "الاسم الكامل" },
  "enquiry.phone": { en: "Mobile number", ar: "رقم الجوال" },
  "enquiry.phonePh": { en: "+974 …", ar: "+974 …" },
  "enquiry.notes": { en: "Notes", ar: "ملاحظات" },
  "enquiry.notesPh": { en: "Quantity, questions, preferred time…", ar: "الكمية، أسئلة، الوقت المفضل…" },
  "enquiry.submit": { en: "Get my quote", ar: "أرسل الطلب" },
  "enquiry.submitting": { en: "Sending…", ar: "جارٍ الإرسال…" },
  "enquiry.successTitle": { en: "Request received", ar: "تم استلام طلبك" },
  "enquiry.successBody": {
    en: "We’ll confirm availability and price shortly — usually within minutes, day or night.",
    ar: "سنؤكد التوفر والسعر قريبًا — عادة خلال دقائق، ليلًا أو نهارًا.",
  },
  "enquiry.waCta": { en: "Send the same request on WhatsApp", ar: "أرسل الطلب نفسه عبر واتساب" },
  "enquiry.again": { en: "Make another request", ar: "طلب جديد" },
  "enquiry.errorTitle": { en: "Something went wrong", ar: "حدث خطأ ما" },
  "enquiry.errorBody": {
    en: "Please try again — or call us now and we’ll take the details over the phone.",
    ar: "حاول مرة أخرى — أو اتصل بنا الآن وسنأخذ التفاصيل هاتفيًا.",
  },
  "enquiry.select": { en: "Select", ar: "اختر" },
  "enquiry.explainerTitle": { en: "How to read your sidewall", ar: "كيف تقرأ مقاس الإطار" },
  "enquiry.explainerW": { en: "Width — millimetres across the tread", ar: "العرض — بالمليمتر عبر المداس" },
  "enquiry.explainerA": { en: "Aspect ratio — sidewall height as % of width", ar: "نسبة الارتفاع — ارتفاع الجانب كنسبة من العرض" },
  "enquiry.explainerR": { en: "Rim — wheel diameter in inches", ar: "الجنط — قطر العجلة بالبوصة" },
  "enquiry.privacy": {
    en: "We use your details only to reply to this enquiry. No newsletters, no sharing.",
    ar: "نستخدم بياناتك للرد على هذا الطلب فقط. لا رسائل تسويقية ولا مشاركة للبيانات.",
  },
  "enquiry.missing": {
    en: "Please complete the tyre size, your name and a valid mobile number.",
    ar: "يرجى إكمال مقاس الإطار والاسم ورقم جوال صحيح.",
  },
  "enquiry.required": { en: "required", ar: "مطلوب" },

  // ── Why choose us ────────────────────────────────────────────────────────────
  "why.kicker": { en: "Why Winner", ar: "لماذا وينر" },
  "why.h2": { en: "Why Doha drivers keep coming back", ar: "لماذا يعود إلينا سائقو الدوحة" },
  "why.1t": { en: "Open when nobody else is", ar: "مفتوحون حين يغلق الآخرون" },
  "why.1b": {
    en: "A genuine 24/7 workshop. A blowout at 3 a.m. is an inconvenience, not an emergency — we’re on the bench.",
    ar: "ورشة تعمل فعلاً ٢٤/٧. الثقب في الثالثة فجرًا عُطلٌ بسيط وليس أزمة — نحن في الورشة جاهزون.",
  },
  "why.2t": { en: "Genuine brands, honest sourcing", ar: "علامات أصلية وتوريد صادق" },
  "why.2b": {
    en: "We fit and order the global makers — and we make sure you know exactly what you’re buying before you pay.",
    ar: "نركّب ونطلب من المصانع العالمية — ونتأكد أنك تعرف تمامًا ما تشتريه قبل الدفع.",
  },
  "why.3t": { en: "Pricing that earns reviews", ar: "أسعار تكسب التقييمات" },
  "why.3b": {
    en: "“Super cheap comparing to other shops” is what customers write on Google. Fair, quoted-upfront prices — that’s the whole policy.",
    ar: "«أسعار أرخص كثيرًا من غيرها» — عبارات كهذه يكتبها عملاؤنا على جوجل. أسعار عادلة وواضحة مسبقًا — هذه سياستنا كلها.",
  },
  "why.4t": { en: "A team you’ll ask for by name", ar: "فريق تسأل عنه بالاسم" },
  "why.4b": {
    en: "Customers name our mechanics in their five-star reviews — Charlie, Mohamed Jassim and the team are why people come back.",
    ar: "عملاؤنا يذكر أسماء فنيينا في تقييماتهم بخمس نجوم — تشارلي ومحمد جاسم والفريق هم السبب وراء عودة الزبائن.",
  },

  // ── Workshop gallery ─────────────────────────────────────────────────────────
  "workshop.kicker": { en: "The Workshop", ar: "الورشة" },
  "workshop.h2": { en: "Built for the work, not for show", ar: "مجهزة للعمل لا للعرض" },
  "workshop.sub": {
    en: "Mounting machines, computerised balancers and bays that never cool down — the standards we work to, around the clock.",
    ar: "آلات تركيب وموازنات إلكترونية ومنصات لا تبرد — معايير العمل التي نلتزم بها على مدار الساعة.",
  },
  "workshop.note": {
    en: "Imagery on this site is representative placeholder photography — authentic photos of the premises will replace it at launch.",
    ar: "الصور في هذا الموقع تمثيلية وسيتم استبدالها بصور حقيقية من الورشة عند الإطلاق.",
  },
  "workshop.openCta": { en: "Visit us — we’re open", ar: "زورونا — نحن مفتوحون" },

  // ── How it works ─────────────────────────────────────────────────────────────
  "how.kicker": { en: "How It Works", ar: "كيف نعمل" },
  "how.h2": { en: "From quote to new tyres in four steps", ar: "من عرض السعر إلى إطارات جديدة في أربع خطوات" },
  "how.1t": { en: "Send your size", ar: "أرسل المقاس" },
  "how.1b": {
    en: "Call, WhatsApp or use the quote tool — the three numbers on your sidewall are enough.",
    ar: "اتصل أو راسل واتساب أو استخدم نموذج الطلب — الأرقام الثلاثة على جانب الإطار تكفي.",
  },
  "how.2t": { en: "Confirm the price", ar: "أكد السعر" },
  "how.2b": {
    en: "We reply with availability and a fitted price. No surprises at the counter.",
    ar: "نرد عليك بالتوفر والسعر شامل التركيب. لا مفاجآت عند الكاشير.",
  },
  "how.3t": { en: "Drive in — anytime", ar: "مرّ الورشة — بأي وقت" },
  "how.3b": {
    en: "Day shift or midnight run, the bay is ready. Directions are one tap away.",
    ar: "في الدوام أو منتصف الليل، المنصة جاهزة. الاتجاهات بضغطة واحدة.",
  },
  "how.4t": { en: "Roll out balanced", ar: "انطلق بعجلات متوازنة" },
  "how.4b": {
    en: "Fitted, balanced and torqued while you wait — with the old tyres disposed responsibly.",
    ar: "تركيب وموازنة وربت عجلات أثناء انتظارك — مع التخلص الآمن من الإطارات القديمة.",
  },

  // ── Reviews ──────────────────────────────────────────────────────────────────
  "reviews.kicker": { en: "Customer Reviews", ar: "آراء العملاء" },
  "reviews.h2": { en: "Rated 4.8 by Doha drivers", ar: "بتقييم ٤٫٨ من سائقي الدوحة" },
  "reviews.sub": {
    en: "Every quote below is a genuine Google review from the shop’s profile — nothing written by us, nothing edited.",
    ar: "كل اقتباس أدناه مراجعة حقيقية من ملف المحل على جوجل — لا شيء من عندنا ولا شيء معدّل.",
  },
  "reviews.googleCta": { en: "See all reviews on Google", ar: "اقرأ كل التقييمات على جوجل" },
  "reviews.count": { en: "19 Google reviews", ar: "١٩ تقييمًا على جوجل" },
  "reviews.gbpNote": { en: "From the shop’s Google Business Profile", ar: "من الملف التجاري للمحل على جوجل" },

  // ── Location / contact ───────────────────────────────────────────────────────
  "location.kicker": { en: "Visit Us", ar: "زورونا" },
  "location.h2": { en: "Find us on Al Kassarat Street", ar: "تجدنا على شارع الكسارات" },
  "location.sub": {
    en: "In the heart of Doha’s Ain Khaled area — directions open straight into Google Maps.",
    ar: "في قلب منطقة عين خالد بالدوحة — زر الاتجاهات يفتح خرائط جوجل مباشرة.",
  },
  "location.addressL": { en: "Address", ar: "العنوان" },
  "location.hoursL": { en: "Hours", ar: "أوقات العمل" },
  "location.phoneL": { en: "Phone", ar: "الهاتف" },
  "location.waL": { en: "WhatsApp", ar: "واتساب" },
  "location.emailL": { en: "Email", ar: "البريد الإلكتروني" },
  "location.directions": { en: "Get Directions", ar: "احصل على الاتجاهات" },
  "location.maps": { en: "Open in Google Maps", ar: "افتح في خرائط جوجل" },
  "location.call": { en: "Call the shop", ar: "اتصل بالمحل" },
  "location.wa": { en: "WhatsApp us", ar: "راسلنا واتساب" },

  // ── FAQ / final CTA / footer ─────────────────────────────────────────────────
  "faq.kicker": { en: "FAQ", ar: "أسئلة شائعة" },
  "faq.h2": { en: "Questions drivers ask us", ar: "أسئلة يسألها السائقون" },
  "final.h2": { en: "Need tyres right now?", ar: "تحتاج إطارات الآن؟" },
  "final.sub": {
    en: "We’re open 24 hours — call, WhatsApp, or just drive in. The bay is ready.",
    ar: "نحن مفتوحون ٢٤ ساعة — اتصل أو راسل واتساب أو مرّ مباشرة. المنصة جاهزة.",
  },
  "final.call": { en: "Call Now", ar: "اتصل الآن" },
  "final.wa": { en: "WhatsApp", ar: "واتساب" },
  "final.dir": { en: "Directions", ar: "الاتجاهات" },
  "footer.blurb": {
    en: "Doha’s 24-hour tyre workshop — genuine brands, precise fitting, honest prices. Al Kassarat St, Ain Khaled.",
    ar: "ورشة إطارات الدوحة على مدار الساعة — علامات أصلية، تركيب دقيق، أسعار صادقة. شارع الكسارات، عين خالد.",
  },
  "footer.links": { en: "Quick Links", ar: "روابط سريعة" },
  "footer.services": { en: "Services", ar: "الخدمات" },
  "footer.contact": { en: "Contact", ar: "التواصل" },
  "footer.hours": { en: "Hours", ar: "أوقات العمل" },
  "footer.rights": { en: "All rights reserved.", ar: "جميع الحقوق محفوظة." },
  "footer.privacy": { en: "Privacy Policy", ar: "سياسة الخصوصية" },
  "footer.terms": { en: "Terms & Conditions", ar: "الشروط والأحكام" },
  "footer.guide": { en: "Implementation Guide", ar: "دليل التنفيذ" },
  "footer.mv": { en: "Doha, Qatar", ar: "الدوحة، قطر" },

  // ── Inner pages ──────────────────────────────────────────────────────────────
  "p.tyres.h1": { en: "Tyres & Brands", ar: "الإطارات والعلامات" },
  "p.tyres.sub": {
    en: "The makers we source, the sizes we move, and how to read the numbers on your sidewall.",
    ar: "المصنعون الذين نوفر منهم، المقاسات الأكثر طلبًا، وكيف تقرأ الأرقام على جانب إطارك.",
  },
  "p.tyres.note": {
    en: "Stock changes daily. Sizes usually arrive within a day — call or WhatsApp to confirm yours is here today.",
    ar: "المخزون يتغير يوميًا. معظم المقاسات تصل خلال يوم — اتصل أو راسلنا للتأكد من توفر مقاسك اليوم.",
  },
  "p.tyres.sizeH": { en: "Reading a tyre size", ar: "قراءة مقاس الإطار" },
  "p.tyres.ctaH": { en: "Send us your size", ar: "أرسل لنا مقاسك" },
  "p.tyres.ctaB": {
    en: "Use the quote tool — it takes thirty seconds and we reply with today’s fitted price.",
    ar: "استخدم نموذج الطلب — لا يستغرق سوى ثلاثين ثانية ونرد بسعر اليوم شامل التركيب.",
  },
  "p.services.h1": { en: "Services", ar: "الخدمات" },
  "p.services.sub": {
    en: "The workshop services confirmed on our Google profile — each one a tap from a price.",
    ar: "خدمات الورشة الموثقة في ملفنا على جوجل — كل خدمة على بُعد ضغطة من السعر.",
  },
  "p.services.book": { en: "Book or enquire", ar: "احجز أو استفسر" },
  "p.about.h1": { en: "About Winner Tyre Trading", ar: "عن وينر تاير تريدينج" },
  "p.about.1h": { en: "A workshop that never sleeps", ar: "ورشة لا تنام" },
  "p.about.1": {
    en: "Winner Tyre Trading is a tyre shop and workshop on Al Kassarat Street in Doha’s Ain Khaled area, open 24 hours a day, 7 days a week. Taxis, delivery fleets, family SUVs and midnight breakdowns all roll through the same gate.",
    ar: "وينر تاير تريدينج محل وورشة إطارات على شارع الكسارات في منطقة عين خالد بالدوحة، تعمل ٢٤ ساعة طوال أيام الأسبوع. سيارات الأجرة وأساطيل التوصيل و SUV العائلة والأعطال الليلية — كلها تدخل من نفس البوابة.",
  },
  "p.about.2h": { en: "What our customers confirm", ar: "ما يؤكده عملاؤنا" },
  "p.about.2": {
    en: "Our Google profile carries a 4.8 rating from 19 reviews. Customers write about quick work, fair prices and mechanics they trust by name — Charlie, Mohamed Jassim and the team. We keep the workshop earning those words.",
    ar: "يحمل ملفنا على جوجل تقييم ٤٫٨ من ١٩ مراجعة. يكتب عملاؤنا عن سرعة العمل وأسعار عادلة وفنيين يثقون بهم بالاسم — تشارلي ومحمد جاسم والفريق. ونعمل على أن تستمر الورشة باستحقاق هذه الكلمات.",
  },
  "p.about.3h": { en: "What we stock", ar: "ما نوفره" },
  "p.about.3": {
    en: "We source the world’s major tyre brands — Michelin, Bridgestone, Pirelli, Continental and more — alongside everyday parts and accessories for the cars Doha actually drives.",
    ar: "نوفر أبرز علامات الإطارات العالمية — ميشلان وبريدجستون وبيريللي وكونتيننتال وغيرها — إلى جانب قطع الغيار والإكسسوارات اليومية للسيارات المتداولة فعلاً في الدوحة.",
  },
  "p.about.areaH": { en: "Where to find us", ar: "أين تجدنا" },
  "p.about.area": {
    en: "26 Al Kassarat St, Ain Khaled, Al Rayyan — Doha, Qatar. Directions open straight into Google Maps.",
    ar: "شارع الكسارات ٢٦، عين خالد، الريان — الدوحة، قطر. زر الاتجاهات يفتح خرائط جوجل مباشرة.",
  },
  "p.reviews.h1": { en: "Customer Reviews", ar: "آراء العملاء" },
  "p.reviews.sub": {
    en: "Genuine reviews from our Google Business Profile — quoted verbatim, with the rating and count as Google shows them.",
    ar: "مراجعات حقيقية من ملفنا التجاري على جوجل — منقولة حرفيًا، بالتقييم والعدد كما تظهر على جوجل.",
  },
  "p.contact.h1": { en: "Contact & Directions", ar: "التواصل والاتجاهات" },
  "p.contact.sub": {
    en: "Call, WhatsApp or send a tyre request — the workshop answers around the clock.",
    ar: "اتصل أو راسل واتساب أو أرسل طلب إطارات — الورشة تجيب على مدار الساعة.",
  },
  "p.contact.formH": { en: "Request a tyre quote", ar: "اطلب سعر إطارات" },
  "p.contact.formB": {
    en: "Send your size once and we keep the details with your request — expect our reply by phone or WhatsApp.",
    ar: "أرسل مقاسك مرة واحدة ونحتفظ بالتفاصيل مع طلبك — سيصلك ردنا عبر الهاتف أو واتساب.",
  },
  "p.privacy.h1": { en: "Privacy Policy", ar: "سياسة الخصوصية" },
  "p.privacy.updated": { en: "Last updated", ar: "آخر تحديث" },
  "p.privacy.1h": { en: "What we collect", ar: "ما نجمعه" },
  "p.privacy.1": {
    en: "When you send a tyre enquiry we keep the details you submit: your name, mobile number, tyre size, vehicle and notes. Nothing else is collected — the site sets no advertising cookies and runs no trackers.",
    ar: "عند إرسال طلب إطارات نحتفظ بالتفاصيل التي ترسلها: الاسم ورقم الجوال ومقاس الإطار وطراز السيارة والملاحظات. لا نجمع شيئًا آخر — الموقع لا يستخدم كوكيز إعلانية ولا أدوات تتبع.",
  },
  "p.privacy.2h": { en: "How we use it", ar: "كيف نستخدمه" },
  "p.privacy.2": {
    en: "Solely to reply to your enquiry and arrange the service you asked for. We do not sell or share your details with third parties, and we send no marketing messages.",
    ar: "للرد على استفسارك وترتيب الخدمة المطلوبة فقط. لا نبيع بياناتك ولا نشاركها مع أطراف خارجية، ولا نرسل رسائل تسويقية.",
  },
  "p.privacy.3h": { en: "Third-party embeds", ar: "خدمات الطرف الثالث" },
  "p.privacy.3": {
    en: "The map on this site is embedded from Google Maps, and review links open Google. When you interact with those, Google’s own privacy terms apply.",
    ar: "الخريطة في هذا الموقع مدمجة من خرائط جوجل، وروابط التقييمات تفتح جوجل. عند تفاعلك معها تسري شروط خصوصية جوجل.",
  },
  "p.privacy.4h": { en: "Your data, your call", ar: "بياناتك وقرارك" },
  "p.privacy.4": {
    en: "Want your enquiry details removed? Call or WhatsApp the shop and we will delete them. Enquiries are kept only as long as needed to complete the request.",
    ar: "تريد حذف بيانات طلبك؟ اتصل أو راسلنا على واتساب وسنحذفها. تُحفظ الطلبات فقط للمدة اللازمة لإتمامها.",
  },
  "p.privacy.5h": { en: "Contact", ar: "التواصل" },
  "p.privacy.5": {
    en: "For any privacy question, call +974 5514 8736, WhatsApp the same number, or email manager@winnertyre.com.",
    ar: "لأي سؤال يتعلق بالخصوصية: اتصل على ٥٥١٤٨٧٣٦ ٩٧٤+ أو راسل نفس الرقم على واتساب أو راسلنا على manager@winnertyre.com.",
  },
  "p.terms.h1": { en: "Terms & Conditions", ar: "الشروط والأحكام" },
  "p.terms.1h": { en: "Quotes and availability", ar: "عروض الأسعار والتوفر" },
  "p.terms.1": {
    en: "Prices quoted by phone, WhatsApp or the enquiry form are based on the size and brand you send and are valid while stock lasts. The final invoice is confirmed at the workshop before any work begins.",
    ar: "تستند الأسعار المقدمة هاتفيًا أو عبر واتساب أو نموذج الطلب إلى المقاس والعلامة المرسلَين وتسري ما دام المخزون متاحًا. تُعتمد الفاتورة النهائية في الورشة قبل بدء أي عمل.",
  },
  "p.terms.2h": { en: "Repairs", ar: "الإصلاحات" },
  "p.terms.2": {
    en: "Puncture repairs depend on the position and size of the damage. Where a repair is not safe, we will say so and quote a replacement instead — we do not repair a tyre we would not drive on.",
    ar: "يعتمد إصلاح الثقوب على موقع الضرر وحجمه. وإذا لم يكن الإصلاح آمنًا سنخبرك ونعرض بديلًا — فنحن لا نصلح إطارًا لا نثق به لسيارتنا.",
  },
  "p.terms.3h": { en: "Warranty", ar: "الضمان" },
  "p.terms.3": {
    en: "New tyres carry the manufacturer’s warranty. Service workmanship is guaranteed by the workshop — keep your invoice and raise any issue with us directly.",
    ar: "الإطارات الجديدة مشمولة بضمان الشركة المصنعة. وضمان حرفية الخدمة من الورشة — احتفظ بفاتورتك وتواصل معنا مباشرة لأي ملاحظة.",
  },
  "p.terms.4h": { en: "Website content", ar: "محتوى الموقع" },
  "p.terms.4": {
    en: "This site presents the shop’s services and genuine Google reviews for information only. Imagery is representative until replaced with the owner’s own workshop photographs.",
    ar: "يعرض هذا الموقع خدمات المحل ومراجعات جوجل الحقيقية للعلم فقط. الصور تمثيلية إلى حين استبدالها بصور الورشة الحقيقية.",
  },
};

interface LangCtx {
  lang: Lang;
  isRTL: boolean;
  setLang: (l: Lang) => void;
  toggle: () => void;
  t: (key: string) => string;
}

const Ctx = createContext<LangCtx | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    const saved = typeof window !== "undefined" ? window.localStorage.getItem("wtt-lang") : null;
    return saved === "ar" ? "ar" : "en";
  });

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
    window.localStorage.setItem("wtt-lang", lang);
  }, [lang]);

  const setLang = (l: Lang) => setLangState(l);
  const toggle = () => setLangState((p) => (p === "en" ? "ar" : "en"));
  const t = (key: string) => DICT[key]?.[lang] ?? key;

  return (
    <Ctx.Provider value={{ lang, isRTL: lang === "ar", setLang, toggle, t }}>
      {children}
    </Ctx.Provider>
  );
}

export function useLang(): LangCtx {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useLang must be used inside LanguageProvider");
  return ctx;
}

// Field pickers for bilingual data coming from the API (name_en / name_ar …).
export function pick(lang: Lang, en: string, ar: string): string {
  return lang === "ar" ? ar || en : en;
}
