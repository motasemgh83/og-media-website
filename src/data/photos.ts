import type { SectorId, ServiceId, T } from "./types"

/** وصف كل صورة، لمن لا يراها ولجوجل. إذا بدّلت صورة فبدّل سطرها هنا. */
export const alts: Record<SectorId | ServiceId, T> = {
  restaurants: { ar: "طبق حمّص بالصنوبر ويد تغمس فيه", en: "A bowl of hummus with pine nuts and a hand dipping in" },
  shops: { ar: "متجر ملابس مضيء فيه علّاقات ممتلئة ونبتة كبيرة", en: "A bright clothes shop with full rails and a tall plant" },
  clinics: { ar: "مختصّة تعمل في عيادة هادئة ومرتّبة", en: "A specialist at work in a calm, tidy clinic" },
  "real-estate": { ar: "فيلا بيضاء بخطوط بسيطة وحديقة", en: "A white villa with simple lines and a garden" },
  salons: { ar: "يد تمسك فراشي مكياج أمام خلفية وردية", en: "A hand holding make-up brushes against a pink wall" },
  companies: { ar: "زاوية مبنى مكاتب تحت سماء زرقاء", en: "The corner of an office building under a blue sky" },
  "social-media-management": { ar: "هاتف على حامل صغير يصوّر أطباق سيراميك", en: "A phone on a small tripod filming ceramic plates" },
  photography: { ar: "مصوّر يصوّر منتجًا داخل استوديو", en: "A photographer shooting a product in a studio" },
  "video-production": { ar: "شخصان يصوّران فيديو في الصحراء بكاميرا سينمائية", en: "Two people filming in the desert with a cinema camera" },
  "motion-graphics": { ar: "لقطة من فيلم «زبونك يكتب لك»: فقاعات كُتب عليها «هلا»", en: "A frame from our film Your customer is typing: bubbles saying hello" },
  branding: { ar: "شعار OG Media مطبوع على ورقة بيضاء", en: "The OG Media logo printed on white paper" },
  "paid-ads": { ar: "يد تمسك هاتفًا عليه إعلان من أعمالنا", en: "A hand holding a phone that shows one of our ads" },
}
