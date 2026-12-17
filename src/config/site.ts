/**
 * معلومات OG Media.
 *
 * هذا هو الملف الوحيد الذي يجب ملؤه قبل نشر الموقع. كل الصفحات تقرأ منه.
 * الخانة الفارغة "" تختفي من الموقع وحدها، ولا يظهر مكانها شيء مخترع.
 *
 * live: false  = نسخة تجريبية. لا يفهرسها جوجل، وفي صفحة «أعمالنا» صور مؤقتة عليها كلمة «مؤقت».
 * live: true   = نسخة النشر. تختفي الأشياء المؤقتة، ولا يُبنى الموقع إذا نقص شيء أساسي.
 */
export const site = {
  live: false,

  /** ما دامت في الموقع صور من الإنترنت، يبقى في أسفل الصفحات سطر يقول ذلك. اجعلها false حين تصبح كل الصور من تصويركم. */
  stockPhotos: true,

  name: "OG Media",
  legalName: "OG Media Agency",

  /** النطاق (الدومين) من دون شرطة في آخره. */
  url: "https://ogmedia.online",

  /** رقم الواتساب بالصيغة الدولية من دون + ومن دون مسافات. مثال: 9627XXXXXXXX */
  whatsapp: "",
  /** رقم الاتصال بالصيغة الدولية. مثال: +9627XXXXXXXX */
  phone: "",
  email: "",

  address: {
    street: "",
    area: "",
    city: { ar: "عمّان", en: "Amman" },
    country: { ar: "الأردن", en: "Jordan" },
    /** رابط المكان على خرائط جوجل */
    map: "",
  },

  social: {
    instagram: "",
    tiktok: "",
    facebook: "",
    youtube: "",
    linkedin: "",
  },

  booking: {
    /** أيام الدوام: 0 الأحد، 1 الاثنين، 2 الثلاثاء، 3 الأربعاء، 4 الخميس، 5 الجمعة، 6 السبت */
    workDays: [6, 0, 1, 2, 3, 4] as number[],
    /** عدد الأيام المعروضة */
    daysShown: 6,
    slots: [
      { id: "morning", ar: "صباحًا", en: "morning", hours: "10:00–12:00" },
      { id: "noon", ar: "ظهرًا", en: "midday", hours: "12:00–15:00" },
      { id: "afternoon", ar: "عصرًا", en: "afternoon", hours: "15:00–18:00" },
    ],
  },
} as const

export type Site = typeof site

/** ما لا يُنشر الموقع من دونه. */
export function missingForLaunch(): string[] {
  const s = site as unknown as Record<string, string>
  const out: string[] = []
  if (s.url.endsWith(".example")) out.push("الدومين (url)")
  if (!/^\d{10,15}$/.test(s.whatsapp)) out.push("رقم الواتساب (whatsapp)")
  return out
}

/** أشياء مهمة لجوجل وللثقة، لكنها لا توقف النشر. */
export function niceToHave(): string[] {
  const out: string[] = []
  if (!site.phone) out.push("رقم الاتصال (phone)")
  if (!site.email) out.push("الإيميل (email)")
  if (!site.address.street) out.push("العنوان (address.street)")
  if (!site.address.map) out.push("رابط خرائط جوجل (address.map)")
  if (!Object.values(site.social).some(Boolean)) out.push("حسابات السوشيال ميديا (social)")
  return out
}
