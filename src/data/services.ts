import type { QA, ServiceId, T } from "./types"

export type Service = {
  id: ServiceId
  /** Short name for menus and chips. */
  name: T
  /** For links, where people search with other words than the name. */
  link?: T
  /** Short form for the booking buttons and message. */
  short: T
  /** The one thing the customer gets out of it. */
  promise: T
  /** One plain line for lists. */
  line: T
  intro: T
  /** What it includes. Each item: the thing, then what it means for the customer. */
  includes: { what: T; why: T }[]
  steps: T[]
  /** What makes the job cost more, and what makes it cost less. */
  price: { up: T[]; down: T[] }
  faq: QA[]
}

export const services: Service[] = [
  {
    id: "social-media-management",
    name: { ar: "إدارة وسائل التواصل الاجتماعي", en: "Social media management" },
    link: { ar: "إدارة صفحات السوشيال ميديا", en: "Social media management" },
    short: { ar: "إدارة الصفحات", en: "Social media management" },
    promise: {
      ar: "تبقى صفحتك نشطة، وتتفرّغ أنت لعملك.",
      en: "Your page keeps working while you get on with yours.",
    },
    line: {
      ar: "نخطّط ونكتب ونصمّم وننشر، فتبقى صفحتك حاضرة دائمًا.",
      en: "We plan, write, design and post. Your page never goes quiet.",
    },
    intro: {
      ar: "يزور الزبون صفحتك قبل أن يراسلك. فإذا وجد أن آخر منشور مضى عليه ثلاثة أشهر، غيّر رأيه من غير أن تعلم. نتولّى إدارة صفحاتك على إنستغرام وفيسبوك وتيك توك، ونجعلها تتحدّث عنك كما يجب كل أسبوع.",
      en: "Your customer checks your page before they message you. If the last post is three months old, they change their mind and you never find out. We take over your Instagram, Facebook and TikTok and make sure they speak well of you every week.",
    },
    includes: [
      {
        what: { ar: "خطة محتوى شهرية", en: "A monthly content plan" },
        why: { ar: "ترى محتوى الشهر كاملًا قبل نشر أول منشور.", en: "You see the whole month before the first post goes out." },
      },
      {
        what: { ar: "تصميم المنشورات والقصص", en: "Post and story design" },
        why: { ar: "شكل موحّد يعرفك الناس به من النظرة الأولى.", en: "One look people recognise at a glance." },
      },
      {
        what: { ar: "كتابة المحتوى بالعربية والإنجليزية", en: "Copy in Arabic and English" },
        why: { ar: "كلمات قريبة من زبائنك، بعيدة عن لغة الكتيّبات.", en: "Words your customers would use, not brochure talk." },
      },
      {
        what: { ar: "ريلز وصور وفق الخطة", en: "Reels and photos to match the plan" },
        why: { ar: "لكل منشور سبب، ولا مكان للحشو.", en: "Every post has a reason. No filler." },
      },
      {
        what: { ar: "نشر في مواعيد ثابتة", en: "Posting on a steady schedule" },
        why: { ar: "فيعتاد الناس على رؤيتك.", en: "People get used to seeing you." },
      },
      {
        what: { ar: "تقرير في نهاية كل شهر", en: "A report at the end of the month" },
        why: { ar: "ما الذي نجح، وما الذي لم ينجح، وما الذي سنغيّره. في صفحة واحدة.", en: "What worked, what did not, what changes next. On one page." },
      },
    ],
    steps: [
      { ar: "تحدّثنا عن عملك وعن زبائنك.", en: "You tell us about your business and who buys from you." },
      { ar: "نراجع صفحتك الحالية ونخبرك بما ينقصها.", en: "We review your page and tell you what it is missing." },
      { ar: "نرسل إليك خطة الشهر الأول، وتوافق عليها.", en: "We send the first month's plan and you approve it." },
      { ar: "ننفّذ وننشر، وأنت تتابع.", en: "We produce and post. You watch it happen." },
    ],
    price: {
      up: [
        { ar: "منصّة إضافية", en: "One more platform" },
        { ar: "منشورات أكثر في الشهر", en: "More posts a month" },
        { ar: "تصوير وريلز كل شهر، لا تصميم فقط", en: "Filming and reels every month, not design alone" },
      ],
      down: [
        { ar: "البدء بمنصّة واحدة", en: "Starting with one platform" },
        { ar: "صور وفيديوهات جاهزة لديك", en: "Photos and videos you already have" },
        { ar: "خطة يوافق عليها شخص واحد", en: "A plan that one person approves" },
      ],
    },
    faq: [
      {
        q: { ar: "كم تكلفة إدارة صفحات السوشيال ميديا في الأردن؟", en: "How much does social media management cost in Jordan?" },
        a: {
          ar: "تعتمد التكلفة على ثلاثة أمور: عدد المنصّات، وعدد المنشورات في الشهر، وما إذا كنت تحتاج إلى تصوير وريلز أو إلى تصميم فقط. احجز موعدًا، ونرسل إليك سعرًا واضحًا يخصّ عملك قبل أن نبدأ.",
          en: "It depends on three things: how many platforms, how many posts a month, and whether you need filming or design only. Book a time and we will send a clear price for your business before anything starts.",
        },
      },
      {
        q: { ar: "هل أستطيع رؤية المنشورات قبل نشرها؟", en: "Can I see posts before they go out?" },
        a: { ar: "بالتأكيد. لا يُنشر شيء باسمك قبل موافقتك.", en: "Of course. Nothing goes out under your name until you approve it." },
      },
      {
        q: { ar: "لديّ صفحة قديمة ومهجورة. هل أبدأ من جديد؟", en: "My page is old and quiet. Should I start over?" },
        a: {
          ar: "لا، في الغالب. نرتّب الموجود أولًا: الصورة والوصف وأول تسعة منشورات، ثم نبني عليه. وهكذا تحتفظ بمتابعيك.",
          en: "Usually no. We tidy what is there first: picture, bio, the top nine posts, then build on it. You keep your followers.",
        },
      },
    ],
  },
  {
    id: "photography",
    name: { ar: "تصوير المنتجات والأطعمة", en: "Product and food photography" },
    short: { ar: "تصوير", en: "Photography" },
    promise: { ar: "لا يطلب الناس ما لم يروه.", en: "People do not order what they have not seen." },
    line: {
      ar: "صور يتوقّف عندها من يمرّ بها.",
      en: "Photos that make people stop scrolling.",
    },
    intro: {
      ar: "الطبق نفسه يبدو طبقًا آخر في الإضاءة الصحيحة. نصوّر أطباقك ومنتجاتك كما هي فعلًا، في أجمل ضوء ومن أفضل زاوية، ونسلّمك صورًا جاهزة لقائمة الطعام (المنيو) وتطبيقات التوصيل والمتجر الإلكتروني ووسائل التواصل.",
      en: "The same dish looks different in the right light. We shoot your food and products as they really are, at their best angle and in their best light, and hand over photos ready for the menu, delivery apps, your online store and social media.",
    },
    includes: [
      {
        what: { ar: "تصوير الأطعمة والمطاعم", en: "Food and restaurant photography" },
        why: { ar: "الإضاءة جاهزة قبل خروج الطبق من المطبخ، فنصوّره في أفضل حالاته.", en: "Lights ready before the plate leaves the kitchen, so it is shot at its best." },
      },
      {
        what: { ar: "تصوير المنتجات على خلفية بيضاء", en: "Products on a white background" },
        why: { ar: "صور نظيفة وموحّدة للملابس وكل منتجات متجرك الإلكتروني.", en: "Clean, consistent photos of clothing and everything else in your online store." },
      },
      {
        what: { ar: "صور أجواء", en: "Lifestyle photos" },
        why: { ar: "المنتج أثناء استخدامه، ليتخيّله الزبون في بيته.", en: "The product in use, so the customer pictures it at home." },
      },
      {
        what: { ar: "تعديل الألوان والتفاصيل", en: "Colour and detail retouching" },
        why: { ar: "ألوان مطابقة للحقيقة، فيعرف الزبون ما سيصله.", en: "True colours, so customers know what will arrive." },
      },
      {
        what: { ar: "مقاسات جاهزة لكل مكان", en: "Sizes for every place you post" },
        why: { ar: "قائمة الطعام وتطبيق التوصيل والمتجر والقصص، من دون قصّ يشوّه الصورة.", en: "Menu, delivery app, store, story. No awkward cropping." },
      },
    ],
    steps: [
      { ar: "تخبرنا بما تريد تصويره وبعدد القطع.", en: "You tell us what needs shooting and how many pieces." },
      { ar: "نتّفق على الأجواء والزوايا من صور مرجعية.", en: "We agree on the mood and angles using reference pictures." },
      { ar: "في يوم التصوير: عليك التجهيز، وعلينا الإضاءة.", en: "Shoot day: you prepare, we take care of the light." },
      { ar: "تختار، فنعدّل ونسلّم بجميع المقاسات.", en: "You choose, we retouch and deliver in every size." },
    ],
    price: {
      up: [
        { ar: "قطع أو أطباق أكثر", en: "More pieces or dishes" },
        { ar: "صور أجواء فيها ديكور أو أشخاص", en: "Lifestyle photos with props or people" },
        { ar: "أكثر من مكان", en: "More than one place" },
      ],
      down: [
        { ar: "خلفية واحدة لكل القطع", en: "One background for every piece" },
        { ar: "كل شيء في يوم واحد ومكان واحد", en: "Everything in one day and one place" },
        { ar: "منتجات جاهزة ونظيفة عند وصولنا", en: "Products clean and ready when we arrive" },
      ],
    },
    faq: [
      {
        q: { ar: "كم سعر تصوير المنتجات؟", en: "How much does product photography cost?" },
        a: {
          ar: "يعتمد السعر على عدد القطع، ونوع التصوير (خلفية بيضاء أو أجواء)، ومكانه. أخبرنا بعدد القطع، ونرسل إليك السعر.",
          en: "It depends on how many pieces, the type of shot (white background or lifestyle) and where we shoot. Tell us how many you have and we will send a price.",
        },
      },
      {
        q: { ar: "هل أستطيع تصوير منتجاتي بالهاتف؟", en: "Can I shoot my products with my phone?" },
        a: {
          ar: "للقصص اليومية، نعم: قرب نافذة، ومن دون فلاش، وبعد مسح العدسة. أما في قائمة الطعام والمتجر فيظهر فرق الإضاءة، والزبون يقارن.",
          en: "For daily stories, yes: next to a window, no flash, and wipe the lens first. For a menu or a store the difference in light shows, and customers compare.",
        },
      },
      {
        q: { ar: "ماذا أجهّز قبل يوم التصوير؟", en: "What should I prepare before the shoot?" },
        a: {
          ar: "منتجات نظيفة من دون ملصقات الأسعار، أو قائمة مرتّبة بالأطباق. ونرسل إليك ما بقي في ورقة قبل التصوير بيوم.",
          en: "Clean products without price stickers, or a list of dishes in order. We send you a checklist for the rest the day before.",
        },
      },
    ],
  },
  {
    id: "video-production",
    name: { ar: "إنتاج الفيديو والريلز", en: "Video and reels" },
    short: { ar: "فيديو وريلز", en: "Video and reels" },
    promise: { ar: "أول ثانيتين تحسمان القرار، ومنهما نبدأ.", en: "The first two seconds decide. That is where we start." },
    line: {
      ar: "ريلز وإعلانات تشدّ المشاهد من أول ثانية.",
      en: "Reels and ads that hold attention from the first second.",
    },
    intro: {
      ar: "الفيديو الجيد يبدأ بفكرة لا بكاميرا. نكتب الفكرة ونصوّرها ونتولّى المونتاج والصوت، ونسلّمك فيديو جاهزًا للنشر: ريلز، أو إعلانًا، أو فيديو تعريفيًا بشركتك.",
      en: "Good video starts with an idea, not a camera. We write it, shoot it, cut it and mix the sound, and hand over something ready to post: a reel, an ad, or a film about your company.",
    },
    includes: [
      {
        what: { ar: "فكرة وسيناريو", en: "Idea and script" },
        why: { ar: "تعرف النتيجة قبل أن نبدأ التصوير.", en: "You know what you are getting before we shoot." },
      },
      {
        what: { ar: "تصوير ريلز", en: "Reels" },
        why: { ar: "تصوير عمودي من البداية، لا فيديو مقصوص.", en: "Shot vertical from the start, not cropped later." },
      },
      {
        what: { ar: "إعلانات فيديو", en: "Video ads" },
        why: { ar: "رسالة واحدة، وطلب واحد واضح.", en: "One message and one clear ask." },
      },
      {
        what: { ar: "فيديو تعريفي للشركات", en: "Company films" },
        why: { ar: "من أنتم وكيف تعملون، في دقيقة.", en: "Who you are and how you work, in a minute." },
      },
      {
        what: { ar: "مونتاج وصوت وترجمة", en: "Editing, sound and subtitles" },
        why: { ar: "يُفهم حتى والصوت مغلق.", en: "It makes sense even on mute." },
      },
    ],
    steps: [
      { ar: "نتحدّث: ماذا تريد أن يفعل الناس بعد المشاهدة؟", en: "We talk: what should people do after watching?" },
      { ar: "نرسل إليك الفكرة مكتوبة، لقطة بلقطة.", en: "We send the idea in writing, shot by shot." },
      { ar: "نصوّر في يوم نتّفق عليه.", en: "We film on an agreed day." },
      { ar: "نرسل نسخة أولى، ونأخذ بملاحظاتك، ثم نسلّم.", en: "We send a first cut, you give notes, we deliver." },
    ],
    price: {
      up: [
        { ar: "أكثر من موقع تصوير", en: "More than one location" },
        { ar: "ممثلون أمام الكاميرا", en: "Actors on camera" },
        { ar: "يوم تصوير إضافي", en: "An extra shooting day" },
      ],
      down: [
        { ar: "عدّة فيديوهات في يوم واحد", en: "Several videos in one day" },
        { ar: "التصوير في مكانك", en: "Filming at your place" },
        { ar: "فكرة نتّفق عليها قبل التصوير", en: "An idea we agree on before filming" },
      ],
    },
    faq: [
      {
        q: { ar: "كم تكلفة الفيديو أو الريلز؟", en: "How much does a video or reel cost?" },
        a: {
          ar: "تعتمد على الفكرة: عدد اللقطات، وعدد المواقع، ووجود أشخاص أمام الكاميرا. وحين نفهم ما تريد، نرسل إليك سعر الفيديو كاملًا، لا سعر الساعة.",
          en: "It depends on the idea: how many shots, how many places, and whether there are people on camera. Once we know what you need we price the whole video, not the hour.",
        },
      },
      {
        q: { ar: "هل يجب أن أظهر في الفيديو؟", en: "Do I have to be on camera?" },
        a: {
          ar: "لا. كثير من أقوى الفيديوهات لا يظهر فيها وجه: يدان ومنتج وصوت. وإن رغبت في الظهور، ساعدناك على أن تكون مرتاحًا.",
          en: "No. Many of the strongest videos show no face at all: hands, the product, sound. If you would like to appear, we help you feel at ease.",
        },
      },
      {
        q: { ar: "كم ينبغي أن يكون طول الريلز؟", en: "How long should a reel be?" },
        a: {
          ar: "بقدر ما تحتاج إليه الفكرة، من دون ثانية زائدة. ولا يصل أيّ من أفلامنا في هذا الموقع إلى عشرين ثانية.",
          en: "As long as the idea needs and not a second more. None of our own films on this site reaches twenty seconds.",
        },
      },
    ],
  },
  {
    id: "motion-graphics",
    name: { ar: "موشن جرافيك ومونتاج", en: "Motion graphics and editing" },
    short: { ar: "موشن جرافيك", en: "Motion graphics" },
    promise: { ar: "حين لا تكفي الكاميرا، نرسم الفكرة ونحرّكها.", en: "When a camera is not enough, we draw it and make it move." },
    line: {
      ar: "فكرة صعبة تُفهم في عشر ثوانٍ.",
      en: "A hard idea, understood in ten seconds.",
    },
    intro: {
      ar: "بعض الأشياء لا يمكن تصويرها: فكرة، أو خدمة، أو رقم، أو إحساس. والموشن جرافيك يجعلها مرئية. الأفلام الثلاثة في هذا الموقع صُنعت بهذه الطريقة من بدايتها إلى نهايتها، رسمًا وحركةً وصوتًا.",
      en: "Some things cannot be filmed: an idea, a service, a number, a feeling. Motion graphics make them visible. The three films on this site were made this way from start to finish: drawn, animated and mixed.",
    },
    includes: [
      {
        what: { ar: "فكرة ونص", en: "Idea and script" },
        why: { ar: "جملة واحدة تصل، قبل أي رسم.", en: "One line that lands, before a single frame is drawn." },
      },
      {
        what: { ar: "تصميم المشاهد بألوانك", en: "Scenes in your colours" },
        why: { ar: "يعرف الناس أنه لك، حتى من دون شعار.", en: "It looks like you even without the logo." },
      },
      {
        what: { ar: "تحريك", en: "Animation" },
        why: { ar: "كل حركة تقول شيئًا، ولا شيء للزينة.", en: "Every movement says something. None of it is decoration." },
      },
      {
        what: { ar: "تعليق صوتي باللهجة الأردنية", en: "Voice-over in Jordanian Arabic" },
        why: { ar: "صوت يتحدّث كما يتحدّث زبائنك.", en: "A voice that sounds like your customers." },
      },
      {
        what: { ar: "مونتاج للفيديوهات المتوفّرة لديك", en: "Editing for footage you already have" },
        why: { ar: "أرسل ما صوّرته، ونحوّله إلى ريلز.", en: "Send what you filmed and we turn it into reels." },
      },
    ],
    steps: [
      { ar: "تخبرنا بالشيء الذي لا يفهمه الناس عنك.", en: "You tell us what people never quite get about you." },
      { ar: "نكتب الفكرة ونرسم المشهد الأول.", en: "We write the idea and draw the first scene." },
      { ar: "توافق على الشكل، فنحرّك الباقي.", en: "You approve the look and we animate the rest." },
      { ar: "نضيف الصوت، ونسلّم بمقاس كل منصّة.", en: "We add sound and deliver in every platform's size." },
    ],
    price: {
      up: [
        { ar: "مشاهد أكثر تُرسم من الصفر", en: "More scenes drawn from nothing" },
        { ar: "فيلم أطول", en: "A longer film" },
        { ar: "شخصيات وتفاصيل دقيقة", en: "Characters and fine detail" },
      ],
      down: [
        { ar: "فكرة يكفيها مشهد واحد", en: "An idea that needs a single scene" },
        { ar: "شعار وألوان جاهزة لديك", en: "A logo and colours you already have" },
        { ar: "الموافقة على الشكل قبل التحريك", en: "Approving the look before we animate" },
      ],
    },
    faq: [
      {
        q: { ar: "كم سعر فيديو الموشن جرافيك؟", en: "How much does a motion graphics video cost?" },
        a: {
          ar: "يعتمد السعر على الطول وعلى كمية الرسم: فبعض الأفكار يكفيها مشهد واحد، وبعضها يحتاج إلى عشرة. أخبرنا بما تريد قوله، ونعطيك سعرًا واضحًا.",
          en: "It depends on length and on how much drawing it takes: some ideas need one scene, others need ten. Tell us what you want to say and we will give you a clear price.",
        },
      },
      {
        q: { ar: "ما الفرق بين الموشن جرافيك والمونتاج؟", en: "What is the difference between motion graphics and editing?" },
        a: {
          ar: "المونتاج يرتّب فيديو مصوّرًا، أما الموشن جرافيك فيصنع الصورة من الصفر: رسم يتحرّك. وكثيرًا ما نجمع بينهما.",
          en: "Editing arranges footage that was filmed. Motion graphics create the picture from nothing: drawings that move. We often mix the two.",
        },
      },
    ],
  },
  {
    id: "branding",
    name: { ar: "هوية بصرية وقوائم طعام", en: "Branding and menu design" },
    link: { ar: "تصميم لوجو وهوية بصرية", en: "Branding and logo design" },
    short: { ar: "هوية بصرية", en: "Branding" },
    promise: { ar: "يعرفونك من بعيد، قبل أن يقرؤوا اسمك.", en: "They know it is you before they read the name." },
    line: {
      ar: "شعار وألوان وقائمة طعام تقول الشيء نفسه.",
      en: "Logo, colours and menu that all say the same thing.",
    },
    intro: {
      ar: "الهوية أكثر من شعار. إنها السبب الذي يجعل الناس يميّزونك بين عشرة محلات في الشارع نفسه. نصمّم الشعار والألوان والخطوط وقائمة الطعام، ونضع قواعد بسيطة تُبقي كل شيء متناسقًا.",
      en: "An identity is more than a logo. It is why people pick you out of ten shops on the same street. We design the logo, colours, type and menu, with simple rules that keep everything looking like one place.",
    },
    includes: [
      {
        what: { ar: "تصميم شعار (لوجو)", en: "Logo design" },
        why: { ar: "يناسب لافتة كبيرة وأيقونة صغيرة.", en: "Works on a shop sign and on a tiny icon." },
      },
      {
        what: { ar: "ألوان وخطوط للعربية والإنجليزية", en: "Colours and type, Arabic and English" },
        why: { ar: "تبدو اللغتان من عائلة واحدة.", en: "Both languages look like family." },
      },
      {
        what: { ar: "تصميم قائمة طعام (منيو)", en: "Menu design" },
        why: { ar: "يجد الزبون ما تريد أن يجده.", en: "Guests find what you want them to find." },
      },
      {
        what: { ar: "قائمة إلكترونية برمز QR", en: "Digital menu with a QR code" },
        why: { ar: "تغيّر السعر من دون طباعة جديدة.", en: "Change a price without printing again." },
      },
      {
        what: { ar: "قوالب لوسائل التواصل", en: "Social media templates" },
        why: { ar: "يستطيع أي فرد من فريقك أن ينشر بالشكل نفسه.", en: "Anyone on your team can post and it still looks right." },
      },
      {
        what: { ar: "دليل استخدام في صفحة واحدة", en: "One-page brand guide" },
        why: { ar: "تعرف المطبعة ويعرف فريقك ما ينبغي فعله.", en: "The printer and your team know what to do." },
      },
    ],
    steps: [
      { ar: "نتحدّث عنك: بماذا تريد أن يشعر الناس حين يرونك؟", en: "We talk about you: what should people feel when they see you?" },
      { ar: "نعرض عليك اتجاهين واضحين، لا عشرين.", en: "We show you two clear directions, not twenty." },
      { ar: "تختار، فنعدّل ونجرّبه على أشياء حقيقية: كيس ولافتة وقائمة طعام.", en: "You choose, we refine, and we test it on real things: a bag, a sign, a menu." },
      { ar: "نسلّمك جميع الملفات، وتصبح ملكك.", en: "We hand over all the files and they are yours." },
    ],
    price: {
      up: [
        { ar: "هوية كاملة، لا شعار وحده", en: "A full identity, not a logo alone" },
        { ar: "قائمة طعام بأصناف كثيرة أو بلغتين", en: "A long menu, or one in two languages" },
        { ar: "لافتات وأكياس ومطبوعات", en: "Signs, bags and print" },
      ],
      down: [
        { ar: "هوية موجودة نبني عليها", en: "An identity we can build on" },
        { ar: "أصناف وأسعار مكتوبة ومراجعة", en: "Dishes and prices written and checked" },
        { ar: "شخص واحد يختار الاتجاه", en: "One person who chooses the direction" },
      ],
    },
    faq: [
      {
        q: { ar: "كم سعر تصميم شعار (لوجو) في الأردن؟", en: "How much does a logo cost in Jordan?" },
        a: {
          ar: "يختلف السعر بين شعار وحده وهوية كاملة مع قائمة طعام وقوالب. أخبرنا بما لديك وما ينقصك، ونرسل إليك سعرًا محدّدًا.",
          en: "It depends whether you need a logo alone or a full identity with a menu and templates. Tell us what you have and what is missing and we will send a fixed price.",
        },
      },
      {
        q: { ar: "لديّ شعار أحبّه. هل يمكنكم تصميم قائمة الطعام فقط؟", en: "I have a logo and I like it. Can you do just the menu?" },
        a: { ar: "بالتأكيد. نبني القائمة على هويتك الحالية.", en: "Of course. We build the menu on the identity you already have." },
      },
      {
        q: { ar: "ما الفرق بين الشعار والهوية البصرية؟", en: "What is the difference between a logo and an identity?" },
        a: {
          ar: "الشعار هو العلامة، والهوية كل ما حولها: الألوان والخط والصور وطريقة الترتيب. الشعار يعرّف بك، والهوية تجعلك حاضرًا في الذاكرة.",
          en: "The logo is the sign. The identity is everything around it: colours, type, pictures and layout. A logo names you. An identity makes you memorable.",
        },
      },
    ],
  },
  {
    id: "paid-ads",
    name: { ar: "إعلانات ممولة", en: "Paid ads" },
    short: { ar: "إعلانات ممولة", en: "Paid ads" },
    promise: { ar: "تعرف أين ذهب كل دينار.", en: "You know where every dinar went." },
    line: {
      ar: "يصل إعلانك إلى من قد يشتري، لا إلى أي شخص.",
      en: "Your ad reaches people who might buy, not just anyone.",
    },
    intro: {
      ar: "زر «ترويج المنشور» سهل، لكنه كثيرًا ما ينفق مالك بلا فائدة. نُعدّ لك حملة بهدف واحد وإعلانًا صُنع ليستوقف الناس، ونقيسها بالرقم الذي يهمّك: كم رسالة أو طلبًا وصلك، وكم كلّفك كل منها.",
      en: "The boost button is easy, and often spends your money for nothing. We set up a campaign with one goal and an ad made to stop people, then measure it by the number you care about: how many messages or orders came in and what each one cost.",
    },
    includes: [
      {
        what: { ar: "إعلانات فيسبوك وإنستغرام", en: "Facebook and Instagram ads" },
        why: { ar: "يراسلك الزبون بضغطة واحدة.", en: "One tap and the customer is in your messages." },
      },
      {
        what: { ar: "إعلانات تيك توك", en: "TikTok ads" },
        why: { ar: "إعلان يشبه محتوى تيك توك، ولا يقاطعه.", en: "An ad that feels like TikTok instead of interrupting it." },
      },
      {
        what: { ar: "إعلانات جوجل", en: "Google ads" },
        why: { ar: "تظهر لمن يبحث عنك الآن.", en: "You show up when someone is already looking." },
      },
      {
        what: { ar: "تصميم الإعلان نفسه", en: "The ad itself" },
        why: { ar: "لا ميزانية تنقذ إعلانًا ضعيفًا.", en: "No budget can rescue a weak ad." },
      },
      {
        what: { ar: "تجربة أكثر من نسخة", en: "Testing more than one version" },
        why: { ar: "نوقف ما يخسر، ونزيد ما ينجح.", en: "We stop what loses and grow what wins." },
      },
      {
        what: { ar: "تقرير بلغة مفهومة", en: "A report you can read" },
        why: { ar: "كم أنفقنا، وكم رسالة وصلت، وما الخطوة التالية.", en: "What we spent, how many messages came, what we do next." },
      },
    ],
    steps: [
      { ar: "نحدّد هدفًا واحدًا: رسائل أو طلبات أو زيارات.", en: "We set one goal: messages, orders or visits." },
      { ar: "نُعدّ الإعلان ونحدّد من سيراه.", en: "We prepare the ad and choose who sees it." },
      { ar: "نطلق الحملة ونمنحها وقتًا لتتعلّم قبل أن نحكم عليها.", en: "We launch and let it learn before judging." },
      { ar: "نقرأ الأرقام معًا ونقرّر.", en: "We read the numbers together and decide." },
    ],
    price: {
      up: [
        { ar: "أكثر من منصّة في الوقت نفسه", en: "More than one platform at a time" },
        { ar: "أكثر من هدف أو منتج", en: "More than one goal or product" },
        { ar: "إعلانات تحتاج إلى تصوير جديد", en: "Ads that need new filming" },
      ],
      down: [
        { ar: "هدف واحد ومنصّة واحدة للبداية", en: "One goal and one platform to start" },
        { ar: "صور وفيديوهات تصلح للإعلان", en: "Photos and videos that suit an ad" },
        { ar: "حساب إعلانات جاهز لديك", en: "An ad account that is already set up" },
      ],
    },
    faq: [
      {
        q: { ar: "كم سعر الإعلان الممول؟", en: "How much does a paid ad cost?" },
        a: {
          ar: "لا يوجد سعر ثابت للإعلان نفسه: أنت تحدّد الميزانية، والمنصّة توزّعها. أما أجر عملنا فمنفصل عنها، ونكتبه لك قبل أن نبدأ. والمهم ليس ما تدفعه، بل ما تكلّفك الرسالة الواحدة. وفي الموعد نقترح عليك رقمًا تبدأ به.",
          en: "There is no fixed price for the ad itself: you set the budget and the platform spreads it. Our fee is separate, and you get it in writing before we start. What matters is not what you pay but what each message costs you. We will suggest a starting number when we talk.",
        },
      },
      {
        q: { ar: "لماذا لم يجلب لي ترويج المنشور زبائن؟", en: "Why did boosting a post bring me no customers?" },
        a: {
          ar: "لأن الترويج السريع يميل إلى التفاعل: إعجابات ومشاهدات. فإذا كان هدفك الرسائل أو المبيعات، وجب أن تُبنى الحملة على هذا الهدف من البداية.",
          en: "A quick boost tends to chase reactions: likes and views. If you want messages or sales, the campaign has to be built around that from the start.",
        },
      },
      {
        q: { ar: "متى أعرف إن كان الإعلان ناجحًا؟", en: "How soon will I know if an ad works?" },
        a: {
          ar: "امنحه نحو أسبوع من دون تغيير يومي. فقبل ذلك لا تكون الأرقام قد استقرّت.",
          en: "Give it about a week without changing it daily. Before that, the numbers are still settling.",
        },
      },
    ],
  },
]

export const serviceById = (id: ServiceId) => services.find((s) => s.id === id)!
