const products = [
    {
        id: 1,
        name: "كاسة حجامة بلف أخضر",
        desc: "مقاسات من 00 حتى 06 — خامة متينة، كفالة ضد التنفيس",
        price: 2,
        image: "images/p72.jpg",
        cat: "كاسات"
    },
    {
        id: 2,
        name: "كاسة حجامة بلف أصفر",
        desc: "مقاسات من 0 حتى 06 — خامة متينة، كفالة ضد التنفيس",
        price: 2,
        image: "images/p73.jpg",
        cat: "كاسات"
    },
    {
        id: 3,
        name: "طقم 12 كاسة + مقبض",
        desc: "12 كاسة حجامة متنوعة المقاسات مع مقبض معدني",
        price: 25,
        image: "images/p66.jpg",
        cat: "كاسات"
    },
    {
        id: 4,
        name: "طقم حجامة يدوي",
        desc: "طقم كاسات حجامة يدوي مع مضخة",
        price: 18,
        image: "images/p67.jpg",
        cat: "كاسات"
    },
    {
        id: 5,
        name: "جهاز إسلامي 6 كاسات",
        desc: "جهاز حجامة إسلامي مع 6 كاسات ومقبض",
        price: 20,
        image: "images/p5.jpg",
        cat: "كاسات"
    },
    {
        id: 6,
        name: "طقم 5 كاسات حجم 1",
        desc: "5 كاسات حجامة حجم رقم 1",
        price: 12,
        image: "images/p65.jpg",
        cat: "كاسات"
    },
    {
        id: 7,
        name: "كرتونة 500 كاسة",
        desc: "500 كاسة حجامة من نفس الحجم — مقسمة لـ5 كراتين",
        price: 175,
        image: "images/p77.jpg",
        cat: "كاسات"
    },
    {
        id: 8,
        name: "مقابض متينة",
        desc: "مقابض بأشكال وأحجام مختلفة لتناسب جميع كاسات الحجامة",
        price: 8,
        image: "images/p83.jpg",
        cat: "كاسات"
    },
    {
        id: 9,
        name: "جهاز Yxabs 0.5",
        desc: "جهاز حجامة إلكتروني، تحكم أفضل بالشفط، استخدام آمن",
        price: 35,
        image: "images/p18.jpg",
        cat: "اجهزة"
    },
    {
        id: 10,
        name: "جهاز Yxabs 0.6",
        desc: "جهاز حجامة إلكتروني، تحكم أفضل بالشفط، استخدام آمن",
        price: 40,
        image: "images/p28.jpg",
        cat: "اجهزة"
    },
    {
        id: 11,
        name: "جهاز حجامة إلكتروني",
        desc: "جهاز حجامة إلكتروني يعمل بالشحن بعدة سرعات",
        price: 45,
        image: "images/p6.jpg",
        cat: "اجهزة"
    },
    {
        id: 12,
        name: "جهاز كهربائي بالشحن",
        desc: "جهاز حجامة كهربائي يعمل بالشحن",
        price: 40,
        image: "images/p10.jpg",
        cat: "اجهزة"
    },
    {
        id: 13,
        name: "جهاز كهربائي (موديل آخر)",
        desc: "جهاز حجامة كهربائي بالشحن – موديل آخر",
        price: 45,
        image: "images/p9.jpg",
        cat: "اجهزة"
    },
    {
        id: 14,
        name: "جهاز كهربائي محمول",
        desc: "جهاز حجامة كهربائي محمول بالشحن بعدة سرعات",
        price: 50,
        image: "images/p8.jpg",
        cat: "اجهزة"
    },
    {
        id: 15,
        name: "جهاز فحص السكري",
        desc: "جهاز فحص سكري مع 25 شريحة و 25 إبرة",
        price: 15,
        image: "images/p12.jpg",
        cat: "اجهزة"
    },
    {
        id: 16,
        name: "جهاز ضغط إلكتروني",
        desc: "جهاز قياس ضغط الدم إلكتروني",
        price: 25,
        image: "images/p13.jpg",
        cat: "اجهزة"
    },
    {
        id: 17,
        name: "قلم وخز ثلاثي",
        desc: "قلم وخز للحجامة - 3 رؤوس",
        price: 8,
        image: "images/p4.jpg",
        cat: "وخز"
    },
    {
        id: 18,
        name: "قلم وخز رباعي",
        desc: "قلم وخز للحجامة - 4 رؤوس",
        price: 10,
        image: "images/p4.jpg",
        cat: "وخز"
    },
    {
        id: 19,
        name: "قلم وخز خماسي",
        desc: "قلم وخز للحجامة - 5 رؤوس",
        price: 12,
        image: "images/p4.jpg",
        cat: "وخز"
    },
    {
        id: 20,
        name: "إبر وخز 200 حبة",
        desc: "200 إبرة للقلم الرباعي والخماسي",
        price: 5,
        image: "images/p2.jpg",
        cat: "وخز"
    },
    {
        id: 21,
        name: "إبر وخز 50 حبة",
        desc: "50 إبرة للأقلام الثلاثية",
        price: 3,
        image: "images/p3.jpg",
        cat: "وخز"
    },
    {
        id: 22,
        name: "مشارط طبية 100 حبة",
        desc: "100 مشرط طبي نمرة 11",
        price: 8,
        image: "images/p80.jpg",
        cat: "مستهلكات"
    },
    {
        id: 23,
        name: "شاش طبي",
        desc: "شاش طبي معقم",
        price: 2,
        image: "images/p14.jpg",
        cat: "مستهلكات"
    },
    {
        id: 24,
        name: "قطن طبي",
        desc: "قطن طبي ناعم وامتصاصي للعناية بعد الجلسة",
        price: 1.5,
        image: "images/p68.jpg",
        cat: "مستهلكات"
    },
    {
        id: 25,
        name: "لاصق طبي",
        desc: "لاصق طبي للشاش",
        price: 1.5,
        image: "images/p78.jpg",
        cat: "مستهلكات"
    },
    {
        id: 26,
        name: "لاصقات طبية 30 حبة",
        desc: "10سم×10سم مع شاش معقم - 30 لاصقة",
        price: 3.5,
        image: "images/p79.jpg",
        cat: "مستهلكات"
    },
    {
        id: 27,
        name: "قفازات نايتريل",
        desc: "خالية من اللاتكس، للحماية الكاملة أثناء الجلسة",
        price: 3,
        image: "images/p69.jpg",
        cat: "مستهلكات"
    },
    {
        id: 28,
        name: "قفازات (نوع آخر)",
        desc: "قفازات طبية للفحص",
        price: 3,
        image: "images/p71.jpg",
        cat: "مستهلكات"
    },
    {
        id: 29,
        name: "Bed roll غطاء سرير",
        desc: "غطاء سرير طبي للجلسات",
        price: 5,
        image: "images/p1.jpg",
        cat: "مستهلكات"
    },
    {
        id: 30,
        name: "شمع الهوبي",
        desc: "شمع هوبي للحجامة",
        price: 5,
        image: "images/p15.jpg",
        cat: "مستهلكات"
    },
    {
        id: 31,
        name: "كحول %76 بخاخ",
        desc: "كحول طبي %76 للتعقيم - بخاخ جاهز",
        price: 3,
        image: "images/p74.jpg",
        cat: "مطهرات"
    },
    {
        id: 32,
        name: "كحول %99.9 - 5 لتر",
        desc: "كحول طبي %99.9 خاص بالحجامة النارية",
        price: 15,
        image: "images/p75.jpg",
        cat: "مطهرات"
    },
    {
        id: 33,
        name: "كحول %99.9 - نصف لتر",
        desc: "كحول طبي %99.9 خاص بالحجامة النارية",
        price: 4,
        image: "images/p76.jpg",
        cat: "مطهرات"
    },
    {
        id: 34,
        name: "مطهر يود",
        desc: "مطهر يود طبي للتعقيم",
        price: 3,
        image: "images/p81.jpg",
        cat: "مطهرات"
    }
];
