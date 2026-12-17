import type { SectorId, T } from "./types"

/** A reel idea: three shots and the reason it works. */
export type Idea = { id: string; title: T; shots: [T, T, T]; why: T }

const t = (ar: string, en: string): T => ({ ar, en })

export const SHOT_TIMES: [T, T, T] = [t("أول ثانيتين", "First 2 seconds"), t("4 ثوانٍ", "4 seconds"), t("آخر 4 ثوانٍ", "Last 4 seconds")]

export const ideas: Record<SectorId, Idea[]> = {
  restaurants: [
    {
      id: "no-words",
      title: t("صوت بلا كلام", "Sound, no words"),
      shots: [
        t("قرّب الكاميرا من الزيت وهو يغلي. من دون أي كلمة، الصوت وحده.", "Close on the oil as it sizzles. Not a word, only the sound."),
        t("السكين تقطع القشرة المقرمشة، والصوت واضح.", "The knife cuts through the crust, loud and clear."),
        t("يوضع الطبق على الطاولة، وتمتدّ إليه يد.", "The plate lands on the table and a hand reaches in."),
      ],
      why: t("الصوت يثير الجوع أكثر من أي وصف.", "Sound makes people hungrier than any description."),
    },
    {
      id: "forgotten-dish",
      title: t("الطبق الذي لا يطلبه أحد", "The dish nobody orders"),
      shots: [
        t("قائمة الطعام، وإصبع يمرّ باسم طبق ثم يتجاوزه.", "The menu. A finger passes one dish and moves on."),
        t("الطبق نفسه أثناء تحضيره، خطوة بخطوة.", "The same dish being made, step by step."),
        t("اللقمة الأولى، ووجه من تذوّقها. «الآن تعرف ما يفوتك.»", "The first bite and the face that follows. 'Now you know what you are missing.'"),
      ],
      why: t("يحبّ الناس اكتشاف ما فات غيرهم.", "People love discovering what others missed."),
    },
    {
      id: "before-opening",
      title: t("قبل أن نفتح", "Before we open"),
      shots: [
        t("المكان فارغ ومعتم، ثم يضيء مصباح واحد.", "The place is dark and empty. One light comes on."),
        t("عجين، وخضار، وأول قهوة في النهار. لقطات سريعة.", "Dough, greens, the first coffee of the day. Quick cuts."),
        t("يُفتح الباب ويدخل أول زبون.", "The door opens and the first customer walks in."),
      ],
      why: t("يُظهر جهدًا لا يراه الزبون، فيقدّره.", "It shows the effort guests never see, so they value it."),
    },
    {
      id: "from-above",
      title: t("من الأعلى", "From above"),
      shots: [
        t("طاولة فارغة، والكاميرا ثابتة فوقها.", "An empty table, camera fixed right above it."),
        t("تصل الأطباق واحدًا بعد الآخر حتى تمتلئ الطاولة.", "Plates arrive one after another until it is full."),
        t("أيدٍ كثيرة تمتدّ في اللحظة نفسها.", "Many hands reach in at the same moment."),
      ],
      why: t("لقطة واحدة تعرض قائمتك كلها في عشر ثوانٍ.", "One shot, and it shows your whole menu in ten seconds."),
    },
    {
      id: "table-question",
      title: t("سؤال للطاولة", "A question for the table"),
      shots: [
        t("على الشاشة: «لو اخترت طبقًا واحدًا حتى نهاية السنة، فما هو؟»", "On screen: 'One dish until the end of the year. Which one?'"),
        t("تمرّ ثلاثة أطباق، ثانية لكل منها.", "Three dishes go by, one second each."),
        t("«اكتب رقمه في التعليقات.» ولا شيء غير ذلك.", "'Write its number below.' That is all."),
      ],
      why: t("السؤال السهل يفتح باب التعليقات، والتعليقات توصل الفيديو إلى أشخاص جدد.", "An easy question opens comments, and comments bring the video to new people."),
    },
  ],
  shops: [
    {
      id: "packing",
      title: t("طلب قيد التجهيز", "An order being packed"),
      shots: [
        t("تصل رسالة طلب إلى الهاتف، وصوتها مسموع.", "An order message arrives on the phone, with its sound."),
        t("تُلفّ القطعة وتوضع في العلبة بهدوء.", "The item is wrapped and boxed, slowly."),
        t("بطاقة بخط اليد عليها اسم الزبونة، ثم تُغلق العلبة.", "A handwritten card with the customer's name. The box closes."),
      ],
      why: t("من يشاهدها يتخيّل العلبة وهي تصل إليه.", "Whoever watches imagines the box arriving at their door."),
    },
    {
      id: "in-hand",
      title: t("في اليد، لا على الرف", "In hand, not on the shelf"),
      shots: [
        t("المنتج على الرف. لقطة عادية جدًا.", "The product on a shelf. A very ordinary shot."),
        t("تأخذه يد، فنراه مستخدمًا في الشارع أو في البيت.", "A hand takes it, and it is in use on the street or at home."),
        t("عودة إلى الرف، والمكان فارغ.", "Back to the shelf. The spot is empty."),
      ],
      why: t("يشتري الناس الشيء حين يرون أنفسهم معه.", "People buy a thing when they see themselves with it."),
    },
    {
      id: "same-item-new-light",
      title: t("القطعة نفسها في ضوء آخر", "Same item, new light"),
      shots: [
        t("المنتج في إضاءة المحل العادية.", "The product under plain shop light."),
        t("تتغيّر الإضاءة أمام الكاميرا، من دون قطع.", "The light changes in front of the camera, no cut."),
        t("القطعة نفسها، وكل تفاصيلها ظاهرة.", "Same item, every detail visible."),
      ],
      why: t("يُظهر الجودة من دون أن تقول كلمة «جودة».", "It shows quality without saying the word."),
    },
    {
      id: "repeated-question",
      title: t("السؤال المتكرّر", "The question you always get"),
      shots: [
        t("«هل يوجد توصيل؟» أو «هل يبهت اللون؟» بخط كبير.", "'Do you deliver?' or 'Does it fade?' in big letters."),
        t("الجواب بالتجربة أمام الكاميرا، لا بالكلام.", "The answer shown on camera, not told."),
        t("«ما سؤالك التالي؟ اكتبه في التعليقات.»", "'Your next question? Write it below.'"),
      ],
      why: t("يجيب من أراد أن يسأل ولم يفعل.", "It answers the people who wanted to ask and did not."),
    },
    {
      id: "choose-for-me",
      title: t("اختر لي", "Choose for me"),
      shots: [
        t("قطعتان جنبًا إلى جنب. «أيّهما؟»", "Two items side by side. 'Which one?'"),
        t("كل قطعة بإطلالة مختلفة، ثانيتان لكل واحدة.", "Each with a different look, two seconds each."),
        t("«1 أم 2؟» والقطعة الفائزة يُقدَّم عليها عرض.", "'1 or 2?' and the winner goes on offer."),
      ],
      why: t("من يختار يشعر أن القطعة أصبحت له.", "Once people choose, the item already feels like theirs."),
    },
  ],
  clinics: [
    {
      id: "shy-question",
      title: t("سؤال تتردّد في طرحه", "A question you are shy to ask"),
      shots: [
        t("السؤال مكتوب على ورقة: «هل يؤلم؟»", "The question on a sheet of paper: 'Does it hurt?'"),
        t("يجيب الطبيب بجملتين وهو ينظر إلى الكاميرا.", "The doctor answers in two sentences, looking at the camera."),
        t("«لديك سؤال آخر؟ أرسله، والجواب في الفيديو القادم.»", "'Another question? Send it and we will answer in the next video.'"),
      ],
      why: t("يزيل الخوف قبل الموعد، والخوف هو ما يؤجّل الزيارة.", "It removes fear before the visit, and fear is what delays people."),
    },
    {
      id: "first-visit",
      title: t("ماذا يحدث في الزيارة الأولى", "What happens on a first visit"),
      shots: [
        t("باب العيادة بعين المريض، ويد تفتحه.", "The clinic door through the patient's eyes. A hand opens it."),
        t("الاستقبال، والكرسي، والأدوات المعقّمة. بهدوء.", "Reception, the chair, sterile tools. Calmly."),
        t("«20 دقيقة وتنتهي.» ضع الوقت الحقيقي لديك.", "'Twenty minutes and you are done.' Use your own real number."),
      ],
      why: t("من يعرف ما سيحدث يحجز بسهولة أكبر.", "Knowing what will happen makes booking easier."),
    },
    {
      id: "myth",
      title: t("خرافة أم حقيقة", "Myth or fact"),
      shots: [
        t("معلومة يردّدها الجميع، مكتوبة بخط كبير.", "A thing everyone repeats, in big letters."),
        t("يهزّ الطبيب رأسه نافيًا، ويذكر الصواب في سطر.", "The doctor shakes their head and gives the truth in one line."),
        t("«أرسلها إلى من قال لك ذلك.»", "'Send it to whoever told you that.'"),
      ],
      why: t("يشارك الناس ما يثبت أنهم على حق.", "People share what proves them right."),
    },
    {
      id: "who-greets-you",
      title: t("من سيستقبلك", "Who will greet you"),
      shots: [
        t("وجه موظف الاستقبال وهو يقول اسمه.", "The receptionist's face, saying their name."),
        t("كل فرد من الفريق: اسمه وجملة واحدة.", "Each team member: a name and one sentence."),
        t("الجميع عند الباب: «نحن في انتظارك.»", "Everyone at the door: 'We are expecting you.'"),
      ],
      why: t("يصبح المكان مألوفًا قبل أن تصل إليه.", "The place feels familiar before you arrive."),
    },
    {
      id: "one-tip",
      title: t("نصيحة في عشر ثوانٍ", "A ten-second tip"),
      shots: [
        t("خطأ يومي نرتكبه جميعًا، من دون كلام.", "An everyday mistake we all make, shown without words."),
        t("الحركة نفسها بالطريقة الصحيحة.", "The same action done right."),
        t("«احفظ الفيديو.» ثم اسم العيادة.", "'Save it.' And the clinic's name."),
      ],
      why: t("من يحفظه سيرى اسمك مرة أخرى.", "Whoever saves it will see your name again."),
    },
  ],
  "real-estate": [
    {
      id: "the-key",
      title: t("المفتاح", "The key"),
      shots: [
        t("مفتاح يدور في الباب، من مسافة قريبة جدًا.", "A key turns in the door, very close."),
        t("يُفتح الباب، وتسير الكاميرا بسرعة إنسان، لا بسرعة طائرة تصوير.", "The door opens and the camera walks at human pace, not drone pace."),
        t("تتوقّف عند أجمل نافذة في البيت.", "It stops at the best window in the house."),
      ],
      why: t("يجعل المشتري يدخل البيت، لا يتفرّج عليه.", "Buyers enter the home instead of looking at it."),
    },
    {
      id: "how-far",
      title: t("كم تبعد؟", "How far is it?"),
      shots: [
        t("باب العمارة، وساعة توقيت تبدأ العدّ.", "The building's door, and a timer starts."),
        t("السير إلى المدرسة والبقالة وموقف الحافلات، بتصوير مسرّع.", "Walking to the school, the supermarket, the bus. Sped up."),
        t("تتوقّف الساعة، والرقم يتحدّث عن نفسه.", "The timer stops. The number speaks for itself."),
      ],
      why: t("«قريب من الخدمات» كلام، أما الدقائق فدليل.", "'Close to services' is talk. Minutes are proof."),
    },
    {
      id: "golden-hour",
      title: t("ساعة الغروب", "Sunset hour"),
      shots: [
        t("غرفة المعيشة ظهرًا، في ضوء عادي.", "The living room at noon, ordinary light."),
        t("الكاميرا نفسها، والمكان نفسه، والشمس تغيب.", "Same camera, same spot, the sun goes down."),
        t("الشرفة، والمدينة تضيء.", "The balcony, and the city lights up."),
      ],
      why: t("يبيع الإحساس بالمكان، لا عدد الغرف.", "It sells how the place feels, not the number of rooms."),
    },
    {
      id: "not-in-photos",
      title: t("ثلاثة أشياء لا تظهر في الصور", "Three things photos do not show"),
      shots: [
        t("«لن تخبرك الصور بهذا.»", "'The photos will not tell you this.'"),
        t("خزائن مخفية، وشارع هادئ، وضغط الماء.", "Hidden storage, a quiet street, water pressure."),
        t("«تعال وشاهد الباقي بنفسك.»", "'Come and see the rest yourself.'"),
      ],
      why: t("الصراحة في التفاصيل تبني الثقة.", "Being open about details builds trust."),
    },
    {
      id: "window",
      title: t("ماذا ترى من النافذة", "What you see from the window"),
      shots: [
        t("ستارة مغلقة، ويد عليها.", "A closed curtain with a hand on it."),
        t("تُفتح الستارة ببطء.", "The curtain opens, slowly."),
        t("الإطلالة وحدها. السعر والمنطقة في الوصف.", "The view, nothing else. Price and area in the caption."),
      ],
      why: t("لحظة التشويق تُبقيهم حتى النهاية.", "A second of suspense keeps them to the end."),
    },
  ],
  salons: [
    {
      id: "from-behind",
      title: t("من الخلف", "From behind"),
      shots: [
        t("الشعر قبل العمل، من الخلف ومن دون وجه.", "Hair before, from behind, no face."),
        t("يوضع اللون، ويجري الماء، ويعمل المجفّف.", "Colour goes on, water runs, the dryer starts."),
        t("التفاتة واحدة، ويتحرّك الشعر.", "One turn, and the hair moves."),
      ],
      why: t("يُظهر العمل كاملًا ويحترم خصوصية الزبونة.", "It shows the whole job and respects the client's privacy."),
    },
    {
      id: "mixing-colour",
      title: t("مزج اللون", "Mixing the colour"),
      shots: [
        t("لونان في وعاء، من مسافة قريبة جدًا.", "Two colours in a bowl, very close."),
        t("تمزج الفرشاة حتى يظهر اللون المطلوب.", "The brush mixes until the shade appears."),
        t("اللون نفسه على الشعر في ضوء النهار.", "The same shade on hair in daylight."),
      ],
      why: t("لقطة المزج تستوقف المشاهد، والنتيجة تجعله يحفظ الفيديو.", "The mixing makes people stop, and the result makes them save it."),
    },
    {
      id: "home-mistake",
      title: t("الخطأ الأكثر شيوعًا في البيت", "The most common mistake at home"),
      shots: [
        t("حركة خاطئة نكرّرها جميعًا بمجفّف الشعر.", "A wrong move we all make with the dryer."),
        t("الطريقة الصحيحة، بيد خبيرة، وببطء.", "The right way, by an expert hand, slowly."),
        t("«جرّبيها الليلة.»", "'Try it tonight.'"),
      ],
      why: t("من تتعلّم منك شيئًا تأتمنك على شعرها.", "Teach someone a thing and they will trust you with their hair."),
    },
    {
      id: "scissors",
      title: t("صوت المقص", "The sound of scissors"),
      shots: [
        t("مقص يُفتح، ثم صمت.", "Scissors open. Silence."),
        t("قصّة بعد قصّة على إيقاع الموسيقى.", "Snip after snip, on the beat."),
        t("تدور المرآة وتظهر النتيجة.", "The mirror turns and the result appears."),
      ],
      why: t("الإيقاع يجعل الناس يشاهدونه مرتين.", "Rhythm makes people watch twice."),
    },
    {
      id: "open-slot",
      title: t("موعد متاح اليوم", "An open slot today"),
      shots: [
        t("كرسي فارغ والضوء مسلّط عليه.", "An empty chair with light on it."),
        t("ساعة على الحائط، ويد تشير إلى الوقت.", "A clock on the wall and a hand pointing at the time."),
        t("«من الأولى؟ راسلينا الآن.»", "'Who is first? Message now.'"),
      ],
      why: t("عرض حقيقي لليوم فقط، فلا يُؤجَّل. لا تستخدمه إلا إذا كان الموعد متاحًا فعلًا.", "It is real and only for today, so people act. Use it only when the slot is truly open."),
    },
  ],
  companies: [
    {
      id: "day-in-a-minute",
      title: t("يوم في عشر ثوانٍ", "A day in ten seconds"),
      shots: [
        t("تُضاء أنوار المكتب في الثامنة.", "The office lights come on at 8."),
        t("لقطة من كل ساعة، من الزاوية نفسها.", "One shot every hour from the same angle."),
        t("تُطفأ الأنوار، وعلى الشاشة: ما أنجزناه اليوم.", "Lights out, and on screen: what got done today."),
      ],
      why: t("يُظهر أشخاصًا يعملون، لا «رؤية ورسالة».", "It shows people working, not a mission statement."),
    },
    {
      id: "who-answers",
      title: t("من يردّ عليك؟", "Who answers you?"),
      shots: [
        t("هاتف يرنّ، ويد ترفعه.", "A phone rings and a hand picks it up."),
        t("يذكر الموظف اسمه وأكثر سؤال يصله.", "The person gives their name and the question they get most."),
        t("«في المرة القادمة حين تتصل، هذا أنا.»", "'Next time you call, this is me.'"),
      ],
      why: t("تصبح الشركة إنسانًا تعرفه.", "The company becomes a person you know."),
    },
    {
      id: "how-it-is-made",
      title: t("كيف يُصنع؟", "How is it made?"),
      shots: [
        t("المنتج أو الخدمة بالشكل النهائي، لقطة واحدة.", "The finished product or service, one shot."),
        t("عودة إلى الوراء: كل خطوة بترتيب معكوس.", "Everything in reverse, step by step."),
        t("أول ورقة بدأت فيها الفكرة.", "The first sheet of paper where it began."),
      ],
      why: t("العودة إلى الوراء تُبقي الفضول حتى النهاية.", "Running backwards keeps people curious to the end."),
    },
    {
      id: "one-number",
      title: t("رقم واحد", "One number"),
      shots: [
        t("رقم كبير على الشاشة من دون شرح.", "A big number on screen, no explanation."),
        t("يخمّن الناس معناه.", "People guess what it means."),
        t("الجواب: حقيقة من عملكم.", "The answer: something real from your work."),
      ],
      why: t("الرقم وحده يجعل المشاهد ينتظر الجواب.", "A number alone makes people wait for the answer."),
    },
    {
      id: "lesson",
      title: t("خطأ تعلّمنا منه", "A mistake that taught us"),
      shots: [
        t("«خسرنا زبونًا مرة لأن…» ثم وقفة.", "'We once lost a client because...' and a pause."),
        t("ما الذي حدث، بصراحة وإيجاز.", "What happened, honestly and briefly."),
        t("ما الذي تغيّر منذ ذلك اليوم.", "What has changed since."),
      ],
      why: t("الصراحة نادرة في صفحات الشركات، ولذلك تلفت النظر.", "Honesty is rare on company pages, so it stands out."),
    },
  ],
}
