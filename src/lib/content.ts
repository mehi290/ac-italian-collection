/**
 * Site content that is not in the translation dictionary: images, product list and real Google reviews.
 *
 * IMAGES
 * - `*.asset.json` files are Lovable's sample photos. They are served by Lovable's hosting only.
 * - `/images/pieces/*.webp` (in /public) are the catalogue photos from the v0 project. They load anywhere.
 * Every image can name a `fallback`; if both fail, <SiteImage> shows a labelled placeholder
 * (e.g. "[PRODUCT IMAGE 3]") so each slot is easy to find and swap for the client's real photo.
 */
import artisan from "@/assets/artisan.jpg.asset.json";
import cafe from "@/assets/cafe.jpg.asset.json";
import hero from "@/assets/hero.jpg.asset.json";
import majlis from "@/assets/majlis.jpg.asset.json";
import pBowl from "@/assets/p-bowl.jpg.asset.json";
import pCoffee from "@/assets/p-coffee.jpg.asset.json";
import pStand from "@/assets/p-stand.jpg.asset.json";
import ramadan from "@/assets/ramadan.jpg.asset.json";
import reel from "@/assets/reel.jpg.asset.json";
import wedding from "@/assets/wedding.jpg.asset.json";

import type { Dict, Lang } from "./i18n";

export type Img = { src: string; label: string; fallback?: string };

const PIECES = {
  cobaltVase: "/images/pieces/blue-vase.webp",
  teapot: "/images/pieces/gilded-teapot.webp",
  rosePlate: "/images/pieces/rose-plate.webp",
  espresso: "/images/pieces/coffee-set.webp",
  celadon: "/images/pieces/celadon-bowl.webp",
  dancer: "/images/pieces/figurine-dancer.webp",
} as const;

const img = (asset: { url: string } | string, label: string, fallback?: string): Img => ({
  src: typeof asset === "string" ? asset : asset.url,
  label,
  ...(fallback ? { fallback } : {}),
});

export const IMAGES = {
  hero: img(hero, "HERO IMAGE: pastel gold-filigree Arabic coffee set", PIECES.teapot),
  artisan: img(artisan, "ARTISAN IMAGE: hand painting gold detail", PIECES.cobaltVase),
  reel: img(reel, "REEL / TIKTOK VIDEO COVER", PIECES.dancer),
  occasions: {
    majlis: img(majlis, "OCCASION IMAGE: Majlis", PIECES.espresso),
    ramadan: img(ramadan, "OCCASION IMAGE: Ramadan & Eid", PIECES.teapot),
    wedding: img(wedding, "OCCASION IMAGE: Weddings & Bridal", PIECES.rosePlate),
    cafe: img(cafe, "OCCASION IMAGE: Cafés & Hospitality", PIECES.celadon),
  },
} as const;

export type ProductKey = keyof Dict["products"];

type Localized = Record<Lang, string>;

export type Product = {
  key: ProductKey;
  image: Img;
  /** Portrait frame in the masonry grid (landscape catalogue photos stay square). */
  tall?: boolean;
  description?: Localized;
  period?: Localized;
  dimensions?: Localized;
};

/**
 * Featured gallery, in display order: the v0 catalogue pieces mixed with the Majlis / gifting pieces.
 * Product photos never get a fallback photo: a card must not show a different item than its name.
 */
export const PRODUCTS: Product[] = [
  {
    key: "cobaltVase",
    image: img(PIECES.cobaltVase, "PRODUCT IMAGE 1"),
    description: {
      en: "A hand-painted baluster vase with cobalt floral scrollwork on glazed white porcelain.",
      ar: "مزهرية على شكل بلاستر مرسومة يدوياً بزخارف زهرية كوبالتية على بورسلين أبيض مزجج.",
    },
    period: { en: "Late 19th century", ar: "أواخر القرن التاسع عشر" },
    dimensions: { en: "32 cm high", ar: "ارتفاع 32 سم" },
  },
  { key: "coffee", image: img(pCoffee, "PRODUCT IMAGE 2"), tall: true },
  {
    key: "teapot",
    image: img(PIECES.teapot, "PRODUCT IMAGE 3"),
    description: {
      en: "A white porcelain teapot with a gold rim, gilded handle and fine spout.",
      ar: "إبريق شاي من البورسلين الأبيض بحافة ذهبية ومقبض مذهّب وصنبور رفيع.",
    },
    period: { en: "Early 20th century", ar: "أوائل القرن العشرين" },
    dimensions: { en: "18 cm high", ar: "ارتفاع 18 سم" },
  },
  { key: "stand", image: img(pStand, "PRODUCT IMAGE 4"), tall: true },
  {
    key: "rosePlate",
    image: img(PIECES.rosePlate, "PRODUCT IMAGE 5"),
    description: {
      en: "A dinner plate with a hand-painted pink rose border and a thin gold edge.",
      ar: "طبق عشاء بحاشية ورود وردية مرسومة يدوياً وحافة ذهبية رفيعة.",
    },
    period: { en: "Mid 20th century", ar: "منتصف القرن العشرين" },
    dimensions: { en: "26 cm diameter", ar: "قطر 26 سم" },
  },
  { key: "majlis", image: img(majlis, "PRODUCT IMAGE 6"), tall: true },
  {
    key: "espresso",
    image: img(PIECES.espresso, "PRODUCT IMAGE 7"),
    description: {
      en: "A white porcelain espresso cup and saucer with a cobalt band and gold line.",
      ar: "فنجان إسبريسو وصحنه من البورسلين الأبيض بشريط كوبالتي وخط ذهبي.",
    },
    period: { en: "Mid 20th century", ar: "منتصف القرن العشرين" },
    dimensions: { en: "7 cm high", ar: "ارتفاع 7 سم" },
  },
  { key: "bowl", image: img(pBowl, "PRODUCT IMAGE 8") },
  {
    key: "celadon",
    image: img(PIECES.celadon, "PRODUCT IMAGE 9"),
    description: {
      en: "A celadon green bowl with a subtle crackle glaze and a carved foot ring.",
      ar: "وعاء باللون الأخضر السيلادوني بطلاء متشقق خفيف وحلقة قاعدة منحوتة.",
    },
    period: { en: "Late 20th century", ar: "أواخر القرن العشرين" },
    dimensions: { en: "14 cm diameter", ar: "قطر 14 سم" },
  },
  {
    key: "dancer",
    image: img(PIECES.dancer, "PRODUCT IMAGE 10"),
    description: {
      en: "A small biscuit porcelain figure of a dancer in a flowing dress.",
      ar: "تمثال صغير من البورسلين غير المزجج لراقصة بفستان منسدل.",
    },
    period: { en: "Early 20th century", ar: "أوائل القرن العشرين" },
    dimensions: { en: "21 cm high", ar: "ارتفاع 21 سم" },
  },
];

/** Instagram grid: the catalogue photos until the client's real posts are added. */
export const INSTAGRAM_TILES: Img[] = [
  img(PIECES.cobaltVase, "INSTAGRAM POST 1"),
  img(PIECES.teapot, "INSTAGRAM POST 2"),
  img(PIECES.rosePlate, "INSTAGRAM POST 3"),
  img(PIECES.espresso, "INSTAGRAM POST 4"),
  img(PIECES.dancer, "INSTAGRAM POST 5"),
  img(PIECES.celadon, "INSTAGRAM POST 6"),
];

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
