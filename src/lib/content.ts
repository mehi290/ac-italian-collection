/**
 * Site content that is not in the translation dictionary: images, product list and real Google reviews.
 *
 * IMAGES
 * All photos are the client's own, in /public/images/client (WebP, max 1400 px).
 * If a photo can't load, <SiteImage> shows a labelled placeholder (e.g. "[PRODUCT IMAGE 3]").
 */
import type { Dict, Lang } from "./i18n";

export type Img = { src: string; label: string; fallback?: string };

const photo = (name: string, label: string): Img => ({ src: `/images/client/${name}.webp`, label });

export const IMAGES = {
  hero: photo("pastel-gold-dinner-set", "HERO IMAGE"),
  artisan: photo("gold-tea-set", "STORY IMAGE"),
  reel: photo("powder-blue-rose-trio", "REEL / TIKTOK VIDEO COVER"),
  occasions: {
    majlis: photo("pastel-coffee-finjan-set", "OCCASION IMAGE: Majlis"),
    ramadan: photo("pastel-dallah-coffee-set", "OCCASION IMAGE: Ramadan & Eid"),
    wedding: photo("gold-garland-cake-stand-tray", "OCCASION IMAGE: Weddings & Bridal"),
    cafe: photo("petite-fleur-cups-plate", "OCCASION IMAGE: Cafés & Hospitality"),
  },
} as const;

export type ProductKey = keyof Dict["products"];

type Localized = Record<Lang, string>;

export type Shape = "tall" | "square" | "wide";

export type Product = {
  key: ProductKey;
  image: Img;
  /** Frame in the masonry grid, matched to the photo: 4:5, 1:1 or 4:3. */
  shape: Shape;
  description?: Localized;
  period?: Localized;
  dimensions?: Localized;
};

/** How many pieces show before "View all pieces". */
export const GALLERY_PREVIEW = 12;

type Row = [ProductKey, string, Shape, string, string];

/** Featured gallery, in display order. Descriptions only say what is visible in the client's photos. */
const ROWS: Row[] = [
  ["goldTea", "gold-tea-set", "tall",
    "A tea set covered in rich gold work: teapot, milk jug, sugar bowl, cup and saucer.",
    "طقم شاي مغطى بزخارف ذهبية غنية: إبريق شاي وإبريق حليب ووعاء سكر وفنجان مع صحنه."],
  ["roseTraySet", "rose-bouquet-tray-set", "wide",
    "A rose bouquet set with gold scroll borders: serving tray, plate, oval dish, cup and saucer, and finjan.",
    "طقم بباقات الورد وحواف ذهبية مزخرفة: صينية تقديم وطبق وطبق بيضاوي وفنجان مع صحنه وفنجان عربي."],
  ["finjanPastel", "pastel-finjan-cups", "tall",
    "Arabic coffee cups (finjan) in pastel pink, blue, mint, lemon and lilac, wrapped in gold scrollwork.",
    "فناجين قهوة عربية بألوان الوردي والأزرق والنعناعي والليموني والليلكي، تلفّها نقوش ذهبية."],
  ["goldLaceCups", "gold-lace-floral-cups", "square",
    "Six tea cups and saucers in gold lace, each cup painted with a different flower, on gold feet.",
    "ستة فناجين شاي مع صحونها بدانتيل ذهبي، كل فنجان مرسوم بزهرة مختلفة وبقاعدة ذهبية."],
  ["dinnerSet", "pastel-gold-dinner-set", "wide",
    "A pastel dinner service with gold lace borders: platter, tureen, dinner plates, soup plates and small bowls.",
    "طقم عشاء بألوان الباستيل وحواف من الدانتيل الذهبي: طبق تقديم وشوربة وأطباق عشاء وأطباق عميقة وأوعية صغيرة."],
  ["teapotWarmer", "rose-teapot-warmer", "wide",
    "A gold, blue and pink teapot painted with roses, on a matching gold warmer stand.",
    "إبريق شاي بالذهبي والأزرق والوردي مرسوم بالورود، على قاعدة تدفئة ذهبية مطابقة."],
  ["cakeStand", "gold-garland-cake-stand-tray", "tall",
    "A three-tier cake stand and matching tray with gold garlands and painted flower bouquets.",
    "حامل كيك ثلاثي الطبقات مع صينية مطابقة، بأكاليل ذهبية وباقات زهور مرسومة."],
  ["birdDinner", "songbird-dinner-set", "tall",
    "A dinner set painted with songbirds and gold ivy: tureen, plates, soup bowl, cup and saucer.",
    "طقم عشاء مرسوم بالطيور المغرّدة وأوراق لبلاب ذهبية: شوربة وأطباق ووعاء وفنجان مع صحنه."],
  ["blueClairySet", "blue-gilded-floral-cup-set", "square",
    "Six blue and gold cups and saucers, each with a painted flower panel, marked S. Clairy Made in Italy.",
    "ستة فناجين مع صحونها بالأزرق والذهبي، في كل منها لوحة زهور مرسومة، مختومة S. Clairy صنع في إيطاليا."],
  ["floralVase", "floral-vase-564f", "tall",
    "A white porcelain vase with a painted flower bouquet, gold garlands and a gold rim. Art. 564 F.",
    "مزهرية بورسلين بيضاء بباقة زهور مرسومة وأكاليل ذهبية وحافة ذهبية. رقم الصنف 564 F."],
  ["roseTeaSet", "rose-tea-set", "square",
    "A white tea set with pink and white roses and a gold edge: teapot, milk jug, sugar bowl, cups, saucers and plate.",
    "طقم شاي أبيض بورود وردية وبيضاء وحافة ذهبية: إبريق شاي وإبريق حليب ووعاء سكر وفناجين وصحون وطبق."],
  ["butterflyFinjan", "butterfly-finjan-cups", "wide",
    "Six white finjan, each with a different painted butterfly under a gold ivy rim.",
    "ستة فناجين عربية بيضاء، على كل منها فراشة مرسومة مختلفة تحت حافة من اللبلاب الذهبي."],
  ["champagneSet", "champagne-lustre-serving-set", "wide",
    "A serving set with champagne lustre borders, gold ivy and flower bouquets: vase, bowls, tray, cup and saucer, and finjan.",
    "طقم تقديم بحواف شمبانيا لامعة ولبلاب ذهبي وباقات زهور: مزهرية وأوعية وصينية وفنجان مع صحنه وفنجان عربي."],
  ["pastelMugs", "pastel-gold-mugs", "wide",
    "Four mugs in blue, cream, pink and mint, covered in gold scrollwork with wide gold bands, marked S. Clairy.",
    "أربعة أكواب بالأزرق والكريمي والوردي والنعناعي، مغطاة بنقوش ذهبية وأشرطة ذهبية عريضة، مختومة S. Clairy."],
  ["roseBouquetSet", "rose-bouquet-serving-set", "tall",
    "A white serving set with red rose bouquets and a gold edge: vase, square dish, oval bowl, tray, cup and saucer, and finjan.",
    "طقم تقديم أبيض بباقات ورد حمراء وحافة ذهبية: مزهرية وطبق مربع ووعاء بيضاوي وصينية وفنجان مع صحنه وفنجان عربي."],
  ["nameCup", "personalised-name-cup", "wide",
    "A powder blue cup and saucer with a gold rim and a name written in gold script.",
    "فنجان مع صحنه باللون الأزرق الفاتح بحافة ذهبية واسم مكتوب بخط ذهبي."],
  ["goldLaceFleurSet", "gold-lace-petite-fleur-set", "tall",
    "Small scattered flowers inside gold lace borders: plate, footed dish, vase, bowls, cup and saucer, and finjan.",
    "زهور صغيرة متناثرة داخل حواف من الدانتيل الذهبي: طبق وطبق بقاعدة ومزهرية وأوعية وفنجان مع صحنه وفنجان عربي."],
  ["floralVaseCupSet", "floral-vase-cup-set", "square",
    "A flower bouquet with gold ivy on a vase, plate, cup and saucer, and finjan, marked S. Clairy Made in Italy.",
    "باقة زهور مع لبلاب ذهبي على مزهرية وطبق وفنجان مع صحنه وفنجان عربي، مختومة S. Clairy صنع في إيطاليا."],
  ["fleurPots", "petite-fleur-coffee-pots", "wide",
    "Two white coffee pots, large and small, with small scattered flowers and a gold line.",
    "دلّتان بيضاوان للقهوة، كبيرة وصغيرة، بزهور صغيرة متناثرة وخط ذهبي."],
  ["fleurStand", "petite-fleur-3-tier-stand", "tall",
    "A three-tier stand with small scattered flowers, gold rims and a silver handle.",
    "حامل ثلاثي الطبقات بزهور صغيرة متناثرة وحواف ذهبية ومقبض فضي."],
  ["fleurCupSet", "petite-fleur-cup-finjan-set", "wide",
    "A cream plate, two cups with saucers and a finjan with small flowers and a gold line, marked S. Clairy Made in Italy.",
    "طبق كريمي وفنجانان مع صحنيهما وفنجان عربي بزهور صغيرة وخط ذهبي، مختومة S. Clairy صنع في إيطاليا."],
  ["pastelCoffeeSet", "pastel-coffee-finjan-set", "square",
    "Pastel coffee cups with saucers and matching finjan, all covered in gold scrollwork.",
    "فناجين قهوة بألوان الباستيل مع صحونها وفناجين عربية مطابقة، مغطاة بالنقوش الذهبية."],
  ["teaForOne", "tea-for-one-set", "tall",
    "A tea-for-one set: a lilac teapot that sits on a pink cup, on a green saucer, all in gold scrollwork.",
    "طقم شاي لشخص واحد: إبريق ليلكي يستقر فوق فنجان وردي على صحن أخضر، وكلها بنقوش ذهبية."],
  ["blueTrio", "powder-blue-rose-trio", "tall",
    "A powder blue cup, saucer and plate with a painted rose bouquet and a gold border.",
    "فنجان وصحن وطبق باللون الأزرق الفاتح مع باقة ورد مرسومة وحاشية ذهبية."],
  ["gildedPair", "gilded-rose-cups-pair", "square",
    "Two gold lace cups and saucers with a painted red flower and gold feet.",
    "فنجانان مع صحنيهما بدانتيل ذهبي وزهرة حمراء مرسومة وقاعدة ذهبية."],
  ["cakePlates", "pastel-cake-plate-set", "wide",
    "A cake platter with six dessert plates in mint, lemon and blush, each with a painted bouquet and a gold band.",
    "طبق كيك مع ستة أطباق حلوى بالنعناعي والليموني والوردي، في كل منها باقة مرسومة وشريط ذهبي."],
  ["roseTeapot", "rose-teapot", "square",
    "A white embossed teapot with pink and white roses and a fine gold line.",
    "إبريق شاي أبيض بنقش بارز وورود وردية وبيضاء وخط ذهبي رفيع."],
  ["floralServing", "floral-serving-collection", "tall",
    "A serving collection with gold garlands and flower bouquets: tray, bowls, plate, vase and cups.",
    "مجموعة تقديم بأكاليل ذهبية وباقات زهور: صينية وأوعية وطبق ومزهرية وفناجين."],
  ["fleurCakeSet", "petite-fleur-cake-stand-set", "tall",
    "Small scattered flowers and a gold line on a footed cake stand, three-tier stand, trays and plate.",
    "زهور صغيرة متناثرة وخط ذهبي على حامل كيك بقاعدة وحامل ثلاثي الطبقات وصواني وطبق."],
  ["clairy", "clairy-cups-tray-bowl", "wide",
    "Decorated cups with saucers, finjan on a lilac tray and a matching oval bowl, marked Made in Italy.",
    "فناجين مزخرفة مع صحونها وفناجين عربية على صينية ليلكية ووعاء بيضاوي مطابق، مختومة صنع في إيطاليا."],
  ["roseGardenCup", "rose-garden-cup", "square",
    "A cup and saucer covered in pink roses, with a powder blue handle and foot.",
    "فنجان مع صحنه مغطى بالورود الوردية، بمقبض وقاعدة باللون الأزرق الفاتح."],
  ["roseServing", "rose-serving-pieces", "square",
    "White serving pieces with scattered roses and a gold edge: tray, bowls, vase and a footed sweet dish.",
    "قطع تقديم بيضاء بورود متناثرة وحافة ذهبية: صينية وأوعية ومزهرية وطبق حلوى بقاعدة."],
  ["blueGildedCup", "powder-blue-gilded-cup", "square",
    "A powder blue and gold cup and saucer with a painted pink rose and a gold foot.",
    "فنجان مع صحنه بالأزرق الفاتح والذهبي، بوردة وردية مرسومة وقاعدة ذهبية."],
  ["dallah", "pastel-dallah-coffee-set", "wide",
    "Pastel dallah coffee pots with matching cups, saucers and finjan, covered in gold leaves.",
    "دلال قهوة بألوان الباستيل مع فناجين وصحون مطابقة، مغطاة بأوراق ذهبية."],
  ["gardenPair", "garden-gilded-cups", "square",
    "Two silver-blue and gold cups and saucers with painted pink roses.",
    "فنجانان مع صحنيهما بالأزرق الفضي والذهبي وورود وردية مرسومة."],
  ["petiteFleur", "petite-fleur-cups-plate", "wide",
    "Small scattered flowers and a gold rim on a plate, espresso cup, tea cup and finjan.",
    "زهور صغيرة متناثرة وحافة ذهبية على طبق وفنجان قهوة وفنجان شاي وفنجان عربي."],
  ["songbirdTrio", "songbird-cup-trio", "wide",
    "A mint cup painted with songbirds, on a lemon saucer and a lilac plate, with gold scrollwork.",
    "فنجان نعناعي مرسوم بالطيور المغرّدة، على صحن ليموني وطبق ليلكي، بنقوش ذهبية."],
  ["roseSprig", "rose-sprig-cup-plate", "square",
    "A cream plate, saucer and cup with small rose sprigs and a gold edge.",
    "طبق وصحن وفنجان بلون كريمي بأغصان ورد صغيرة وحافة ذهبية."],
  ["lemonTrio", "lemon-mint-cup-trio", "wide",
    "A lemon cup and saucer on a mint plate, with a painted bouquet and a gold garland.",
    "فنجان وصحن بلون الليمون على طبق نعناعي، بباقة مرسومة وإكليل ذهبي."],
];

export const PRODUCTS: Product[] = ROWS.map(([key, file, shape, en, ar], i) => ({
  key,
  image: photo(file, `PRODUCT IMAGE ${i + 1}`),
  shape,
  description: { en, ar },
}));

/** Instagram grid: the client's photos until their real posts are embedded. */
export const INSTAGRAM_TILES: Img[] = [
  "garden-gilded-cups",
  "pastel-finjan-cups",
  "gold-lace-floral-cups",
  "rose-garden-cup",
  "pastel-teacups-stack",
  "butterfly-finjan-cups",
].map((name, i) => photo(name, `INSTAGRAM POST ${i + 1}`));

/** Real reviews from the Google Business Profile, quoted word for word. */
export const REVIEWS: { author: string; text: string; rating: number }[] = [
  {
    author: "Mahilem",
    rating: 5,
    text: "Very happy with my purchase! The cups and plates are absolutely beautiful & the quality exceeded my expectations. I ordered on Instagram, and when I receive, they look even better than the photos. I highly recommend to anyone looking for high quality handmade porcelain.",
  },
  {
    author: "Sarah Al Mansouri",
    rating: 5,
    text: "I like the cup set, very nice quality and on time delivery. Highly recommend.",
  },
];
