import type { QA, SectorId, ServiceId, T } from "./types"

export type Sector = {
  id: SectorId
  /** The answer to "what is your business?" */
  chip: T
  /** Headline, two lines: "[food] deserves / to be seen." */
  headline: { ar: [string, string]; en: [string, string] }
  /** One word, for the pictures at the top of the home page. */
  short: T
  /** "your restaurant" */
  yours: T
  /** For links to this page: the words people search with. */
  link: T
  /** One line under the headline on the sector page. */
  lead: T
  /** Who exactly this is for, and what we do for them. */
  about: T
  /** The three services that matter most here, said in this business's words. */
  picks: { service: ServiceId; title: T; text: T }[]
  faq: QA[]
}

export const defaultHeadline = {
  headline: {
    ar: ["عملك يستحقّ", "أن يُرى."] as [string, string],
    en: ["Your work deserves", "to be seen."] as [string, string],
  },
}

export const sectors: Sector[] = [
  {
    id: "restaurants",
    chip: { ar: "مطعم أو مقهى", en: "Restaurant or café" },
    headline: { ar: ["أطباقك تستحقّ", "أن تُرى."], en: ["Your food deserves", "to be seen."] },
    short: { ar: "مطاعم", en: "Restaurants" },
    link: { ar: "تسويق المطاعم", en: "Restaurant marketing" },
    yours: { ar: "مطعمك", en: "your restaurant" },
    lead: {
      ar: "ألذّ أطباقك لا يطلبه أحد، لأن أحدًا لم يره.",
      en: "Nobody orders your best dish, because nobody has seen it.",
    },
    about: {
      ar: "للمطاعم والكافيهات ومحلات الحلويات في عمّان وبقية الأردن: نصوّر الأطباق، ونصمّم قائمة الطعام (المنيو)، وننتج الريلز، وندير الصفحات والإعلانات الممولة. ابدأ بخدمة واحدة، وأضف غيرها حين تحتاج إليها.",
      en: "For restaurants, cafés and dessert shops in Amman and across Jordan: food photography, menu design, reels, social media and paid ads. Start with one and add the rest when you need it.",
    },
    picks: [
      {
        service: "photography",
        title: { ar: "تصوير الأطباق وقائمة الطعام", en: "Food and menu photography" },
        text: {
          ar: "كل طبق في أجمل ضوء، بصور تناسب قائمة الطعام وتطبيقات التوصيل وإنستغرام.",
          en: "Every dish in its best light, in sizes that fit your menu, delivery apps and Instagram.",
        },
      },
      {
        service: "video-production",
        title: { ar: "ريلز من قلب المطبخ", en: "Reels from inside the kitchen" },
        text: {
          ar: "صوت الزيت، والعجين، واللقمة الأولى: ما يوقظ جوع من يجلس في بيته.",
          en: "The sizzle, the dough, the first bite. The things that make people hungry on their sofa.",
        },
      },
      {
        service: "branding",
        title: { ar: "قائمة طعام ورقية وإلكترونية", en: "Printed and QR menus" },
        text: {
          ar: "قائمة واضحة تقود الزبون إلى الأطباق التي تريد بيعها، ونسخة برمز QR تعدّلها بنفسك.",
          en: "A clear menu that leads guests to the dishes you want to sell, plus a QR version you can update yourself.",
        },
      },
    ],
    faq: [
      {
        q: { ar: "كيف أسوّق لمطعمي بميزانية صغيرة؟", en: "How do I market my restaurant on a small budget?" },
        a: {
          ar: "ابدأ بطبق واحد. اختر أقوى أطباقك، وصوّره جيدًا، وابنِ عليه ريلز واحدًا وإعلانًا واحدًا لسكان منطقتك. وحين يشتهر، انتقل إلى الطبق التالي.",
          en: "Start with one dish. Pick your strongest plate, shoot it properly, and build one reel and one local ad around it. Once people know it, move to the next.",
        },
      },
      {
        q: { ar: "هل تصوّرون في المطعم؟", en: "Do you shoot at our restaurant?" },
        a: {
          ar: "هذا أفضل مكان: ينتقل الطبق من المطبخ إلى الكاميرا مباشرة. ونتّفق معك على وقت هادئ حتى لا نعطّل العمل.",
          en: "That is the best place: food goes from the kitchen straight to the camera. We agree on a quiet hour so we do not slow you down.",
        },
      },
      {
        q: { ar: "متى أبدأ التحضير لرمضان؟", en: "When should I start preparing for Ramadan?" },
        a: {
          ar: "قبل شهر على الأقل: التصوير وقائمة الطعام أولًا، ثم الإعلانات قبل رمضان بأسبوعين.",
          en: "At least a month before: photos and the menu first, then ads from two weeks before.",
        },
      },
    ],
  },
  {
    id: "shops",
    chip: { ar: "محل أو متجر", en: "Shop or online store" },
    headline: { ar: ["منتجاتك تستحقّ", "أن تُرى."], en: ["Your products deserve", "to be seen."] },
    short: { ar: "متاجر", en: "Shops" },
    link: { ar: "تسويق المتاجر", en: "Shop marketing" },
    yours: { ar: "متجرك", en: "your shop" },
    lead: {
      ar: "حين تبدو الصورة رخيصة، يكون السؤال الأول دائمًا: ما آخر سعر؟",
      en: "When the photo looks cheap, the first question is always: last price?",
    },
    about: {
      ar: "للمحلات والمتاجر الإلكترونية في عمّان وإربد والعقبة وبقية الأردن: تصوير ملابس ومنتجات، وريلز للبضاعة الجديدة، وإعلانات ممولة على إنستغرام وفيسبوك وتيك توك وجوجل.",
      en: "For shops and online stores in Amman, Irbid, Aqaba and across Jordan: clothing and product photography, reels for new arrivals, and paid ads on Instagram, Facebook, TikTok and Google.",
    },
    picks: [
      {
        service: "photography",
        title: { ar: "تصوير منتجات المتجر", en: "Product photos for your store" },
        text: {
          ar: "صور نظيفة وموحّدة لكل القطع، ومعها صور للمنتج أثناء استخدامه.",
          en: "Clean, consistent photos of every item, plus lifestyle shots of the product in use.",
        },
      },
      {
        service: "paid-ads",
        title: { ar: "إعلانات ممولة هدفها الطلبات", en: "Paid ads built to get orders" },
        text: {
          ar: "إعلان يصل إلى من قد يشتري، ويفتح معك محادثة لا مجرّد إعجاب.",
          en: "Ads that reach likely buyers and open a conversation, not just a like.",
        },
      },
      {
        service: "social-media-management",
        title: { ar: "صفحة تسهّل الشراء", en: "A page that makes buying easy" },
        text: {
          ar: "أسعار واضحة، وإجابات جاهزة، ومنشورات تُبقي الزائر في صفحتك.",
          en: "Clear prices, ready answers, and posts that keep visitors on your page.",
        },
      },
    ],
    faq: [
      {
        q: { ar: "كيف أسوّق منتجاتي عبر الإنترنت؟", en: "How do I market my products online?" },
        a: {
          ar: "ثلاثة أمور بالترتيب: صور تُظهر القطعة كما هي، ثم صفحة فيها السعر وطريقة الطلب، ثم إعلان. فالإعلان على صور ضعيفة ينفق ولا يبيع.",
          en: "Three things, in order: photos that show the item as it is, a page with price and how to order, then ads. Ads on weak photos spend money without selling.",
        },
      },
      {
        q: { ar: "لديّ مئة قطعة. هل يجب تصويرها كلها؟", en: "I have a hundred items. Do I need to shoot them all?" },
        a: {
          ar: "لا. ابدأ بالعشرين الأكثر مبيعًا، ثم الباقي على دفعات بالأسلوب نفسه.",
          en: "No. Start with the twenty that sell most and do the rest in batches in the same style.",
        },
      },
    ],
  },
  {
    id: "clinics",
    chip: { ar: "عيادة", en: "Clinic" },
    headline: { ar: ["عيادتك تستحقّ", "أن تُرى."], en: ["Your clinic deserves", "to be seen."] },
    short: { ar: "عيادات", en: "Clinics" },
    link: { ar: "تسويق العيادات", en: "Clinic marketing" },
    yours: { ar: "عيادتك", en: "your clinic" },
    lead: {
      ar: "يختارك المريض قبل أن يصل إلى بابك. يختارك من صفحتك.",
      en: "Patients choose you before they reach your door. They choose you from your page.",
    },
    about: {
      ar: "لعيادات الأسنان وعيادات التجميل والجلدية في عمّان وبقية الأردن: نصوّر العيادة والفريق، وننتج فيديوهات قصيرة تشرح العلاج، وندير صفحات العيادة على وسائل التواصل.",
      en: "For dental, cosmetic and skin clinics in Amman and across Jordan: clinic and team photography, short videos that explain treatments, and social media management.",
    },
    picks: [
      {
        service: "video-production",
        title: { ar: "فيديوهات تبعث الطمأنينة", en: "Videos that reassure" },
        text: {
          ar: "يجيب الطبيب عن سؤال واحد بجملتين، فيعرف المريض وجهه وصوته قبل الزيارة.",
          en: "The doctor answers one question in two sentences, so patients know the face and the voice before they visit.",
        },
      },
      {
        service: "social-media-management",
        title: { ar: "محتوى طبي بلغة واضحة", en: "Medical content in plain words" },
        text: {
          ar: "معلومة صحيحة تراجعها بنفسك، مكتوبة بطريقة يفهمها الجميع.",
          en: "Accurate information, reviewed by you, written so anyone understands it.",
        },
      },
      {
        service: "photography",
        title: { ar: "تصوير العيادة والفريق", en: "Photos of the clinic and team" },
        text: {
          ar: "عيادتك نظيفة ومرتّبة؟ دع الناس يرونها قبل الزيارة الأولى.",
          en: "Your place is clean and calm. Let people see it before their first visit.",
        },
      },
    ],
    faq: [
      {
        q: { ar: "كيف تتعاملون مع خصوصية المرضى؟", en: "How do you handle patient privacy?" },
        a: {
          ar: "لا نصوّر مريضًا ولا ننشر حالة من دون موافقة مكتوبة. ومعظم المحتوى القوي لا يحتاج إلى مريض أصلًا: يكفي الطبيب والمكان والأسئلة المتكرّرة.",
          en: "We never film a patient or publish a case without written consent. Most strong content does not need one anyway: the doctor, the place and the questions people keep asking.",
        },
      },
      {
        q: { ar: "ليس لدى الطبيب وقت. كيف نصوّر؟", en: "The doctor has no time. How do we film?" },
        a: {
          ar: "جلسة واحدة تكفي لمحتوى أسابيع: نُعدّ الأسئلة مسبقًا، ويجيب الطبيب ثم يعود إلى مرضاه.",
          en: "One session gives weeks of content: we prepare the questions, the doctor answers and goes back to patients.",
        },
      },
    ],
  },
  {
    id: "real-estate",
    chip: { ar: "عقارات", en: "Real estate" },
    headline: { ar: ["عقاراتك تستحقّ", "أن تُرى."], en: ["Your properties deserve", "to be seen."] },
    short: { ar: "عقارات", en: "Real estate" },
    link: { ar: "تسويق العقارات", en: "Real estate marketing" },
    yours: { ar: "عقاراتك", en: "your properties" },
    lead: {
      ar: "يزور المشتري البيت بعينيه أولًا، وعيناه على الهاتف.",
      en: "Buyers visit with their eyes first, and their eyes are on a phone.",
    },
    about: {
      ar: "للمكاتب العقارية وشركات الإسكان في عمّان وبقية الأردن: تصوير شقق وفلل، وجولات فيديو قصيرة، وإعلانات ممولة تصل إلى من يبحث عن بيت للشراء أو الإيجار.",
      en: "For agents and developers in Amman and across Jordan: apartment and villa photography, short video tours, and paid ads for people looking to buy or rent.",
    },
    picks: [
      {
        service: "video-production",
        title: { ar: "جولات فيديو للشقق والفلل", en: "Video tours of flats and villas" },
        text: {
          ar: "جولة قصيرة تنقل شعور العيش في المكان، لا مساحته فقط.",
          en: "A short tour that shows what living there feels like, not just the square metres.",
        },
      },
      {
        service: "photography",
        title: { ar: "تصوير عقاري", en: "Property photography" },
        text: {
          ar: "في أجمل أوقات الضوء، ومن زوايا تُظهر المساحة الحقيقية.",
          en: "Shot when the light is at its best, from angles that show the real space.",
        },
      },
      {
        service: "paid-ads",
        title: { ar: "إعلانات للمشتري الجادّ", en: "Ads for serious buyers" },
        text: {
          ar: "المنطقة والسعر من السطر الأول، ليراسلك من يناسبه العقار فعلًا.",
          en: "Area and price up front, so the people who message are the ones it suits.",
        },
      },
    ],
    faq: [
      {
        q: { ar: "ما أهم شيء في إعلان الشقة؟", en: "What matters most in a property ad?" },
        a: {
          ar: "الصورة الأولى والمنطقة والسعر. فإن أخفيت السعر، أمضيت يومك في الإجابة عنه.",
          en: "The first photo, the area and the price. Hide the price and you will spend your day answering that one question.",
        },
      },
      {
        q: { ar: "هل يجب أن تكون الشقة مفروشة لنصوّرها؟", en: "Does the property need to be furnished?" },
        a: {
          ar: "لا، لكن ينبغي أن تكون فارغة ونظيفة وكل أضوائها تعمل. والشقة الفارغة تحتاج إلى زوايا تساعد الناس على تخيّل كل غرفة بأثاثها.",
          en: "No, but it should be empty, clean and fully lit. An empty flat needs angles that help people imagine each room furnished.",
        },
      },
    ],
  },
  {
    id: "salons",
    chip: { ar: "صالون تجميل", en: "Salon or beauty" },
    headline: { ar: ["صالونك يستحقّ", "أن يُرى."], en: ["Your salon deserves", "to be seen."] },
    short: { ar: "صالونات", en: "Salons" },
    link: { ar: "تسويق الصالونات", en: "Salon marketing" },
    yours: { ar: "صالونك", en: "your salon" },
    lead: {
      ar: "عمل يديك جميل، فلتكن الصورة بجماله.",
      en: "Your work is beautiful. The photo should be too.",
    },
    about: {
      ar: "لصالونات الشعر والمكياج والأظافر ومراكز التجميل في عمّان وبقية الأردن: ريلز تُظهر النتيجة، وصفحة مرتّبة للحجوزات، وإعلانات ممولة لسكان منطقتك.",
      en: "For hair, makeup and nail salons and beauty centres in Amman and across Jordan: reels that show the result, a tidy page for bookings, and paid ads for people near you.",
    },
    picks: [
      {
        service: "video-production",
        title: { ar: "ريلز تُظهر العمل", en: "Reels that show the work" },
        text: {
          ar: "الشعر وهو يتحرّك، واللون وهو يُمزج. ويمكننا التصوير من دون إظهار أي وجه.",
          en: "Hair as it moves, colour as it mixes. And we can film without showing anyone's face.",
        },
      },
      {
        service: "social-media-management",
        title: { ar: "صفحة تسهّل الحجز", en: "A page that makes booking easy" },
        text: {
          ar: "خدماتك وأسعارك ومواعيدك في مكان واحد، وكل منشور يقود إلى الحجز.",
          en: "Services, prices and times in one place, with every post leading to a booking.",
        },
      },
      {
        service: "branding",
        title: { ar: "هوية تشبه المكان", en: "An identity that fits the place" },
        text: {
          ar: "من اللافتة إلى بطاقة الموعد، كل شيء بالذوق نفسه.",
          en: "From the sign to the appointment card, all in one style.",
        },
      },
    ],
    faq: [
      {
        q: { ar: "زبوناتي لا يرغبن في التصوير. ما الحل؟", en: "My clients do not like being filmed. What do we do?" },
        a: {
          ar: "نصوّر العمل لا الشخص: الشعر من الخلف، واليدين، والألوان، والأدوات. ولا يُنشر شيء من دون إذن صاحبته.",
          en: "We film the work, not the person: hair from behind, hands, colours, tools. Nothing is posted without her permission.",
        },
      },
      {
        q: { ar: "ماذا أنشر في الأيام الهادئة؟", en: "What do I post on slow days?" },
        a: {
          ar: "الأيام الهادئة هي وقت النشر: نصيحة للبيت، أو لون جديد وصل، أو موعد متاح اليوم.",
          en: "Slow days are the time to post: a tip for home, a new colour that arrived, or an open slot today.",
        },
      },
    ],
  },
  {
    id: "companies",
    chip: { ar: "شركة", en: "Company" },
    headline: { ar: ["شركتك تستحقّ", "أن تُرى."], en: ["Your company deserves", "to be seen."] },
    short: { ar: "شركات", en: "Companies" },
    link: { ar: "تسويق الشركات", en: "Company marketing" },
    yours: { ar: "شركتك", en: "your company" },
    lead: {
      ar: "عملكم متقن، لكن من يعرف ذلك؟",
      en: "You do good work. But who knows?",
    },
    about: {
      ar: "للشركات والمؤسسات في عمّان وبقية الأردن: فيديو تعريفي، وتغطية مؤتمرات وفعاليات وافتتاحات، وصور للفريق والمكان تناسب موقعكم وصفحتكم على لينكدإن.",
      en: "For companies and organisations in Amman and across Jordan: company films, coverage of conferences, events and openings, and team photos for your website and LinkedIn.",
    },
    picks: [
      {
        service: "video-production",
        title: { ar: "فيديو تعريفي وتصوير فعاليات", en: "Company films and event coverage" },
        text: {
          ar: "من أنتم في دقيقة واحدة، وتغطية لمؤتمراتكم وفعالياتكم بالمستوى نفسه.",
          en: "Who you are in one minute, and coverage of your conferences and events to the same standard.",
        },
      },
      {
        service: "motion-graphics",
        title: { ar: "موشن جرافيك يشرح خدمتكم", en: "Motion graphics that explain what you do" },
        text: {
          ar: "الخدمة المعقّدة تصبح واضحة في عشر ثوانٍ.",
          en: "A complicated service, clear in ten seconds.",
        },
      },
      {
        service: "branding",
        title: { ar: "هوية كاملة للشركة", en: "A full company identity" },
        text: {
          ar: "العروض والبطاقات ولينكدإن ولافتة المكتب: كلها تبدو من شركة واحدة.",
          en: "Decks, cards, LinkedIn and the office sign, all clearly from the same company.",
        },
      },
    ],
    faq: [
      {
        q: { ar: "هل تعملون مع قسم التسويق لدينا أم بدلًا منه؟", en: "Do you work with our marketing team or replace it?" },
        a: {
          ar: "الأمران ممكنان. إن كان لديكم فريق، كنّا ذراعه في الإنتاج. وإن لم يكن، تولّينا العمل كاملًا.",
          en: "Either. If you have a team we are its production arm. If you do not, we take on the whole job.",
        },
      },
      {
        q: { ar: "متى ينبغي أن نحجز قبل الفعالية؟", en: "How early should we book for an event?" },
        a: {
          ar: "كلما كان الحجز أبكر كان أفضل. أخبرونا بالتاريخ فور تحديده، حتى إن لم تكتمل التفاصيل.",
          en: "The earlier the better. Tell us the date as soon as it is fixed, even if the details are not.",
        },
      },
    ],
  },
]

export const sectorById = (id: SectorId) => sectors.find((s) => s.id === id)!
