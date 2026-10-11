"""Canonical site content — the single source used by seed.py and the /api/content fallback.

Facts are verified against the shop's Google Business Profile (share.google/m4PVVpn9qT9WdhmrT):
Winner Tyre Trading, 26 Al Kassarat St, Doha (Ain Khaled, Al Rayyan) — 24/7, 4.8★ (19 reviews).
Reviews are quoted verbatim from that profile; no names are shown because Google does not
expose them in the data we can verify. Brands are "sourced", not "authorised dealership".
"""

SEED_BUSINESS: dict = {
    "name_en": "Winner Tyre Trading",
    "name_ar": "وينر تاير تريدينج",
    "phone": "+974 5514 8736",
    "phone_href": "+97455148736",
    "whatsapp": "97455148736",
    "email": "manager@winnertyre.com",
    "address_en": "26 Al Kassarat St, Doha, Qatar",
    "address_ar": "شارع الكسارات ٢٦، الدوحة، قطر",
    "area_en": "Ain Khaled, Al Rayyan",
    "area_ar": "عين خالد، الريان",
    "hours_en": "Open 24 hours, 7 days a week",
    "hours_ar": "مفتوح ٢٤ ساعة، ٧ أيام في الأسبوع",
    "maps_url": "https://www.google.com/maps/search/?api=1&query=25.190888,51.435371",
    "maps_embed": "https://www.google.com/maps?q=25.190888,51.435371&z=15&output=embed",
    "gbp_url": "https://share.google/m4PVVpn9qT9WdhmrT",
    "rating": 4.8,
    "review_count": 19,
}

_SEED_SERVICES: list[dict] = [
    {
        "slug": "tyre-replacement",
        "name_en": "Tyre Replacement & Fitting",
        "name_ar": "بيع الإطارات وتركيبها",
        "desc_en": "Fresh tyres from leading global brands, supplied and fitted while you wait — day or night.",
        "desc_ar": "إطارات جديدة من أبرز العلامات العالمية، مع التوريد والتركيب أثناء انتظارك — ليلًا ونهارًا.",
        "image": "https://images.unsplash.com/photo-1571335746824-742511d49bce?auto=format&fit=crop&w=1200&q=80",
    },
    {
        "slug": "puncture-repair",
        "name_ar": "إصلاح ثقوب الإطارات",
        "name_en": "Puncture Repair",
        "desc_en": "Proper repairs, judged on where and how big the damage is — we check the tyre inside and out first.",
        "desc_ar": "إصلاح متقن بحسب موقع الضرر وحجمه — نفحص الإطار من الداخل والخارج قبل ذلك.",
        "image": "https://images.unsplash.com/photo-1702146713922-613313be011d?auto=format&fit=crop&w=1200&q=80",
    },
    {
        "slug": "balancing-rotation",
        "name_en": "Wheel Balancing & Rotation",
        "name_ar": "موازنة العجلات وتدويرها",
        "desc_en": "Computerised balancing and scheduled rotation for even tread wear and a smooth, quiet ride.",
        "desc_ar": "موازنة إلكترونية دقيقة وتدوير مجدول لتآكل متوازن للمداس وقيادة سلسة وهادئة.",
        "image": "https://images.unsplash.com/photo-1676018366904-c083ed678e60?auto=format&fit=crop&w=1200&q=80",
    },
    {
        "slug": "oil-change",
        "name_en": "Oil & Filter Change",
        "name_ar": "تغيير الزيت والفلتر",
        "desc_en": "Engine oil and filter changes with trusted products, for all the popular makes on Doha's roads.",
        "desc_ar": "تغيير زيت المحرك والفلتر بمنتجات موثوقة لجميع الماركات الشائعة على طرقات الدوحة.",
        "image": "https://images.unsplash.com/photo-1643701079732-3b1c7a797e3d?auto=format&fit=crop&w=1200&q=80",
    },
    {
        "slug": "brake-pads",
        "name_en": "Brake Pad Replacement",
        "name_ar": "تغيير فحمات الفرامل",
        "desc_en": "Brake pad inspection and replacement that keeps stopping distances where they should be.",
        "desc_ar": "فحص وتغيير فحمات الفرامل للحفاظ على مسافة توقف آمنة في كل الأحوال.",
        "image": "https://images.unsplash.com/photo-1542377281-73d08e3a10aa?auto=format&fit=crop&w=1200&q=80",
    },
    {
        "slug": "parts-accessories",
        "name_en": "Car Parts & Accessories",
        "name_ar": "قطع غيار وإكسسوارات",
        "desc_en": "Everyday parts and accessories for popular sedans and SUVs — ask us for the piece you need.",
        "desc_ar": "قطع غيار وإكسسوارات يومية لأشهر سيارات السيدان والدفع الرباعي — اسألنا عن القطعة التي تحتاجها.",
        "image": "https://images.unsplash.com/photo-1527266258038-6ae3e089a609?auto=format&fit=crop&w=1200&q=80",
    },
    {
        "slug": "24hour-service",
        "name_en": "24-Hour Service",
        "name_ar": "خدمة على مدار الساعة",
        "desc_en": "The workshop never closes — late-night blowouts and early-morning fleets get the same bench.",
        "desc_ar": "الورشة لا تغلق أبًا — البثور الليلية والأساطيل الصباحية على نفس المنصة.",
        "image": "https://images.unsplash.com/photo-1727893119356-1702fe921cf9?auto=format&fit=crop&w=1200&q=80",
    },
]
SEED_SERVICES: list[dict] = [
    {k: item[k] for k in ("slug", "name_en", "name_ar", "desc_en", "desc_ar", "image")}
    for item in _SEED_SERVICES
]

SEED_BRANDS: list[dict] = [
    {
        "name": "Michelin",
        "origin_en": "France",
        "origin_ar": "فرنسا",
        "tier_en": "Ultra Premium",
        "tier_ar": "فائقة الفخامة",
        "desc_en": "Pilot Sport and Primacy lines — grip and high-heat resilience for Gulf roads.",
        "desc_ar": "سلسلتا Pilot Sport و Primacy — ثبات ممتاز وقدرة على تحمل حرارة الخليج.",
    },
    {
        "name": "Bridgestone",
        "origin_en": "Japan",
        "origin_ar": "اليابان",
        "tier_en": "Premium",
        "tier_ar": "متميزة",
        "desc_en": "Potenza and Turanza — engineered for durability on desert asphalt.",
        "desc_ar": "Potenza و Turanza — متانة عالية وتحمّل ممتاز لأسفلت الصحراء.",
    },
    {
        "name": "Pirelli",
        "origin_en": "Italy",
        "origin_ar": "إيطاليا",
        "tier_en": "High Performance",
        "tier_ar": "أداء عالٍ",
        "desc_en": "P Zero and Scorpion — for sports cars, luxury sedans and premium SUVs.",
        "desc_ar": "P Zero و Scorpion — للسيارات الرياضية والسيدات الفاخرة و SUV.",
    },
    {
        "name": "Continental",
        "origin_en": "Germany",
        "origin_ar": "ألمانيا",
        "tier_en": "Premium German",
        "tier_ar": "ألمانية متميزة",
        "desc_en": "SportContact and UltraContact — precise braking with low road noise.",
        "desc_ar": "SportContact و UltraContact — فرملة دقيقة وضجيج منخفض على الطريق.",
    },
    {
        "name": "Hankook",
        "origin_en": "South Korea",
        "origin_ar": "كوريا الجنوبية",
        "tier_en": "Performance",
        "tier_ar": "أدائية",
        "desc_en": "Ventus and Dynapro — strong wet grip and long tread life for daily Doha driving.",
        "desc_ar": "Ventus و Dynapro — ثبات ممتاز على المبلل وعمر مداس طويل للقيادة اليومية في الدوحة.",
    },
    {
        "name": "Toyo",
        "origin_en": "Japan",
        "origin_ar": "اليابان",
        "tier_en": "Performance",
        "tier_ar": "أدائية",
        "desc_en": "Proxes and Open Country — road and off-road ranges built to take real heat.",
        "desc_ar": "Proxes و Open Country — فئات للطرق والوعرة مصممة لتحمّل الحرارة العالية.",
    },
    {
        "name": "Falken",
        "origin_en": "Japan",
        "origin_ar": "اليابان",
        "tier_en": "Value Performance",
        "tier_ar": "أداء بقيمة",
        "desc_en": "Azenis and Wildpeak — sporty handling at a sensible price.",
        "desc_ar": "Azenis و Wildpeak — تحكم رياضي بسعر معقول.",
    },
    {
        "name": "BFGoodrich",
        "origin_en": "USA",
        "origin_ar": "الولايات المتحدة",
        "tier_en": "All-Terrain",
        "tier_ar": "لجميع التضاريس",
        "desc_en": "All-Terrain T/A and Advantage — the desert and dune-run favourite.",
        "desc_ar": "All-Terrain T/A و Advantage — الخيار المفضل للصحراء وطلعات الكثبان.",
    },
]

SEED_REVIEWS: list[dict] = [
    {
        "rating": 5,
        "text": "Great quick shop! Super cheap comparing to other shops, tire change, tire rotation, tire balancing, change oil, break pads and many more! Look for Charlie by the way if you want an English speaking person and he is very accommodating to my needs, its been 3 years since i 1st went to this shop and i will keep on coming back here..",
        "date_text": "April 2024",
        "source": "Google",
    },
    {
        "rating": 5,
        "text": "Mr. Mohamed Jassim and Mr. Cherly are excellent in customer service. They make sure the client knows what he is purchasing. Thank you so much to both of them. And they are good assets of the company.",
        "date_text": "October 2023",
        "source": "Google",
    },
    {
        "rating": 5,
        "text": "This is Awesome Garage! Good workmanship & reasonable rate… Look for Mr. Charlie - Philippines the Chief Mechanic",
        "date_text": "September 2023",
        "source": "Google",
    },
    {
        "rating": 5,
        "text": "Excellent services that promotes client satisfaction..",
        "date_text": "February 2024",
        "source": "Google",
    },
    {
        "rating": 5,
        "text": "Loe price good service thanks",
        "date_text": "January 2024",
        "source": "Google",
    },
    {
        "rating": 5,
        "text": "Excellent and you can trust.",
        "date_text": "October 2023",
        "source": "Google",
    },
    {
        "rating": 5,
        "text": "Good service. Need to expand your space to make it bigger",
        "date_text": "October 2023",
        "source": "Google",
    },
]

SEED_FAQS: list[dict] = [
    {
        "q_en": "Are you really open 24 hours?",
        "q_ar": "هل تعملون فعلاً على مدار ٢٤ ساعة؟",
        "a_en": "Yes — the workshop operates 24 hours a day, 7 days a week, Friday included. Night punctures and early fleets are routine for us.",
        "a_ar": "نعم — الورشة تعمل ٢٤ ساعة طوال أيام الأسبوع، بما ذلك يوم الجمعة. حالات الليل والأساطيل الصباحية أعتادتها لدينا.",
    },
    {
        "q_en": "How do I find my tyre size?",
        "q_ar": "كيف أعرف مقاس إطار سيارتي؟",
        "a_en": "Read the sidewall: a code like 205/55 R16 — 205 is the width in mm, 55 the aspect ratio, R16 the rim diameter. Send it through the enquiry tool or WhatsApp and we will quote it.",
        "a_ar": "انظر إلى جانب الإطار: رمز مثل 205/55 R16 — العرض بالمليمتر، ثم نسبة الارتفاع، ثم قطر الجنط. أرسله عبر نموذج الطلب أو واتساب وسنرد عليك بالسعر.",
    },
    {
        "q_en": "Which tyre brands do you have?",
        "q_ar": "ما العلامات المتوفرة لديكم؟",
        "a_en": "We regularly source Michelin, Bridgestone, Pirelli, Continental, Yokohama, Dunlop, Kumho, Nexen and others. Stock varies by size — call or message us to confirm yours today.",
        "a_ar": "نوفر بانتظام ميشلان وبريدجستون وبيريللي وكونتيننتال ويوكوهاما ودونلوب وكومو ونيكسين وغيرها. التوفر يختلف حسب المقاس — اتصل أو راسلنا للتأكد اليوم.",
    },
    {
        "q_en": "How much do tyres cost in Qatar?",
        "q_ar": "كم سعر الإطارات في قطر؟",
        "a_en": "It depends on size and brand. Send your size and preferred brand — we reply the same day with a price that includes fitting.",
        "a_ar": "يعتمد السعر على المقاس والعلامة. أرسل مقاسك والعلامة المفضلة — سنرد في نفس اليوم بسعر يشمل التركيب.",
    },
    {
        "q_en": "Can you repair a puncture?",
        "q_ar": "هل يمكنكم إصلاح الثقب؟",
        "a_en": "Often, yes — it depends on where and how big the damage is. We inspect the tyre inside and out before advising a repair or a replacement.",
        "a_ar": "غالبًا نعم — حسب موقع الضرر وحجمه. نفحص الإطار من الداخل والخارج قبل أن ننصحك بالإصلاح أو الاستبدال.",
    },
    {
        "q_en": "Where exactly are you located?",
        "q_ar": "أين موقعكم بالتحديد؟",
        "a_en": "26 Al Kassarat Street, Doha (Ain Khaled, Al Rayyan). Tap Directions anywhere on this site for Google Maps navigation straight to the gate.",
        "a_ar": "شارع الكسارات ٢٦، الدوحة (عين خالد، الريان). اضغط على «الاتجاهات» في أي مكان بالموقع للوصول عبر خرائط جوجل.",
    },
]
