import type { SectorId, T } from "./types"

export type Film = {
  slug: string
  title: T
  /** What it says, in one line. */
  line: T
  /** What we wanted people to feel or do. */
  idea: T
  /** The whole film in words, for people who cannot see or hear it. */
  described: T
  /** One frame we chose, at this second, and the reason. The reason names something you can see in it. */
  still: { at: number; why: T }
  seconds: number
  duration: string
  date: string
  /** Businesses this one speaks to first. */
  for: SectorId[]
}

/**
 * أفلام حقيقية من أعمال OG Media.
 * لإضافة فيلم: ضع الملفات في public/films، وأسماؤها في README.md، ثم أضف سطرًا هنا.
 */
export const films: Film[] = [
  {
    slug: "never-mind",
    title: { ar: "زبونك يكتب لك", en: "Your customer is typing" },
    line: { ar: "ثم زار صفحتك، فغيّر رأيه.", en: "Then they looked at your page, and changed their mind." },
    idea: {
      ar: "ثلاث نقاط تدلّ على أنه يكتب، ثم تتحوّل إلى عين تتفحّص صفحتك. كل صاحب محل يعرف هذه اللحظة: كان الزبون على وشك أن يرسل، ثم سكت. والفيلم يُريه السبب.",
      en: "Three typing dots become an eye looking over your page. Every owner knows the moment: the customer was about to write, then went quiet. The film shows why.",
    },
    described: {
      ar: "صوت امرأة شابة يقرأ الكلمات الظاهرة على الشاشة. فقاعة محادثة فيها ثلاث نقاط تتحوّل إلى عين. تنظر العين يمينًا ويسارًا فلا يعجبها شيء، ثم تنطفئ وتترك خلفها شبكة عنكبوت. بعدها تتدفّق مئة فقاعة كُتب عليها «هلا»، وتتجمّع في فقاعة كبيرة، ثم تصبح شعار OG Media.",
      en: "A woman's voice reads the words on screen. A chat bubble with three typing dots becomes an eye. It looks left and right, likes nothing and closes, leaving a spider's web. Then a hundred bubbles saying 'hello' pour in, gather into one big bubble and become the OG Media logo.",
    },
    still: {
      at: 2.9,
      why: {
        ar: "كانت هنا ثلاث نقاط تعني «يكتب الآن»، فصارت عينًا. وبؤبؤها عدسة كاميرا، لأن الزبون لا يقرأ صفحتك بل ينظر إليها، وفي لحظة يقرّر.",
        en: "A moment ago there were three typing dots here. Now there is an eye, and its pupil is a camera lens, because customers do not read your page. They look at it, and decide in a moment.",
      },
    },
    seconds: 18,
    duration: "PT17S",
    date: "2026-12-12",
    for: ["shops", "clinics", "salons"],
  },
  {
    slug: "bistahal",
    title: { ar: "طبقك يستحقّ أن يُرى", en: "Your food deserves to be seen" },
    line: { ar: "ألذّ أطباقك لا يطلبه أحد، لأن أحدًا لا يراه.", en: "Nobody orders your best dish, because nobody can see it." },
    idea: {
      ar: "بيتزا ساخنة في مطعم معتم وفارغ. تنفتح عليها عدسة، فتصل إلى كل الطاولات. لم نقل «نقدّم خدمات تصوير»، بل جعلنا صاحب المطعم يرى نفسه.",
      en: "A hot pizza in a dark, empty restaurant. A lens opens on it, and suddenly it is on every table. We never said 'we offer photography'. We let a restaurant owner recognise their own story.",
    },
    described: {
      ar: "صوت امرأة شابة يقرأ الكلمات الظاهرة على الشاشة. بيتزا ساخنة وحدها في مطعم فارغ ومعتم. ينطفئ الضوء فتختفي، ثم تنفتح عدسة كاميرا ويضيء المكان: الجميع يشير إليها، وتصل إلى كل الطاولات. وفي النهاية تصبح البيتزا شعار OG Media، مع دعوة إلى مراسلتنا وترك الباقي علينا.",
      en: "A woman's voice reads the words on screen. A hot pizza sits alone in a dark, empty restaurant. The light goes out and it disappears. Then a camera lens opens and the room lights up: everyone points at it and it lands on every table. The pizza turns into the OG Media logo with the line: message us, leave the rest to us.",
    },
    still: {
      at: 10.2,
      why: {
        ar: "كل الأيدي تشير إلى طبق واحد. هو الطبق نفسه الذي كان وحده في العتمة قبل ثوانٍ: لم يتغيّر فيه شيء، إلا أن الناس صاروا يرونه.",
        en: "Every hand points at one plate. It is the same plate that sat alone in the dark a few seconds earlier. Nothing about it changed, except that people can see it now.",
      },
    },
    seconds: 18,
    duration: "PT18S",
    date: "2026-12-12",
    for: ["restaurants"],
  },
  {
    slug: "from-0-to-og",
    title: { ar: "من الصفر إلى OG", en: "From 0 to OG" },
    line: { ar: "نشرتَ، وبقيتَ تعيد تحميل الصفحة.", en: "You posted, and kept hitting refresh." },
    idea: {
      ar: "الصفر وسهم إعادة التحميل لهما شكل شعارنا نفسه. والفيلم كله مبني على هذه المصادفة: الصفر الذي كان يحبطك يصبح نحن.",
      en: "A zero and a refresh arrow have the same shape as our logo. The whole film is built on that coincidence: the zero that let you down turns into us.",
    },
    described: {
      ar: "صوت امرأة شابة يقرأ الكلمات الظاهرة على الشاشة. إصبع يضغط سهم إعادة التحميل مرارًا بجانب صفر كبير لا يتغيّر. ثم يصبح الصفر دوّارًا فارغًا وملعبًا فارغًا. بعدها يمتلئ كل شيء بالناس والألوان، ويتحوّل الصفر والسهم إلى شعار OG Media، مع دعوة إلى مراسلتنا وتوديع الصفر.",
      en: "A woman's voice reads the words on screen. A finger keeps pressing a refresh arrow next to a big zero that never changes. It becomes an empty roundabout and an empty stadium. Then everything fills with people and colour, and the zero and the arrow become the OG Media logo with the line: message us and say goodbye to zero.",
    },
    still: {
      at: 2.7,
      why: {
        ar: "إصبع على سهم التحديث، وبجانبه صفر لا يتغيّر. كل من نشر وانتظر يعرف هذه الصورة. وانظر إلى الشكلين معًا: في آخر الفيلم يصيران شعار OG.",
        en: "A finger on the refresh arrow, beside a zero that will not move. Anyone who has posted and waited knows this picture. Now look at the two shapes together: at the end of the film they become the OG logo.",
      },
    },
    seconds: 17,
    duration: "PT16S",
    date: "2026-12-12",
    for: ["companies", "real-estate", "shops"],
  },
]

/**
 * صور مؤقتة من الإنترنت، تبيّن كيف ستبدو صفحة الأعمال.
 * تختفي وحدها حين يصبح live: true. بدّلها بأعمال حقيقية.
 */
export const placeholders: { img: string; kind: T }[] = [
  { img: "tmp-2", kind: { ar: "تصوير أطعمة", en: "Food photography" } },
  { img: "tmp-6", kind: { ar: "تصوير منتجات", en: "Product photography" } },
  { img: "tmp-5", kind: { ar: "تصوير عقارات", en: "Property photography" } },
  { img: "tmp-1", kind: { ar: "تصوير عطور", en: "Perfume photography" } },
  { img: "tmp-4", kind: { ar: "تصوير مقاهٍ", en: "Café photography" } },
  { img: "tmp-3", kind: { ar: "تصوير مستحضرات تجميل", en: "Cosmetics photography" } },
]

export const filmBySlug = (slug: string) => films.find((f) => f.slug === slug)!
