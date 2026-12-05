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

export type Product = {
  key: ProductKey;
  image: Img;
  /** Portrait frame in the masonry grid (landscape photos use 4:3). */
  tall?: boolean;
  description?: Localized;
  period?: Localized;
  dimensions?: Localized;
};

type Row = [ProductKey, string, boolean, string, string];

/** Featured gallery, in display order. Descriptions only say what is visible in the client's photos. */
const ROWS: Row[] = [
  ["goldTea", "gold-tea-set", true,
    "A tea set covered in rich gold work: teapot, milk jug, sugar bowl, cup and saucer.",
    "طقم شاي مغطى بزخارف ذهبية غنية: إبريق شاي وإبريق حليب ووعاء سكر وفنجان مع صحنه."],
  ["finjanPastel", "pastel-finjan-cups", true,
    "Arabic coffee cups (finjan) in pastel pink, blue, mint, lemon and lilac, wrapped in gold scrollwork.",
    "فناجين قهوة عربية بألوان الوردي والأزرق والنعناعي والليموني والليلكي، تلفّها نقوش ذهبية."],
  ["dinnerSet", "pastel-gold-dinner-set", false,
    "A pastel dinner service with gold lace borders: platter, tureen, dinner plates, soup plates and small bowls.",
    "طقم عشاء بألوان الباستيل وحواف من الدانتيل الذهبي: طبق تقديم وشوربة وأطباق عشاء وأطباق عميقة وأوعية صغيرة."],
  ["cakeStand", "gold-garland-cake-stand-tray", true,
    "A three-tier cake stand and matching tray with gold garlands and painted flower bouquets.",
    "حامل كيك ثلاثي الطبقات مع صينية مطابقة، بأكاليل ذهبية وباقات زهور مرسومة."],
  ["floralVase", "floral-vase-564f", true,
    "A white porcelain vase with a painted flower bouquet, gold garlands and a gold rim. Art. 564 F.",
    "مزهرية بورسلين بيضاء بباقة زهور مرسومة وأكاليل ذهبية وحافة ذهبية. رقم الصنف 564 F."],
  ["pastelCoffeeSet", "pastel-coffee-finjan-set", false,
    "Pastel coffee cups with saucers and matching finjan, all covered in gold scrollwork.",
    "فناجين قهوة بألوان الباستيل مع صحونها وفناجين عربية مطابقة، مغطاة بالنقوش الذهبية."],
  ["blueTrio", "powder-blue-rose-trio", true,
    "A powder blue cup, saucer and plate with a painted rose bouquet and a gold border.",
    "فنجان وصحن وطبق باللون الأزرق الفاتح مع باقة ورد مرسومة وحاشية ذهبية."],
  ["cakePlates", "pastel-cake-plate-set", false,
    "A cake platter with six dessert plates in mint, lemon and blush, each with a painted bouquet and a gold band.",
    "طبق كيك مع ستة أطباق حلوى بالنعناعي والليموني والوردي، في كل منها باقة مرسومة وشريط ذهبي."],
  ["floralServing", "floral-serving-collection", true,
    "A serving collection with gold garlands and flower bouquets: tray, bowls, plate, vase and cups.",
    "مجموعة تقديم بأكاليل ذهبية وباقات زهور: صينية وأوعية وطبق ومزهرية وفناجين."],
  ["clairy", "clairy-cups-tray-bowl", false,
    "Decorated cups with saucers, finjan on a lilac tray and a matching oval bowl, marked Made in Italy.",
    "فناجين مزخرفة مع صحونها وفناجين عربية على صينية ليلكية ووعاء بيضاوي مطابق، مختومة صنع في إيطاليا."],
  ["roseServing", "rose-serving-pieces", false,
    "White serving pieces with scattered roses and a gold edge: tray, bowls, vase and a footed sweet dish.",
    "قطع تقديم بيضاء بورود متناثرة وحافة ذهبية: صينية وأوعية ومزهرية وطبق حلوى بقاعدة."],
  ["dallah", "pastel-dallah-coffee-set", false,
    "Pastel dallah coffee pots with matching cups, saucers and finjan, covered in gold leaves.",
    "دلال قهوة بألوان الباستيل مع فناجين وصحون مطابقة، مغطاة بأوراق ذهبية."],
  ["petiteFleur", "petite-fleur-cups-plate", false,
    "Small scattered flowers and a gold rim on a plate, espresso cup, tea cup and finjan.",
    "زهور صغيرة متناثرة وحافة ذهبية على طبق وفنجان قهوة وفنجان شاي وفنجان عربي."],
  ["roseSprig", "rose-sprig-cup-plate", false,
    "A cream plate, saucer and cup with small rose sprigs and a gold edge.",
    "طبق وصحن وفنجان بلون كريمي بأغصان ورد صغيرة وحافة ذهبية."],
  ["lemonTrio", "lemon-mint-cup-trio", false,
    "A lemon cup and saucer on a mint plate, with a painted bouquet and a gold garland.",
    "فنجان وصحن بلون الليمون على طبق نعناعي، بباقة مرسومة وإكليل ذهبي."],
];

export const PRODUCTS: Product[] = ROWS.map(([key, file, tall, en, ar], i) => ({
  key,
  image: photo(file, `PRODUCT IMAGE ${i + 1}`),
  tall,
  description: { en, ar },
}));

/** Instagram grid: the client's photos until their real posts are embedded. */
export const INSTAGRAM_TILES: Img[] = [
  "pastel-teacups-stack",
  "pastel-finjan-cups",
  "rose-sprig-cup-plate",
  "pastel-cake-plate-set",
  "rose-serving-pieces",
  "lemon-mint-cup-trio",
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
