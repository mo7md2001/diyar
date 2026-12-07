/* ============================================================================
   بيانات الموقع — هذا هو الملف الوحيد اللي بيتعدل
   ----------------------------------------------------------------------------
   كل المشروعات والوحدات هنا. تعديل سعر، إضافة وحدة، أو تعليم وحدة "تم البيع"
   بيحصل في الملف ده بس، وبعدين تعمل commit على GitHub وتحديث الموقع بيحصل
   أوتوماتيك خلال دقيقة تقريبًا.

   طريقة التعديل السريعة:
   - إضافة وحدة: انسخ أي object من units وزوّد id جديد (مثال "u4") وعدّل الأرقام.
   - وحدة اتباعت: غيّر status من "available" إلى "sold".
   - سعر جديد: عدّل price (بالجنيه، من غير فواصل أو كلمة مليون).
   - مشروع جديد: انسخ object كامل من projects، غيّر id و name، وضيفه في آخر القائمة.
   - لما البيانات الحقيقية تجهز: غيّر demoMode لـ false، وشيل sample: true من
     المشروعات والمطورين، عشان الشريط التجريبي والشارة يختفوا من الموقع.

   ملاحظة مهمة: كل المشروعات والأسعار والمطورين هنا "نماذج للعرض" (sample: true).
   أسماء المطورين وهمية، ومفيش أي تعاقد أو شراكة حقيقية معاهم.
   ========================================================================== */

window.SITE_DATA = {

  /* نسخة تجريبية: true = يظهر شريط وشارات "بيانات تجريبية" على الموقع */
  demoMode: true,

  brand: {
    name: "ديار",
    latin: "Diyar",
    sub: "عقارات",
    tagline: "وسيط عقاري — مدينة 6 أكتوبر",
    broker: "محمد عصام",
    whatsapp: "201063705088",
    phone: "+201063705088",
    phoneDisplay: "+20 106 370 5088"
  },

  /* المناطق اللي بتشتغل فيها */
  /* المناطق — الإحداثيات دي مركز المنطقة التقريبي (مش عنوان مشروع)،
     وبتُستخدم لرسم الخريطة التقريبية بس. */
  areas: [
    { id: "october",      name: "مدينة 6 أكتوبر", lat: 29.9285, lng: 30.9188 },
    { id: "sheikh-zayed", name: "الشيخ زايد",     lat: 30.0125, lng: 30.9750 },
    { id: "new-cairo",    name: "القاهرة الجديدة", lat: 30.0300, lng: 31.4700 },
    { id: "capital",      name: "العاصمة الإدارية", lat: 30.0160, lng: 31.7400 }
  ],

  /* المطورون — أسماء وهمية للعرض، استبدلها بأسماء المطورين الحقيقيين */
  developers: [
    { id: "orex",   name: "أوريكس للتطوير العقاري", sample: true },
    { id: "madar",  name: "مدار للتطوير العقاري",   sample: true },
    { id: "riwaq",  name: "رواق للتطوير العقاري",   sample: true },
    { id: "sahl",   name: "سهل للتطوير العقاري",    sample: true },
    { id: "banyan", name: "بنيان الشرق للتطوير",    sample: true }
  ],

  /* المشروعات — كل مشروع ليه وحدات، وكل وحدة ليها سعر وخطة سداد */
  projects: [

    {
      id: "orex-gardens",
      name: "أوريكس جاردنز",
      developerId: "orex",
      areaId: "october",
      district: "الحي السابع",
      tagline: "مجمع سكني متكامل قريب من محور 26 يوليو، بممرات مشاة ومساحات خضراء.",
      highlights: [
        "دقائق من محور 26 يوليو وطريق الواحات",
        "منطقة خدمات وحدائق داخلية بين العمارات",
        "أسعار المتر من الأقل في المنطقة"
      ],
      sample: true,
      units: [
        { id: "u1", label: "شقة 110 م² — غرفتين",  beds: 2, baths: 1, area: 110, price: 4950000, downPayment: 10, planYears: 8,  deliveryYear: 2027, status: "available" },
        { id: "u2", label: "شقة 130 م² — 3 غرف",    beds: 3, baths: 2, area: 130, price: 5850000, downPayment: 8,  planYears: 9,  deliveryYear: 2027, status: "available" },
        { id: "u3", label: "شقة 155 م² — 3 غرف وماستر", beds: 3, baths: 2, area: 155, price: 6975000, downPayment: 12, planYears: 7, deliveryYear: 2028, status: "available" }
      ]
    },

    {
      id: "madar-residence",
      name: "مدار ريزيدنس",
      developerId: "madar",
      areaId: "october",
      district: "الحي الحادي عشر",
      tagline: "عمارات سكنية جاهزة للاستلام في قلب الحي الحادي عشر.",
      highlights: [
        "استلام فوري للوحدات الجاهزة",
        "قريب من الخدمات والمواصلات",
        "مقدم منخفض وأقساط مريحة"
      ],
      sample: true,
      units: [
        { id: "u1", label: "شقة 95 م² — غرفتين",   beds: 2, baths: 1, area: 95,  price: 4180000, downPayment: 15, planYears: 6, deliveryYear: 2026, status: "available" },
        { id: "u2", label: "شقة 120 م² — 3 غرف",    beds: 3, baths: 2, area: 120, price: 5280000, downPayment: 10, planYears: 7, deliveryYear: 2026, status: "sold" },
        { id: "u3", label: "شقة 145 م² — 3 غرف",    beds: 3, baths: 2, area: 145, price: 6380000, downPayment: 10, planYears: 8, deliveryYear: 2026, status: "available" }
      ]
    },

    {
      id: "riwaq-narges",
      name: "رواق النرجس",
      developerId: "riwaq",
      areaId: "new-cairo",
      district: "النرجس",
      tagline: "وحدات سكنية وتاون هاوس في النرجس، بخطط سداد طويلة.",
      highlights: [
        "قريب من الجامعة الأمريكية وخدمات النرجس",
        "تشطيبات كاملة",
        "خطط سداد تصل 9 سنوات"
      ],
      sample: true,
      units: [
        { id: "u1", label: "شقة 120 م² — 3 غرف",    beds: 3, baths: 2, area: 120, price: 7800000,  downPayment: 10, planYears: 8, deliveryYear: 2027, status: "available" },
        { id: "u2", label: "شقة 145 م² — 3 غرف وماستر", beds: 3, baths: 2, area: 145, price: 9425000, downPayment: 12, planYears: 9, deliveryYear: 2028, status: "available" },
        { id: "u3", label: "تاون هاوس 210 م²",       beds: 3, baths: 3, area: 210, price: 13650000, downPayment: 15, planYears: 7, deliveryYear: 2027, status: "available" }
      ]
    },

    {
      id: "sahl-plus",
      name: "سهل بلس",
      developerId: "sahl",
      areaId: "new-cairo",
      district: "التجمع الخامس",
      tagline: "شقق واسعة في التجمع الخامس، بمساحات مفتوحة وخدمات كاملة.",
      highlights: [
        "قريب من التسعين الشمالي",
        "أكبر مساحات في الفئة السعرية",
        "خطة سداد 10 سنوات"
      ],
      sample: true,
      units: [
        { id: "u1", label: "شقة 130 م² — 3 غرف",    beds: 3, baths: 2, area: 130, price: 9100000,  downPayment: 10, planYears: 9,  deliveryYear: 2028, status: "available" },
        { id: "u2", label: "شقة 160 م² — 3 غرف وماستر", beds: 3, baths: 3, area: 160, price: 11200000, downPayment: 12, planYears: 10, deliveryYear: 2028, status: "reserved" }
      ]
    },

    {
      id: "banyan-capital",
      name: "بنيان العاصمة",
      developerId: "banyan",
      areaId: "capital",
      district: "الحي الحكومي",
      tagline: "أول مشروعاتي في العاصمة الإدارية، قريب من الحي الحكومي.",
      highlights: [
        "قريب من الحي الحكومي والداون تاون",
        "أسعار دخول أقل من القاهرة الجديدة",
        "سداد يصل 9 سنوات"
      ],
      sample: true,
      units: [
        { id: "u1", label: "شقة 105 م² — غرفتين",   beds: 2, baths: 1, area: 105, price: 4725000, downPayment: 10, planYears: 8, deliveryYear: 2027, status: "available" },
        { id: "u2", label: "شقة 125 م² — 3 غرف",    beds: 3, baths: 2, area: 125, price: 5625000, downPayment: 10, planYears: 9, deliveryYear: 2027, status: "available" },
        { id: "u3", label: "شقة 150 م² — 3 غرف وماستر", beds: 3, baths: 2, area: 150, price: 6750000, downPayment: 12, planYears: 8, deliveryYear: 2028, status: "available" }
      ]
    },

    {
      id: "orex-sky",
      name: "أوريكس سكاي",
      developerId: "orex",
      areaId: "capital",
      district: "الداون تاون",
      tagline: "أبراج سكنية في الداون تاون العاصمة، بأطول خطة سداد عندي.",
      highlights: [
        "أبراج بمنظر مفتوح على الداون تاون",
        "خطة سداد 10 سنوات",
        "تسليم 2029"
      ],
      sample: true,
      units: [
        { id: "u1", label: "شقة 115 م² — 3 غرف",    beds: 3, baths: 2, area: 115, price: 6325000, downPayment: 8,  planYears: 10, deliveryYear: 2029, status: "available" },
        { id: "u2", label: "شقة 140 م² — 3 غرف وماستر", beds: 3, baths: 2, area: 140, price: 7700000, downPayment: 10, planYears: 10, deliveryYear: 2029, status: "available" }
      ]
    },

    {
      id: "madar-park",
      name: "مدار بارك",
      developerId: "madar",
      areaId: "october",
      district: "الحي الثاني عشر",
      tagline: "شقق وتاون هاوس على حديقة داخلية، في الحي الثاني عشر.",
      highlights: [
        "حديقة داخلية للمشروع",
        "تاون هاوس بحديقة خاصة",
        "قريب من المدارس والخدمات"
      ],
      sample: true,
      units: [
        { id: "u1", label: "شقة 100 م² — غرفتين",   beds: 2, baths: 1, area: 100, price: 4400000, downPayment: 10, planYears: 7, deliveryYear: 2028, status: "available" },
        { id: "u2", label: "تاون هاوس 180 م²",       beds: 3, baths: 3, area: 180, price: 8100000, downPayment: 15, planYears: 8, deliveryYear: 2028, status: "available" }
      ]
    },

    {
      id: "riwaq-heights",
      name: "رواق هايتس",
      developerId: "riwaq",
      areaId: "new-cairo",
      district: "القطامية",
      tagline: "شقق كبيرة جاهزة في القطامية، للاستلام الفوري.",
      highlights: [
        "استلام فوري",
        "مساحات كبيرة وتشطيب كامل",
        "قريب من الأوتوستراد"
      ],
      sample: true,
      units: [
        { id: "u1", label: "شقة 150 م² — 3 غرف",    beds: 3, baths: 2, area: 150, price: 11250000, downPayment: 20, planYears: 5, deliveryYear: 2026, status: "available" },
        { id: "u2", label: "شقة 180 م² — 3 غرف وماستر", beds: 3, baths: 3, area: 180, price: 13500000, downPayment: 15, planYears: 6, deliveryYear: 2026, status: "available" }
      ]
    },

    {
      id: "palm-walk-zayed",
      name: "بالم ووك زايد",
      developerId: "madar",
      areaId: "sheikh-zayed",
      district: "الحي الأول",
      tagline: "شقق على ممشى داخلي في الحي الأول بالشيخ زايد.",
      highlights: [
        "قريب من محور 26 يوليو وطريق مصر إسكندرية الصحراوي",
        "ممشى تجاري وخدمات داخل المشروع",
        "خطط سداد تصل 9 سنوات"
      ],
      sample: true,
      units: [
        { id: "u1", label: "شقة 125 م² — 3 غرف",    beds: 3, baths: 2, area: 125, price: 9875000, downPayment: 10, planYears: 8, deliveryYear: 2028, status: "available" },
        { id: "u2", label: "شقة 155 م² — 3 غرف وماستر", beds: 3, baths: 3, area: 155, price: 12245000, downPayment: 12, planYears: 9, deliveryYear: 2028, status: "available" },
        { id: "u3", label: "شقة 110 م² — غرفتين",    beds: 2, baths: 1, area: 110, price: 8800000, downPayment: 10, planYears: 7, deliveryYear: 2027, status: "reserved" }
      ]
    },

    {
      id: "zayed-residence",
      name: "زايد ريزيدنس",
      developerId: "sahl",
      areaId: "sheikh-zayed",
      district: "الحي الرابع",
      tagline: "عمارات سكنية هادئة في الحي الرابع، بمساحات كبيرة.",
      highlights: [
        "استلام 2027",
        "مساحات من 140 م²",
        "قريب من المدارس الدولية"
      ],
      sample: true,
      units: [
        { id: "u1", label: "شقة 140 م² — 3 غرف",    beds: 3, baths: 2, area: 140, price: 10500000, downPayment: 15, planYears: 7, deliveryYear: 2027, status: "available" },
        { id: "u2", label: "شقة 170 م² — 3 غرف وماستر", beds: 3, baths: 3, area: 170, price: 12750000, downPayment: 12, planYears: 8, deliveryYear: 2027, status: "available" }
      ]
    }

  ]
};
