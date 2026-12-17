import type { Lang } from "./types"

/**
 * عنوان كل صفحة ووصفها في جوجل.
 * الكلمات مأخوذة من اقتراحات بحث جوجل في الأردن (كانون الأول 2026). {BRAND} تُستبدل باسم الشركة.
 * العنوان أقصر من 60 حرف، والوصف بين 110 و155.
 */
export type PageSeo = { title: string; description: string; keyword: string }

export const seo: Record<string, Record<Lang, PageSeo>> = {
  "": {
    ar: {
      title: "شركة تسويق إلكتروني وتصوير في عمان، الأردن | {BRAND}",
      description: "نصوّر عملك ونصنع له الفيديو وندير صفحاتك وإعلاناتك: مطاعم ومتاجر وعيادات وعقارات وصالونات وشركات في عمّان والأردن. احجز موعدك على واتساب.",
      keyword: "شركة تسويق إلكتروني في الأردن",
    },
    en: {
      title: "Marketing Agency in Amman, Jordan | {BRAND}",
      description: "Photography, video, social media and ads for restaurants, shops, clinics, real estate, salons and companies in Amman, Jordan. Book on WhatsApp.",
      keyword: "Marketing agency in Amman, Jordan",
    },
  },
  "services/": {
    ar: {
      title: "شركة دعاية وإعلان في الأردن: 6 خدمات لمشروعك | {BRAND}",
      description: "إدارة صفحات، وتصوير منتجات وأطعمة، وريلز، ومونتاج وموشن جرافيك، وتصميم لوجو ومنيو، وإعلانات ممولة. اختر ما ينقص مشروعك واحجزه على واتساب.",
      keyword: "شركة دعاية وإعلان في الأردن",
    },
    en: {
      title: "Advertising Agency in Jordan: Our 6 Services | {BRAND}",
      description: "Social media, photography, reels, motion graphics, branding and paid ads for businesses in Jordan. Pick what is missing and book it on WhatsApp.",
      keyword: "Advertising agency in Jordan",
    },
  },
  "services/social-media-management/": {
    ar: {
      title: "إدارة صفحات السوشيال ميديا في الأردن | {BRAND}",
      description: "صفحتك صامتة منذ أسابيع؟ نخطّط المحتوى ونصمّمه ونكتبه وننشره على إنستغرام وفيسبوك وتيك توك، وتبقى أنت متفرّغًا لعملك. احجز على واتساب.",
      keyword: "إدارة صفحات السوشيال ميديا في الأردن",
    },
    en: {
      title: "Social Media Agency in Amman, Jordan | {BRAND}",
      description: "Has your page gone quiet? We plan, design, write and post on Instagram, Facebook and TikTok for businesses in Amman and across Jordan, while you run yours.",
      keyword: "Social media agency in Amman",
    },
  },
  "services/photography/": {
    ar: {
      title: "تصوير منتجات وطعام في عمان، الأردن | {BRAND}",
      description: "الطبق نفسه والمنتج نفسه، لكن بصورة يتوقّف عندها الزبون. تصوير طعام ومنيو ومنتجات وملابس في الأردن، جاهز لإنستغرام ولمتجرك الإلكتروني.",
      keyword: "تصوير منتجات وطعام في الأردن",
    },
    en: {
      title: "Food & Product Photography in Amman, Jordan | {BRAND}",
      description: "Same dish, same product, in a photo people stop for. Food, menu and product photography in Amman, Jordan, ready for Instagram and your online store.",
      keyword: "Food and product photography in Amman, Jordan",
    },
  },
  "services/video-production/": {
    ar: {
      title: "تصوير ريلز وفيديو إعلاني في الأردن | {BRAND}",
      description: "الريلز الناجح يبدأ بفكرة لا بتقليد الرائج. نكتب الفكرة ونصوّر ونتولّى مونتاج ريلز وفيديوهات إعلانية لمطعمك أو متجرك أو عيادتك في الأردن، جاهزة للنشر.",
      keyword: "تصوير ريلز في الأردن",
    },
    en: {
      title: "Video Production & Reels in Amman, Jordan | {BRAND}",
      description: "Reels and ad videos that start with an idea, not a trend. We write, film and edit for restaurants, shops, clinics and companies in Amman and across Jordan.",
      keyword: "Video production company in Jordan",
    },
  },
  "services/motion-graphics/": {
    ar: {
      title: "موشن جرافيك ومونتاج فيديو في الأردن | {BRAND}",
      description: "لديك فيديوهات خام على هاتفك، أو فكرة لا تشرحها صورة؟ نتولّى مونتاج الفيديو ونحرّك الشعار والكلمات والأرقام لمشاريع في الأردن، ونسلّمه جاهزًا للنشر.",
      keyword: "موشن جرافيك في الأردن",
    },
    en: {
      title: "Motion Graphics & Video Editing in Jordan | {BRAND}",
      description: "Raw clips sitting on your phone, or an idea a photo cannot explain? Video editing, animated logos and motion graphics for businesses in Amman, Jordan.",
      keyword: "Motion graphics and video editing in Jordan",
    },
  },
  "services/branding/": {
    ar: {
      title: "تصميم لوجو وهوية بصرية ومنيو في الأردن | {BRAND}",
      description: "شعار يُقرأ على اللافتة وعلى شاشة الهاتف، وألوان وخطوط ثابتة، ومنيو يساعد الزبون على الاختيار. هوية بصرية للمطاعم والمتاجر والعيادات في الأردن.",
      keyword: "تصميم شعار (لوجو) وهوية بصرية في الأردن",
    },
    en: {
      title: "Branding, Logo & Menu Design in Amman, Jordan | {BRAND}",
      description: "A logo that reads on a shop sign and on a phone, steady colours and fonts, and a menu that helps people choose. Branding and logo design in Amman.",
      keyword: "Branding agency in Amman",
    },
  },
  "services/paid-ads/": {
    ar: {
      title: "إعلانات ممولة في الأردن: إنستغرام وجوجل | {BRAND}",
      description: "زر الترويج وحده ليس خطة. نُعدّ الإعلان ونحدّد من يراه ونتابع نتائجه على إنستغرام وفيسبوك وتيك توك وجوجل، لمشروعك في الأردن.",
      keyword: "إعلانات ممولة في الأردن",
    },
    en: {
      title: "Google, Instagram & TikTok Ads in Jordan | {BRAND}",
      description: "Boosting a post is not a plan. We build the ad, choose who sees it and follow the results on Google, Instagram, Facebook and TikTok in Jordan.",
      keyword: "Google, Instagram and TikTok ads in Jordan",
    },
  },
  "for/restaurants/": {
    ar: {
      title: "تسويق مطاعم وكافيهات في الأردن | {BRAND}",
      description: "أطباقك تستحق أن تُرى. تصوير أطباق، وريلز من المطبخ، ومنيو مرتّب، وإعلانات ممولة لمطعمك أو مقهاك في الأردن. خذ فكرة مجانية واحجز على واتساب.",
      keyword: "تسويق مطاعم في الأردن",
    },
    en: {
      title: "Restaurant & Café Marketing in Amman, Jordan | {BRAND}",
      description: "Your food deserves to be seen. Dish photography, kitchen reels, menu design and paid ads for restaurants and cafés in Jordan. Take a free idea, then book.",
      keyword: "Restaurant marketing in Amman, Jordan",
    },
  },
  "for/shops/": {
    ar: {
      title: "تسويق متجر إلكتروني أو محل في الأردن | {BRAND}",
      description: "منتجاتك تستحق أن تُرى. صور منتجات مرتّبة، وريلز للبضاعة الجديدة، وإعلانات ممولة تصل إلى زبائن عمّان وإربد والعقبة، لمحلك أو لمتجرك الإلكتروني.",
      keyword: "تسويق متجر إلكتروني في الأردن",
    },
    en: {
      title: "Shop & Online Store Marketing in Jordan | {BRAND}",
      description: "Your products deserve to be seen. Clean product photos, reels for new arrivals and paid ads for shops and online stores in Jordan. Book on WhatsApp.",
      keyword: "Online store marketing in Jordan",
    },
  },
  "for/clinics/": {
    ar: {
      title: "تسويق عيادات الأسنان والتجميل في الأردن | {BRAND}",
      description: "يبحث المريض عنك قبل أن يحجز. تصوير العيادة والفريق، وفيديوهات قصيرة تشرح العلاج ببساطة، وإدارة صفحات، لعيادات الأسنان والتجميل في الأردن.",
      keyword: "تسويق عيادات في الأردن",
    },
    en: {
      title: "Dental & Cosmetic Clinic Marketing in Jordan | {BRAND}",
      description: "Patients look you up before they book. Clinic and team photography, short videos that explain treatments, and social media for clinics in Jordan.",
      keyword: "Dental clinic marketing in Jordan",
    },
  },
  "for/real-estate/": {
    ar: {
      title: "تسويق عقاري وتصوير عقارات في الأردن | {BRAND}",
      description: "للمكاتب العقارية وشركات الإسكان: تصوير شقق وفلل، وريلز تتنقّل في البيت غرفة بعد غرفة، وإعلانات تصل إلى من يبحث عن شراء أو استئجار في الأردن.",
      keyword: "تسويق عقاري في الأردن",
    },
    en: {
      title: "Real Estate Photography & Marketing in Amman | {BRAND}",
      description: "For agents and developers in Jordan: apartment and villa photography, walk-through reels and ads that reach people looking for a home. Book on WhatsApp.",
      keyword: "Real estate photography in Amman",
    },
  },
  "for/salons/": {
    ar: {
      title: "تسويق وإعلانات صالونات التجميل في الأردن | {BRAND}",
      description: "عملك يستحق أن يُرى. ريلز شعر ومكياج من دون إظهار أي وجه، وصفحة مرتّبة للحجوزات، وإعلانات ممولة لسكان منطقتك. أفكار مجانية لصالونك.",
      keyword: "إعلانات صالونات التجميل في الأردن",
    },
    en: {
      title: "Salon & Beauty Marketing in Amman, Jordan | {BRAND}",
      description: "Your work deserves to be seen. Hair and makeup reels that need not show a face, and ads that reach clients near your salon in Amman. Start with an idea.",
      keyword: "Salon marketing in Amman, Jordan",
    },
  },
  "for/companies/": {
    ar: {
      title: "تصوير فعاليات وفيديو تعريفي لشركات الأردن | {BRAND}",
      description: "فيديو تعريفي يشرح عملكم في دقيقة، وتغطية مؤتمرات وفعاليات وافتتاحات، وصور للفريق والمكان. محتوى مرتّب لموقع شركتكم ولينكدإن في الأردن.",
      keyword: "تصوير فعاليات ومؤتمرات في الأردن",
    },
    en: {
      title: "Corporate Video & Event Photography in Jordan | {BRAND}",
      description: "A film that explains what you do in about a minute, event and conference coverage, and team photos for your website and LinkedIn. For companies in Jordan.",
      keyword: "Corporate videos and event photography in Jordan",
    },
  },
  "work/": {
    ar: {
      title: "أعمالنا: أفلام قصيرة وإعلانات في الأردن | {BRAND}",
      description: "شاهد أعمالنا قبل أن تتواصل معنا: أفلام موشن جرافيك قصيرة، فكرتها ورسمها وحركتها وصوتها من إنتاجنا. أعجبك أحدها؟ احجز مثله على واتساب.",
      keyword: "نماذج تصوير وريلز وهوية بصرية في الأردن",
    },
    en: {
      title: "Our Work: Short Films and Ads in Jordan | {BRAND}",
      description: "See the work before you talk to us: short motion graphics films, with the idea, drawing, animation and sound done in-house. Like one? Book the same.",
      keyword: "Food and product photography examples, Amman",
    },
  },
  "ideas/": {
    ar: {
      title: "أفكار ريلز ومحتوى لمشروعك، جاهزة ومجانية | {BRAND}",
      description: "لا تعرف ماذا تنشر اليوم؟ اختر نوع مشروعك وخذ أفكار ريلز ومحتوى لإنستغرام يمكنك تصويرها الآن: مطاعم ومتاجر وعيادات وعقارات وصالونات وشركات.",
      keyword: "أفكار ريلز",
    },
    en: {
      title: "30 Free Reel Ideas for Your Business | {BRAND}",
      description: "Not sure what to post today? Pick your business and get reel ideas you can film now: restaurants, shops, clinics, real estate, salons and companies.",
      keyword: "Free reel ideas for businesses",
    },
  },
  "book/": {
    ar: {
      title: "احجز موعدًا لتصوير مشروعك أو تسويقه في الأردن | {BRAND}",
      description: "ثلاثة أسئلة: ما عملك، وماذا تحتاج، ومتى يناسبك. يفتح واتساب والرسالة مكتوبة وجاهزة، وما عليك إلا إرسالها. من دون نماذج طويلة أو إنشاء حساب.",
      keyword: "حجز تصوير لمشروعك في الأردن",
    },
    en: {
      title: "Book a Call: Photography & Marketing in Amman | {BRAND}",
      description: "Three questions: your business, what you need, and when. WhatsApp opens with your message already written, so you just press send. No long forms.",
      keyword: "Book a commercial shoot in Amman",
    },
  },
}
