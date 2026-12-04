/**
 * Site content that is not translated: images, product list and real Google reviews.
 *
 * IMAGES: the files below are Lovable's sample photos. To use the client's real
 * photos, replace the matching file in src/assets (or change the import) — every
 * <SiteImage> falls back to a labelled placeholder if an image can't load.
 */
import artisan from "@/assets/artisan.jpg.asset.json";
import cafe from "@/assets/cafe.jpg.asset.json";
import hero from "@/assets/hero.jpg.asset.json";
import majlis from "@/assets/majlis.jpg.asset.json";
import pBowl from "@/assets/p-bowl.jpg.asset.json";
import pCoffee from "@/assets/p-coffee.jpg.asset.json";
import pPlatter from "@/assets/p-platter.jpg.asset.json";
import pSet from "@/assets/p-set.jpg.asset.json";
import pStand from "@/assets/p-stand.jpg.asset.json";
import pTea from "@/assets/p-tea.jpg.asset.json";
import pTray from "@/assets/p-tray.jpg.asset.json";
import pVase from "@/assets/p-vase.jpg.asset.json";
import ramadan from "@/assets/ramadan.jpg.asset.json";
import reel from "@/assets/reel.jpg.asset.json";
import wedding from "@/assets/wedding.jpg.asset.json";

import type { Dict } from "./i18n";

export type Img = { src: string; label: string };

const img = (asset: { url: string }, label: string): Img => ({ src: asset.url, label });

export const IMAGES = {
  hero: img(hero, "HERO IMAGE: pastel gold-filigree Arabic coffee set"),
  artisan: img(artisan, "ARTISAN IMAGE: hand painting gold detail"),
  reel: img(reel, "REEL / TIKTOK VIDEO COVER"),
  occasions: {
    majlis: img(majlis, "OCCASION IMAGE: Majlis"),
    ramadan: img(ramadan, "OCCASION IMAGE: Ramadan & Eid"),
    wedding: img(wedding, "OCCASION IMAGE: Weddings & Bridal"),
    cafe: img(cafe, "OCCASION IMAGE: Cafés & Hospitality"),
  },
} as const;

export type ProductKey = keyof Dict["products"];

/** Featured gallery, in display order. `tall` pieces get a portrait frame in the masonry grid. */
export const PRODUCTS: { key: ProductKey; image: Img; tall?: boolean }[] = [
  { key: "coffee", image: img(pCoffee, "PRODUCT IMAGE 1"), tall: true },
  { key: "tea", image: img(pTea, "PRODUCT IMAGE 2") },
  { key: "stand", image: img(pStand, "PRODUCT IMAGE 3"), tall: true },
  { key: "tray", image: img(pTray, "PRODUCT IMAGE 4") },
  { key: "platter", image: img(pPlatter, "PRODUCT IMAGE 5") },
  { key: "vase", image: img(pVase, "PRODUCT IMAGE 6"), tall: true },
  { key: "bowl", image: img(pBowl, "PRODUCT IMAGE 7") },
  { key: "set", image: img(pSet, "PRODUCT IMAGE 8") },
  { key: "majlis", image: img(majlis, "PRODUCT IMAGE 9"), tall: true },
  { key: "wedding", image: img(wedding, "PRODUCT IMAGE 10") },
];

/** Instagram grid: 6 tiles until the client's real posts are added. */
export const INSTAGRAM_TILES: Img[] = [
  img(pCoffee, "INSTAGRAM POST 1"),
  img(pStand, "INSTAGRAM POST 2"),
  img(pTray, "INSTAGRAM POST 3"),
  img(pTea, "INSTAGRAM POST 4"),
  img(pVase, "INSTAGRAM POST 5"),
  img(pSet, "INSTAGRAM POST 6"),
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
