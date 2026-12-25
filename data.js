/* ============================================================
   ✏️ فهرست درس‌ها و فایل‌ها — هر روز فقط همین فایل را ویرایش کنید

   هر درس یک «شناسه» (id) دارد که کنار عنوانش نوشته شده است.
   برای اضافه کردن فایل جدید:
   ۱) فایل HTML را در مخزن آپلود کنید (نام انگلیسی، بدون فاصله و پرانتز)
   ۲) به انتهای items همان کتاب (قبل از  ] ) یک خط اضافه کنید:

     { lesson:"2-3", type:"tamrin", title:"عنوان تمرین", href:"نام-فایل.html" },
     { lesson:"2-3", type:"film",   title:"عنوان فیلم",  href:"نام-فایل.html" },

   - lesson  = شناسهٔ درس (مثلاً "2-3" یعنی فصل ۲، سومین درس؛ در علوم و مطالعات همان شمارهٔ درس کتاب)
   - type    = "tamrin" برای تمرین، "film" برای فیلم آموزشی
   - اگر lesson را ننویسید، فایل در بخش «سایر» می‌آید.
   - بین خط‌ها کاما بگذارید. گیومه و ویرگول را انگلیسی بنویسید.
   - حروف بزرگ و کوچک در نام فایل مهم است (Math_list.html با math_list.html فرق دارد).
   ============================================================ */
const SUBJECTS = [

  /* ───────────── ریاضی ───────────── */
  {
    name: "ریاضی", icon: "➗", color: "#e53935", desc: "عدد، کسر، هندسه و آمار",
    chapters: [
      { title: "فصل ۱: عدد و الگوهای عددی", lessons: [
        { id: "1-1", title: "الگوهای عددی" },
        { id: "1-2", title: "یادآوری عددنویسی" },
        { id: "1-3", title: "بخش‌پذیری" },
        { id: "1-4", title: "معرّفی اعداد صحیح" },
        { id: "1-5", title: "مرور فصل" },
      ]},
      { title: "فصل ۲: کسر", lessons: [
        { id: "2-1", title: "جمع و تفریق کسرها" },
        { id: "2-2", title: "ضرب کسرها" },
        { id: "2-3", title: "تقسیم کسرها" },
        { id: "2-4", title: "محاسبات با کسر" },
        { id: "2-5", title: "مرور فصل" },
      ]},
      { title: "فصل ۳: اعداد اعشاری", lessons: [
        { id: "3-1", title: "یادآوری" },
        { id: "3-2", title: "یادآوری ضرب و تقسیم" },
        { id: "3-3", title: "تقسیم عدد اعشاری بر عدد طبیعی" },
        { id: "3-4", title: "تقسیم یک عدد بر عدد اعشاری" },
        { id: "3-5", title: "مرور فصل" },
      ]},
      { title: "فصل ۴: تقارن و مختصات", lessons: [
        { id: "4-1", title: "مرکز تقارن و تقارن مرکزی" },
        { id: "4-2", title: "دوران" },
        { id: "4-3", title: "محورهای مختصات" },
        { id: "4-4", title: "تقارن و مختصات" },
        { id: "4-5", title: "مرور فصل" },
      ]},
      { title: "فصل ۵: اندازه‌گیری", lessons: [
        { id: "5-1", title: "طول و سطح" },
        { id: "5-2", title: "حجم و جرم" },
        { id: "5-3", title: "مساحت دایره" },
        { id: "5-4", title: "خط و زاویه" },
        { id: "5-5", title: "مرور فصل" },
      ]},
      { title: "فصل ۶: تناسب و درصد", lessons: [
        { id: "6-1", title: "کسر، نسبت و تناسب" },
        { id: "6-2", title: "درصد" },
        { id: "6-3", title: "کاربرد درصد در محاسبات مالی" },
        { id: "6-4", title: "کاربرد درصد در آمار و احتمال" },
        { id: "6-5", title: "مرور فصل" },
      ]},
      { title: "فصل ۷: تقریب", lessons: [
        { id: "7-1", title: "تقریب" },
        { id: "7-2", title: "اندازه‌گیری و محاسبات تقریبی" },
        { id: "7-3", title: "مرور فصل" },
      ]},
    ],
    items: [
      { type: "tamrin", title: "فهرست تمرین‌های ریاضی", href: "Math_list.html" },
      { type: "tamrin", title: "تمرین کسر", href: "kasr.html" },
      { type: "tamrin", title: "آزمون ریاضی ششم (فصل ۱ و ۲)", href: "azmoon-riazi-1.html" },
      { type: "film",   title: "موشن‌گرافی کسرهای نابرابر", href: "moshn-kasr.html" },

      // ── فصل ۱ – درس ۱: الگوهای عددی
      { lesson: "1-1", type: "tamrin", title: "کاربرگ الگوهای عددی و شکلی", href: "riazi-alguhay-adadi-karbarg.html" },
      { lesson: "1-1", type: "tamrin", title: "دفتر کار الگوهای عددی و هندسی (آسان)", href: "riazi-daftarkar-alguhay-asan.html" },
      { lesson: "1-1", type: "tamrin", title: "دفتر کار الگوهای عددی و هندسی (۱)", href: "riazi-daftarkar-alguhay-1.html" },
      { lesson: "1-1", type: "tamrin", title: "الگوهای عددی، زوج و فرد، مضرب‌ها", href: "riazi-ta-safhe5.html" },
      { lesson: "1-1", type: "tamrin", title: "تونل‌های زوج و فرد", href: "riazi-zoj-fard-tunel.html" },
      // ── فصل ۱ – درس ۲: یادآوری عددنویسی
      { lesson: "1-2", type: "tamrin", title: "عددنویسی با حروف و جدول ارزش مکانی", href: "riazi-adadnevisi-a.html" },
      { lesson: "1-2", type: "tamrin", title: "عددنویسی و ارزش مکانی (تا ۹ رقم)", href: "riazi-adadnevisi-b.html" },
      // ── فصل ۱ – درس ۳: بخش‌پذیری
      { lesson: "1-3", type: "tamrin", title: "بخش‌پذیری بر ۲ و ۵ (الف)", href: "riazi-bakhshpaziri-2-5-a.html" },
      { lesson: "1-3", type: "tamrin", title: "بخش‌پذیری بر ۲ و ۵ (ب)", href: "riazi-bakhshpaziri-2-5-b.html" },
      { lesson: "1-3", type: "tamrin", title: "بخش‌پذیری بر ۳ و ۹", href: "riazi-bakhshpaziri-3-9.html" },
      { lesson: "1-3", type: "tamrin", title: "بخش‌پذیری (۲، ۵، ۳، ۶، ۹) و عددهای صحیح", href: "riazi-bakhshpaziri-adad-sahih.html" },
      // ── فصل ۱ – درس ۴: عددهای صحیح
      { lesson: "1-4", type: "tamrin", title: "آزمون عددهای صحیح", href: "riazi-adad-sahih.html" },
      // ── فصل ۱ – مرور فصل
      { lesson: "1-5", type: "tamrin", title: "آزمون کلی ریاضی", href: "riazi-fasl1.html" },
      { lesson: "1-5", type: "tamrin", title: "آزمون کلی دوم ریاضی", href: "riazi-fasl1-dovom.html" },
      // ── فصل ۲ – درس ۱: جمع و تفریق کسرها
      { lesson: "2-1", type: "tamrin", title: "آزمون جمع و تفریق کسرها", href: "riazi-jam-tafriq-kasr.html" },
      // ── فصل ۳: اعداد اعشاری
      { lesson: "3-1", type: "tamrin", title: "آزمون اعداد اعشاری (صفحات ۴۴ تا ۴۷)", href: "riazi6-fasl3-ashari-marhale-v7.html" },
      { lesson: "3-2", type: "tamrin", title: "آزمون اول ضرب و تقسیم اعشاری (صفحات ۴۸ تا ۵۱)", href: "riazi6-fasl3-zarb-taghsim-ashari.html" },
      { lesson: "3-2", type: "tamrin", title: "آزمون دوم ضرب و تقسیم اعشاری (صفحات ۴۸ تا ۵۱)", href: "riazi6-fasl3-zarb-taghsim-ashari-2.html" },
      { lesson: "3-3", type: "tamrin", title: "آزمون اول تقسیم اعشاری بر طبیعی (صفحات ۵۲ تا ۵۵)", href: "riazi6-fasl3-taghsim-ashari-bar-tabiee-1.html" },
      { lesson: "3-3", type: "tamrin", title: "آزمون دوم تقسیم اعشاری بر طبیعی (صفحات ۵۲ تا ۵۵)", href: "riazi6-fasl3-taghsim-ashari-bar-tabiee-2.html" },
      { lesson: "3-4", type: "tamrin", title: "آزمون اول تقسیم بر عدد اعشاری (صفحات ۵۶ تا ۵۹)", href: "riazi6-fasl3-taghsim-bar-ashari-1.html" },
      { lesson: "3-4", type: "tamrin", title: "آزمون دوم تقسیم بر عدد اعشاری (صفحات ۵۶ تا ۵۹)", href: "riazi6-fasl3-taghsim-bar-ashari-2.html" },
      // ── سایر
      { type: "tamrin", title: "آزمون جامع ریاضی (عدد، بخش‌پذیری، صحیح، کسر)", href: "riazi-azmoon-jame.html" },
    ]
  },

  /* ───────────── فارسی ───────────── */
  {
    name: "فارسی", icon: "📖", color: "#8e24aa", desc: "بخوانیم، بنویسیم، نگارش",
    chapters: [
      { title: "فصل ۱: آفرینش", lessons: [
        { id: "1", title: "درس ۱: معرفتِ آفریدگار", sub: "حکایت: محبّت" },
        { id: "2", title: "درس ۲: پنجره‌های شناخت", sub: "بخوان و حفظ کن: ای مادر عزیز · بخوان و بیندیش: هُدهُد" },
      ]},
      { title: "فصل ۲: دانایی و هوشیاری", lessons: [
        { id: "3", title: "درس ۳: هوشیاری", sub: "بخوان و حفظ کن: سخن" },
        { id: "4", title: "درس ۴: داستان من و شما", sub: "حکایت: علم و عمل" },
        { id: "5", title: "درس ۵: هفت‌خانِ رستم", sub: "بخوان و بیندیش: دوستانِ همدل" },
      ]},
      { title: "فصل ۳: ایران من", lessons: [
        { id: "6", title: "درس ۶: ای وطن", sub: "حکایت: انواع مردم" },
        { id: "7", title: "درس ۷: درس آزاد (فرهنگِ بومی ۱)", sub: "بخوان و حفظ کن: همه از خاکِ پاکِ ایرانیم" },
        { id: "8", title: "درس ۸: دریاقُلی", sub: "بخوان و بیندیش: تندگویان" },
      ]},
      { title: "فصل ۴: نام‌آوران", lessons: [
        { id: "9",  title: "درس ۹: رنج‌هایی کشیده‌ام که مپرس", sub: "بخوان و حفظ کن: باران" },
        { id: "10", title: "درس ۱۰: عطّار و جلال‌الدّین محمّد", sub: "حکایت: درختِ علم" },
        { id: "11", title: "درس ۱۱: شهدا خورشیدند", sub: "بخوان و بیندیش: بوعلی و بهمنیار" },
      ]},
      { title: "فصل ۵: راهِ زندگی", lessons: [
        { id: "12", title: "درس ۱۲: دوستی / مشاوره", sub: "بخوان و حفظ کن: شیرِ خدا" },
        { id: "13", title: "درس ۱۳: درس آزاد (فرهنگِ بومی ۲)", sub: "حکایت: عمرِ گرانمایه" },
        { id: "14", title: "درس ۱۴: رازِ زندگی", sub: "بخوان و بیندیش: پیاده و سوار" },
      ]},
      { title: "فصل ۶: علم و عمل", lessons: [
        { id: "15", title: "درس ۱۵: میوه‌ی هنر", sub: "حکایت: افلاطون و مرد جاهل" },
        { id: "16", title: "درس ۱۶: آداب مطالعه", sub: "بخوان و حفظ کن: به گیتی، به از راستی، پیشه نیست" },
        { id: "17", title: "درس ۱۷: ستاره‌ی روشن", sub: "بخوان و بیندیش: آوای گنجشکان" },
      ]},
      { title: "پایانی", lessons: [
        { id: "n", title: "نیایش: خدایا، جهان پادشاهی تو راست" },
      ]},
    ],
    items: [
      { lesson: "1", type: "tamrin", title: "فارسی درس اول", href: "fasl1.html" },
      { lesson: "1", type: "tamrin", title: "معنی واژه‌ها", href: "farsi-dars1-manaye-vazhe.html" },
      { lesson: "1", type: "tamrin", title: "برگهٔ کار: آفرینش و انواع جمله", href: "farsi-dars1-barge-kar.html" },
      { lesson: "1", type: "tamrin", title: "سؤال‌های معرفت آفریدگار", href: "farsi-dars1-soalha.html" },
      { lesson: "1", type: "tamrin", title: "معنی لغات", href: "farsi-dars1-manaye-loghat.html" },
      { lesson: "1", type: "tamrin", title: "هم‌خانواده و متضاد", href: "farsi-dars1-hamkhanevade-motezad.html" },
      { lesson: "1", type: "tamrin", title: "املا (ببین و بنویس)", href: "farsi-dars1-imla.html" },
      { lesson: "2", type: "tamrin", title: "آزمون درس دوم: معنی، هم‌خانواده، متضاد، املا", href: "farsi-dars2-azmoon.html" },
      { lesson: "2", type: "tamrin", title: "آزمون نگارش و دانش زبانی (درس ۱ و ۲)", href: "farsi-anvaa-jomle-1-2.html" },
      { lesson: "2", type: "tamrin", title: "آزمون نهاد، فعل و انواع جمله", href: "farsi-nahad-fel.html" },
      { lesson: "3", type: "tamrin", title: "آزمون درس سوم: معنی، هم‌خانواده، متضاد، املا", href: "farsi-dars3-azmoon.html" },
      { lesson: "3", type: "tamrin", title: "آزمون دانش زبانی (درس ۱ تا ۳)", href: "farsi-danesh-zabani-1-3.html" },
      { lesson: "1", type: "film", title: "معرفتِ آفریدگار", href: "farsi-film-dars1.html" },
      { lesson: "2", type: "film", title: "آموزش انواع جمله، فعل و نهاد", href: "farsi-amoozesh-anvaa-jomle.html" },
    ]
  },

  /* ───────────── علوم ───────────── */
  {
    name: "علوم", icon: "🔬", color: "#2e9e4f", desc: "آزمایش و کشف دنیای اطراف",
    chapters: [
      { title: "", lessons: [
        { id: "1",  title: "۱. زنگ علوم" },
        { id: "2",  title: "۲. سرگذشت دفتر من" },
        { id: "3",  title: "۳. کارخانه‌ی کاغذسازی" },
        { id: "4",  title: "۴. سفر به اعماق زمین" },
        { id: "5",  title: "۵. زمین پویا" },
        { id: "6",  title: "۶. ورزش و نیرو (۱)" },
        { id: "7",  title: "۷. ورزش و نیرو (۲)" },
        { id: "8",  title: "۸. طرّاحی کنیم و بسازیم" },
        { id: "9",  title: "۹. سفر انرژی" },
        { id: "10", title: "۱۰. خیلی کوچک، خیلی بزرگ" },
        { id: "11", title: "۱۱. شگفتی‌های برگ" },
        { id: "12", title: "۱۲. جنگل برای کیست؟" },
        { id: "13", title: "۱۳. سالم بمانیم" },
        { id: "14", title: "۱۴. از گذشته تا آینده" },
      ]},
    ],
    items: [
      { lesson: "1", type: "tamrin", title: "شهاب‌سنگ و روش علمی", href: "olum-dars1-shahabsang.html" },
      { lesson: "2", type: "tamrin", title: "آزمون: مواد طبیعی و مصنوعی، از درخت تا کاغذ", href: "olum-dars2-azmoon.html" },
      { lesson: "2", type: "film", title: "موشن‌گرافی: از درخت تا کاغذ", href: "olum-dars2-motion.html" },
      { lesson: "1", type: "tamrin", title: "آزمون: زنگ علوم", href: "oloom6-dars1-zange-oloom.html" },
      { lesson: "2", type: "tamrin", title: "آزمون: سرگذشت دفتر من", href: "oloom6-dars2-sargozasht-daftar.html" },
      { lesson: "3", type: "tamrin", title: "آزمون: کارخانه‌ی کاغذسازی", href: "oloom6-dars3-karkhane-kaghazsazi.html" },
      { lesson: "4", type: "tamrin", title: "آزمون: سفر به اعماق زمین", href: "oloom6-dars4-safar-be-amaghe-zamin.html" },
      { lesson: "5", type: "tamrin", title: "آزمون: زمین پویا", href: "oloom6-dars5-zamine-pooya.html" },
      { lesson: "6", type: "tamrin", title: "آزمون: ورزش و نیرو (۱)", href: "oloom6-dars6-varzesh-va-niroo1.html" },
      { lesson: "7", type: "tamrin", title: "آزمون: ورزش و نیرو (۲)", href: "oloom6-dars7-varzesh-va-niroo2.html" },
      { lesson: "8", type: "tamrin", title: "آزمون: طراحی کنیم و بسازیم", href: "oloom6-dars8-tarahi-konim-va-besazim.html" },
      { lesson: "9", type: "tamrin", title: "آزمون: سفر انرژی", href: "oloom6-dars9-safare-enerzhi.html" },
      { lesson: "10", type: "tamrin", title: "آزمون: خیلی کوچک، خیلی بزرگ", href: "oloom6-dars10-kheyli-koochak-kheyli-bozorg.html" },
      { lesson: "11", type: "tamrin", title: "آزمون: شگفتی‌های برگ", href: "oloom6-dars11-shegeftihaye-barg.html" },
      { lesson: "12", type: "tamrin", title: "آزمون: جنگل برای کیست؟", href: "oloom6-dars12-jangal-baraye-kist.html" },
      { lesson: "13", type: "tamrin", title: "آزمون: سالم بمانیم", href: "oloom6-dars13-salem-bemanim.html" },
      { lesson: "14", type: "tamrin", title: "آزمون: از گذشته تا آینده", href: "oloom6-dars14-az-gozashte-ta-ayande.html" },
    ]
  },

  /* ───────────── مطالعات اجتماعی ───────────── */
  {
    name: "مطالعات", icon: "🌍", color: "#fb8c00", desc: "مطالعات اجتماعی",
    chapters: [
      { title: "فصل ۱: دوستان ما", lessons: [
        { id: "1", title: "۱. دوستی" },
        { id: "2", title: "۲. آداب دوستی" },
      ]},
      { title: "فصل ۲: تصمیم‌گیری", lessons: [
        { id: "3", title: "۳. تصمیم‌گیری چیست؟" },
        { id: "4", title: "۴. چگونه تصمیم بگیریم؟" },
      ]},
      { title: "فصل ۳: کشاورزی در ایران", lessons: [
        { id: "5", title: "۵. عوامل مؤثّر در کشاورزی" },
        { id: "6", title: "۶. محصولات کشاورزی، از تولید تا مصرف" },
      ]},
      { title: "فصل ۴: ایران و منابع انرژی", lessons: [
        { id: "7", title: "۷. طلای سیاه" },
        { id: "8", title: "۸. انرژی را بهتر مصرف کنیم" },
      ]},
      { title: "فصل ۵: پیشرفت علوم و فنون در دوره‌ی اسلامی", lessons: [
        { id: "9",  title: "۹. پیشرفت‌های علمی مسلمانان" },
        { id: "10", title: "۱۰. چه عواملی موجب گسترش علوم و فنون در دوره‌ی اسلامی شد؟" },
      ]},
      { title: "فصل ۶: سفری به اصفهان", lessons: [
        { id: "11", title: "۱۱. اصفهان، نصف جهان" },
        { id: "12", title: "۱۲. چرا فرهنگ و هنر در دوره‌ی صفویه شکوفا شد؟" },
      ]},
      { title: "فصل ۷: اوقات فراغت", lessons: [
        { id: "13", title: "۱۳. برنامه‌ی روزانه‌ی متعادل" },
        { id: "14", title: "۱۴. برنامه‌ریزی برای اوقات فراغت" },
      ]},
      { title: "فصل ۸: پوشاک ما", lessons: [
        { id: "15", title: "۱۵. انواع لباس" },
        { id: "16", title: "۱۶. لباس از تولید تا مصرف" },
      ]},
      { title: "فصل ۹: دریاهای ایران", lessons: [
        { id: "17", title: "۱۷. ویژگی‌های دریاهای ایران" },
        { id: "18", title: "۱۸. دریا، نعمت خداوندی" },
      ]},
      { title: "فصل ۱۰: ایران و همسایگان", lessons: [
        { id: "19",  title: "۱۹. همسایگان ما" },
        { id: "19b", title: "مطالعه‌ی موردی" },
      ]},
      { title: "فصل ۱۱: ایستادگی در برابر بیگانگان", lessons: [
        { id: "20", title: "۲۰. استعمار چیست؟" },
        { id: "21", title: "۲۱. مبارزه‌ی مردم ایران با استعمار" },
      ]},
      { title: "فصل ۱۲: آزادی خرّمشهر", lessons: [
        { id: "22", title: "۲۲. خرّمشهر در چنگال دشمن" },
        { id: "23", title: "۲۳. خرّمشهر در دامان میهن" },
      ]},
    ],
    items: [
      { lesson: "1", type: "tamrin", title: "آزمون: دوستی", href: "motaleat6-dars1-dousti.html" },
      { lesson: "2", type: "tamrin", title: "آزمون: آداب دوستی", href: "motaleat6-dars2-adab-dousti.html" },
      { lesson: "3", type: "tamrin", title: "آزمون: تصمیم‌گیری چیست؟", href: "motaleat6-dars3-tasmimgiri.html" },
      { lesson: "4", type: "tamrin", title: "آزمون: چگونه تصمیم بگیریم؟", href: "motaleat6-dars4-chegone-tasmim.html" },
      { lesson: "5", type: "tamrin", title: "آزمون: عوامل مؤثر در کشاورزی", href: "motaleat6-dars5-keshavarzi.html" },
      { lesson: "6", type: "tamrin", title: "آزمون: محصولات کشاورزی، از تولید تا مصرف", href: "motaleat6-dars6-mahsoulat.html" },
      { lesson: "7", type: "tamrin", title: "آزمون: طلای سیاه", href: "motaleat6-dars7-talaye-siah.html" },
      { lesson: "8", type: "tamrin", title: "آزمون: انرژی را بهتر مصرف کنیم", href: "motaleat6-dars8-energy.html" },
      { lesson: "9", type: "tamrin", title: "آزمون: پیشرفت‌های علمی مسلمانان", href: "motaleat6-dars9-islamic-science.html" },
      { lesson: "10", type: "tamrin", title: "آزمون: عوامل گسترش علوم و فنون", href: "motaleat6-dars10-science-factors.html" },
      { type: "tamrin", title: "آزمون نوبت اول مطالعات (درس‌های ۱ تا ۱۰)", href: "motaleat6-nobat1-exam.html" },
      { type: "tamrin", title: "آزمون نوبت اول مطالعات، سری دوم (درس‌های ۱ تا ۱۰)", href: "motaleat6-nobat1-exam-v2.html" },
    ]
  },

  /* ───────────── تفکر و پژوهش ───────────── */
  {
    name: "تفکر و پژوهش", icon: "💡", color: "#00a3b8", desc: "فکر کن، بپرس، پژوهش کن",
    chapters: [
      { title: "فصل ۱: انتخاب، تصمیم‌گیری و مسئولیت‌پذیری", lessons: [
        { id: "1-1", title: "دیدنی‌های سرزمین من" },
        { id: "1-2", title: "مارگیر و اژدها" },
        { id: "1-3", title: "بوی خوش مدینه" },
        { id: "1-4", title: "آفکند" },
        { id: "1-5", title: "ماه بود و رویا!" },
        { id: "1-6", title: "نارنجی‌پوش امانتدار", sub: "انتخابی" },
      ]},
      { title: "فصل ۲: پروژه‌ی پژوهشی", lessons: [
        { id: "2-1", title: "روش گردآوری اطلاعات" },
        { id: "2-2", title: "طرح پرسش پژوهشی" },
        { id: "2-3", title: "مردم‌پسندها" },
        { id: "2-4", title: "زیر ذره‌بین", sub: "انتخابی" },
        { id: "2-5", title: "از کجا بدانم؟", sub: "انتخابی" },
        { id: "2-6", title: "ارائه‌ی یافته‌های پژوهشی" },
      ]},
      { title: "فصل ۳: نظام‌مندی", lessons: [
        { id: "3-1", title: "لی‌لی حوضک" },
        { id: "3-2", title: "آخر خط" },
        { id: "3-3", title: "ما کجا هستیم؟" },
        { id: "3-4", title: "یک اتفاق عجیب", sub: "انتخابی" },
        { id: "3-5", title: "پیوستگی", sub: "انتخابی" },
        { id: "3-6", title: "پلنگ‌ها و گوزن‌ها", sub: "انتخابی" },
      ]},
      { title: "فصل ۴: هویت و ارزش", lessons: [
        { id: "4-1", title: "تپه‌ی کوچک" },
        { id: "4-2", title: "میمون‌های گران‌بها" },
        { id: "4-3", title: "شکلی دیگر" },
        { id: "4-4", title: "خرسی که می‌خواست خرس باقی بماند", sub: "انتخابی" },
        { id: "4-5", title: "پرواز کن! پرواز!", sub: "انتخابی" },
        { id: "4-6", title: "من عاقبت از این پل خواهم گذشت", sub: "انتخابی" },
        { id: "4-7", title: "کیمیاگر", sub: "انتخابی" },
      ]},
    ],
    items: [
    ]
  },

  /* ───────────── کار و فناوری ───────────── */
  {
    name: "کار و فناوری", icon: "🛠️", color: "#8d5b3f", desc: "ساختن و یادگرفتن مهارت‌ها",
    chapters: [
      { title: "بخش اول: فناوری و زندگی", lessons: [
        { id: "1-1", title: "درس ۱: فناوری و نوآوری" },
        { id: "1-2", title: "درس ۲: رایانه‌ها همه‌جا هستند" },
        { id: "1-3", title: "درس ۳: آشنایی با الگوریتم و روندنما" },
        { id: "1-4", title: "درس ۴: هوش مصنوعی به زبان ساده" },
        { id: "1-5", title: "درس ۵: برنامه‌نویسی با اسکرچ" },
      ]},
      { title: "بخش دوم: پروژه‌های فناورانه", lessons: [
        { id: "2-0", title: "ابزارهای موردنیاز در انجام پروژه‌ها و توجه به نکات ایمنی" },
        { id: "2-1", title: "پروژه‌ی ۱: موتور الکتریکی" },
        { id: "2-2", title: "پروژه‌ی ۲: پنکه‌ی دستی" },
        { id: "2-3", title: "پروژه‌ی ۳: جرثقیل الکترومغناطیسی" },
        { id: "2-4", title: "پروژه‌ی ۴: ساخت توربین بادی" },
      ]},
      { title: "بخش سوم: مهارت‌های کار و زندگی", lessons: [
        { id: "3-1",  title: "مهارت ۱: گره‌زنی" },
        { id: "3-2",  title: "مهارت ۲: دوخت" },
        { id: "3-3",  title: "مهارت ۳: آشنایی با مهارت گُل‌سازی" },
        { id: "3-4",  title: "مهارت ۴: پرورش حشرات مفید" },
        { id: "3-5",  title: "مهارت ۵: سبزی‌کاری" },
        { id: "3-6",  title: "مهارت ۶: تهیه‌ی خوراک و نوشیدنی" },
        { id: "3-7",  title: "مهارت ۷: آشنایی با صنایع شیمیایی و مهارت ساخت شمع" },
        { id: "3-8",  title: "مهارت ۸: ساخت ربات" },
        { id: "3-9",  title: "مهارت ۹: کار با مفتول" },
        { id: "3-10", title: "مهارت ۱۰: کار با چرم" },
        { id: "3-11", title: "مهارت ۱۱: ماکت‌سازی" },
        { id: "3-12", title: "مهارت ۱۲: کار با اپ اینونتور" },
        { id: "3-13", title: "مهارت ۱۳: بومی ـ محلی" },
      ]},
    ],
    items: [
    ]
  },

  /* ───────────── قرآن ───────────── */
  {
    name: "قرآن", icon: "🕌", color: "#1e88e5", desc: "روخوانی و آموزش قرآن",
    chapters: [
      { title: "", lessons: [
        { id: "1",  title: "درس ۱: وقت نماز",                sub: "سوره‌های انفال و نساء" },
        { id: "2",  title: "درس ۲: حتّی یک وجب خاک",         sub: "سوره‌های بقره و حُجُرات" },
        { id: "3",  title: "درس ۳: مؤمنان برادرند",          sub: "سوره‌ی حُجُرات" },
        { id: "4",  title: "درس ۴: ملاک برتری",              sub: "سوره‌های حُجُرات و ق" },
        { id: "5",  title: "درس ۵: گسترش آسمان",             sub: "سوره‌ی ذاریات" },
        { id: "y1", title: "یادآوری ۱" },
        { id: "6",  title: "درس ۶: همیشه در تپش",            sub: "سوره‌های ذاریات و طور" },
        { id: "7",  title: "درس ۷: نظم در آفرینش",           sub: "سوره‌ی الرَّحمن" },
        { id: "8",  title: "درس ۸: مردان پارسی",             sub: "سوره‌های الرَّحمن و واقِعه" },
        { id: "9",  title: "درس ۹: آب و آبادانی",            sub: "سوره‌های واقِعه و حَدید" },
        { id: "10", title: "درس ۱۰: تولّدی دیگر",            sub: "سوره‌ی حَدید" },
        { id: "y2", title: "یادآوری ۲" },
        { id: "11", title: "درس ۱۱: مادر فلزّات",            sub: "سوره‌های حَدید و مُجادِله" },
        { id: "12", title: "درس ۱۲: حزب الله پیروز است",     sub: "سوره‌های مُجادِله و حَشر" },
        { id: "13", title: "درس ۱۳: خدای تصویرگر",           sub: "سوره‌های حَشر و صَفّ" },
        { id: "14", title: "درس ۱۴: همه تسبیح‌گوی اویند",    sub: "سوره‌ی صَفّ" },
      ]},
    ],
    items: [
      { lesson: "1", type: "tamrin", title: "آزمون: مؤمن واقعی کیست؟ و علائم وقف", href: "quran-dars1-azmoon.html" },
      { lesson: "2", type: "tamrin", title: "آزمون: ایمان به غیب، نماز، انفاق و وفای به عهد", href: "quran-dars2-azmoon.html" },
      { lesson: "2", type: "tamrin", title: "آزمون جلسهٔ دوم: معنی کلمات و ترجمهٔ آیات", href: "quran-dars2-jalase2.html" },
      { lesson: "y1", type: "tamrin", title: "حروف ناخوانا در قرآن", href: "quran-yadavari1-harf-nakhana.html" },
      { lesson: "1", type: "tamrin", title: "آزمون معنی کلمات صفحه ۵", href: "quran-safhe5-maani-kalamat.html" },
      { lesson: "2", type: "tamrin", title: "آزمون جلسه دوم، صفحه ۱۰", href: "quran-safhe10-jalase2.html" },
      { lesson: "3", type: "tamrin", title: "آزمون معنی کلمات صفحه ۱۵", href: "quran-safhe15-kar-dar-kelas.html" },
      { lesson: "4", type: "tamrin", title: "آزمون معنی کلمات صفحه ۲۰", href: "quran-safhe20-kar-dar-kelas.html" },
      { lesson: "5", type: "tamrin", title: "آزمون معنی کلمات صفحه ۲۵", href: "quran-safhe25-kar-dar-kelas.html" },
      { lesson: "6", type: "tamrin", title: "آزمون معنی کلمات صفحه ۳۲", href: "quran-safhe32-kar-dar-kelas.html" },
      { lesson: "7", type: "tamrin", title: "آزمون معنی کلمات صفحه ۳۷", href: "quran-safhe37-kar-dar-kelas.html" },
      { lesson: "8", type: "tamrin", title: "آزمون معنی کلمات صفحه ۴۲", href: "quran-safhe42-kar-dar-kelas.html" },
      { lesson: "9", type: "tamrin", title: "آزمون معنی کلمات صفحه ۴۷", href: "quran-safhe47-kar-dar-kelas.html" },
      { lesson: "10", type: "tamrin", title: "آزمون معنی کلمات صفحه ۵۲", href: "quran-safhe52-kar-dar-kelas.html" },
      { lesson: "11", type: "tamrin", title: "آزمون معنی کلمات صفحه ۶۳", href: "quran-safhe63-kar-dar-kelas.html" },
      { lesson: "12", type: "tamrin", title: "آزمون معنی کلمات صفحه ۶۸", href: "quran-safhe68-kar-dar-kelas.html" },
      { lesson: "13", type: "tamrin", title: "آزمون معنی کلمات صفحه ۷۳", href: "quran-safhe73-kar-dar-kelas.html" },
    ]
  },
];
