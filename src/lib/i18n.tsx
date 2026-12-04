import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "en" | "ar";

const en = {
  brand: "AC Italian Collection",
  tagline: "Hand-Painted in Italy. Curated in Dubai.",
  langSwitch: "عربي",
  heroTitle: "Hand-Painted Italian Porcelain, Now in Jumeirah.",
  heroSub:
    "Heirloom coffee sets, tea sets and serving pieces, handmade in Italy. Visit our Jumeirah Centre boutique or order on WhatsApp with delivery across the UAE.",
  orderWa: "Order on WhatsApp",
  visit: "Visit the Boutique",
  trust: ["Made in Italy 🇮🇹", "Hand-Painted Pieces", "Delivery Across the UAE", "21K+ on Instagram"],
  occasionsEyebrow: "Shop by Occasion",
  occasionsTitle: "Italian porcelain for every Dubai moment",
  askWa: "Ask on WhatsApp",
  occasions: [
    { key: "majlis", title: "The Majlis Collection", text: "Arabic coffee (gahwa) and tea sets, date bowls and serving trays." },
    { key: "ramadan", title: "Ramadan & Eid Gifting", text: "Gift-ready sets for family and hosts." },
    { key: "wedding", title: "Weddings & Bridal", text: "Statement sets, 3-tier sweet stands and trousseau pieces for brides and planners." },
    { key: "cafe", title: "Cafés & Hospitality", text: "Bulk and custom orders for luxury cafés, hotels and events." },
  ],
  galleryEyebrow: "Featured Collection",
  galleryTitle: "Hand-painted porcelain, one piece at a time",
  madeInItaly: "Made in Italy",
  priceOnRequest: "Price on request",
  enquireAbout: "Ask about",
  products: {
    coffee: "Pastel Gold-Filigree Arabic Coffee Cups",
    tea: "Sage Floral Tea Cup & Saucer",
    stand: "Powder Blue 3-Tier Cake Stand",
    tray: "Floral Hand-Painted Serving Tray",
    platter: "Blush Oval Platter",
    vase: "Hand-Painted Porcelain Vase",
    bowl: "Gold Filigree Date Bowl",
    set: "Cup & Tray Set",
    majlis: "Majlis Gahwa Set",
    wedding: "Bridal Sweet Stand",
  },
  storyEyebrow: "The Art of Italian Hand-Painting",
  storyTitle: "Made by hand, made to be passed down",
  storyParas: [
    "Every piece is painted by hand by Italian artisans, brushstroke by brushstroke. That is why no two pieces are ever exactly alike.",
    "Fine 24k-gold-style detailing is layered on by hand, catching the light of your majlis the way only real craftsmanship can.",
    "These are not seasonal pieces. They are heirlooms, made to be used at every gathering and passed down to the next generation.",
  ],
  storyLine: "Not printed. Painted.",
  whyEyebrow: "Why AC Italian",
  whyTitle: "The boutique difference",
  why: [
    { title: "Authentic Made in Italy", text: "Genuine Italian porcelain, not mass-produced copies." },
    { title: "See It Before You Buy", text: "Visit our boutique at Jumeirah Centre." },
    { title: "Personal WhatsApp Service", text: "Photos, videos and advice before you order." },
    { title: "Gift-Ready & Delivered", text: "Careful packaging and delivery across the UAE." },
  ],
  socialTitle: "As Seen on Our Instagram",
  follow: "Follow @acitaliancollection",
  reelLabel: "New collection reel",
  reelSoon: "Watch on TikTok",
  reviewsEyebrow: "Our Clients",
  reviewsTitle: "Kind words",
  reviewPlaceholder: "[Customer review here]",
  leaveReview: "Leave us a Google review",
  visitEyebrow: "Visit the Boutique",
  visitTitle: "See every piece in person at Jumeirah Centre",
  address: "Jumeirah Centre, Ground Floor, Jumeirah Road, Jumeirah 1, Dubai, UAE",
  hoursLabel: "Opening hours",
  hours: "OPENING_HOURS",
  directions: "Get Directions",
  call: "Call",
  whatsapp: "WhatsApp",
  formEyebrow: "Private Enquiry",
  formTitle: "Tell us what you're looking for",
  formSub: "Our team will reply personally on WhatsApp with photos and availability.",
  name: "Name",
  phone: "Phone Number",
  occasion: "Occasion",
  occasionOptions: {
    majlis: "Majlis",
    ramadan: "Ramadan & Eid Gift",
    wedding: "Wedding",
    cafe: "Café or Hotel",
    personal: "Personal Collection",
  },
  message: "Message (optional)",
  submit: "Send My Enquiry",
  errName: "Please enter your name.",
  errPhone: "Please enter a valid phone number.",
  thanks: "Thank you, our team will reply on WhatsApp shortly",
  openWa: "Open WhatsApp now",
  chat: "Chat with Us",
  rights: "© AC Italian Collection General Trading LLC",
  waIntro: "Hello AC Italian, I'm interested in",
};

export type Dict = typeof en;

const ar: Dict = {
  brand: "إيه سي الإيطالية",
  tagline: "مرسومة يدوياً في إيطاليا. مختارة في دبي.",
  langSwitch: "EN",
  heroTitle: "بورسلين إيطالي مرسوم يدوياً، الآن في جميرا.",
  heroSub:
    "أطقم قهوة وشاي وقطع تقديم تتوارثها الأجيال، مصنوعة يدوياً في إيطاليا. زوروا متجرنا في جميرا سنتر أو اطلبوا عبر واتساب مع التوصيل لجميع أنحاء الإمارات.",
  orderWa: "اطلب عبر واتساب",
  visit: "زوروا المتجر",
  trust: ["صنع في إيطاليا 🇮🇹", "قطع مرسومة يدوياً", "توصيل لجميع الإمارات", "+21 ألف متابع على إنستغرام"],
  occasionsEyebrow: "تسوّق حسب المناسبة",
  occasionsTitle: "بورسلين إيطالي لكل مناسبة في دبي",
  askWa: "اسأل عبر واتساب",
  occasions: [
    { key: "majlis", title: "مجموعة المجلس", text: "أطقم القهوة العربية والشاي، وأواني التمر وصواني التقديم." },
    { key: "ramadan", title: "هدايا رمضان والعيد", text: "أطقم جاهزة للإهداء للعائلة والمضيفين." },
    { key: "wedding", title: "الأعراس والعرائس", text: "أطقم مميزة، وحوامل حلويات بثلاث طبقات وقطع الجهاز للعرائس ومنظمي الأعراس." },
    { key: "cafe", title: "المقاهي والضيافة", text: "طلبات بالجملة ومخصصة للمقاهي الفاخرة والفنادق والفعاليات." },
  ],
  galleryEyebrow: "المجموعة المميزة",
  galleryTitle: "بورسلين مرسوم يدوياً، قطعة تلو الأخرى",
  madeInItaly: "صنع في إيطاليا",
  priceOnRequest: "السعر عند الطلب",
  enquireAbout: "استفسر عن",
  products: {
    coffee: "فناجين قهوة عربية بألوان باستيل وزخارف ذهبية",
    tea: "فنجان شاي وصحن بزهور خضراء",
    stand: "حامل كيك ثلاثي الطبقات أزرق فاتح",
    tray: "صينية تقديم مرسومة يدوياً بالزهور",
    platter: "طبق بيضاوي وردي",
    vase: "مزهرية بورسلين مرسومة يدوياً",
    bowl: "إناء تمر بزخارف ذهبية",
    set: "طقم فناجين مع صينية",
    majlis: "طقم قهوة المجلس",
    wedding: "حامل حلويات العروس",
  },
  storyEyebrow: "فن الرسم اليدوي الإيطالي",
  storyTitle: "صُنعت باليد لتتوارثها الأجيال",
  storyParas: [
    "كل قطعة يرسمها حرفيون إيطاليون باليد، ضربة فرشاة تلو الأخرى، ولذلك لا تتشابه قطعتان أبداً.",
    "تُضاف التفاصيل الذهبية بأسلوب عيار 24 يدوياً، لتلمع في مجلسكم كما لا يلمع إلا العمل الحرفي الأصيل.",
    "هذه ليست قطعاً موسمية، بل إرث يُستخدم في كل لقاء ويُورَّث للجيل القادم.",
  ],
  storyLine: "ليست مطبوعة. بل مرسومة.",
  whyEyebrow: "لماذا إيه سي الإيطالية",
  whyTitle: "تجربة المتجر الراقي",
  why: [
    { title: "صنع في إيطاليا أصلي", text: "بورسلين إيطالي أصيل، لا نسخ مصنّعة بالجملة." },
    { title: "شاهدها قبل الشراء", text: "زوروا متجرنا في جميرا سنتر." },
    { title: "خدمة شخصية عبر واتساب", text: "صور وفيديوهات ونصائح قبل الطلب." },
    { title: "جاهزة للإهداء ومع التوصيل", text: "تغليف عناية وتوصيل لجميع أنحاء الإمارات." },
  ],
  socialTitle: "كما ترونها على إنستغرام",
  follow: "تابعونا @acitaliancollection",
  reelLabel: "فيديو المجموعة الجديدة",
  reelSoon: "شاهد على تيك توك",
  reviewsEyebrow: "عملاؤنا",
  reviewsTitle: "كلمات طيبة",
  reviewPlaceholder: "[رأي العميل هنا]",
  leaveReview: "اترك لنا تقييماً على جوجل",
  visitEyebrow: "زوروا المتجر",
  visitTitle: "شاهدوا كل قطعة عن قرب في جميرا سنتر",
  address: "جميرا سنتر، الطابق الأرضي، شارع جميرا، جميرا 1، دبي، الإمارات",
  hoursLabel: "ساعات العمل",
  hours: "OPENING_HOURS",
  directions: "الاتجاهات",
  call: "اتصال",
  whatsapp: "واتساب",
  formEyebrow: "استفسار خاص",
  formTitle: "أخبرونا عمّا تبحثون عنه",
  formSub: "سيرد فريقنا شخصياً عبر واتساب مع الصور والتوفر.",
  name: "الاسم",
  phone: "رقم الهاتف",
  occasion: "المناسبة",
  occasionOptions: {
    majlis: "المجلس",
    ramadan: "هدية رمضان والعيد",
    wedding: "عرس",
    cafe: "مقهى أو فندق",
    personal: "مجموعة شخصية",
  },
  message: "رسالة (اختياري)",
  submit: "أرسل استفساري",
  errName: "يرجى إدخال اسمك.",
  errPhone: "يرجى إدخال رقم هاتف صحيح.",
  thanks: "شكراً لكم، سيرد فريقنا عبر واتساب قريباً",
  openWa: "افتح واتساب الآن",
  chat: "تحدث معنا",
  rights: "© إيه سي إيطاليان كوليكشن للتجارة العامة ذ.م.م",
  waIntro: "مرحباً إيه سي الإيطالية، أنا مهتم بـ",
};

const dicts = { en, ar };

const LangContext = createContext<{ lang: Lang; t: Dict; toggle: () => void }>({
  lang: "en",
  t: en,
  toggle: () => {},
});

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  useEffect(() => {
    const saved = window.localStorage.getItem("lang");
    if (saved === "ar") setLang("ar");
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    window.localStorage.setItem("lang", lang);
  }, [lang]);
  return (
    <LangContext.Provider value={{ lang, t: dicts[lang], toggle: () => setLang((l) => (l === "en" ? "ar" : "en")) }}>
      {children}
    </LangContext.Provider>
  );
}

export const useLang = () => useContext(LangContext);
