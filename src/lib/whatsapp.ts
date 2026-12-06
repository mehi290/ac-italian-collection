import { z } from "zod";

export const WA_NUMBER = "971501523385";
export const WA_DISPLAY = "+971 50 152 3385";
export const PHONE_TEL = "tel:+971501523385";
export const INSTAGRAM_URL = "https://www.instagram.com/acitaliancollection/";
export const TIKTOK_URL = "https://www.tiktok.com/@acitaliancollection";
// "Write a review" link from the Google Business Profile.
export const GOOGLE_REVIEW_LINK = "https://g.page/r/CSVV4elxXCtkEBM/review";
export const MAPS_QUERY = "AC Italian Collection General Trading LLC, Jumeirah Centre, Dubai";
// From the Google Business Profile (Jumeirah Centre, 21 14A St, Jumeira First).
export const GEO = { lat: 25.230356, lng: 55.2629263 } as const;
export const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${GEO.lat},${GEO.lng}`;
export const MAP_EMBED_URL = `https://maps.google.com/maps?q=${encodeURIComponent(MAPS_QUERY)}&ll=${GEO.lat},${GEO.lng}&z=17&output=embed`;
export const OPEN_HOUR = 10;
export const CLOSE_HOUR = 21;

/** True when the boutique is open (10:00–21:00 every day, Dubai time, UTC+4, no DST). */
export function isOpenNow(now: Date = new Date()): boolean {
  const dubaiHour = (now.getUTCHours() + 4) % 24;
  return dubaiHour >= OPEN_HOUR && dubaiHour < CLOSE_HOUR;
}

/** Every WhatsApp link on the site goes through here so text is always URL-encoded. */
export function waLink(text?: string): string {
  const base = `https://wa.me/${WA_NUMBER}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export const COUNTRY_CODES = ["+971", "+966", "+965", "+974", "+973", "+968", "+44", "+1", "+91"] as const;

export const OCCASIONS = ["majlis", "ramadan", "wedding", "cafe", "personal"] as const;
export type Occasion = (typeof OCCASIONS)[number];

/** UAE numbers: 8–9 digits after +971 (optional leading 0). Others: 6–14 digits. */
export function isValidPhone(code: string, local: string): boolean {
  const digits = local.replace(/[\s-]/g, "");
  if (code === "+971") return /^0?\d{8,9}$/.test(digits);
  return /^\d{6,14}$/.test(digits);
}

export const enquirySchema = z
  .object({
    name: z.string().trim().min(2).max(80),
    code: z.enum(COUNTRY_CODES),
    phone: z.string().trim().max(20),
    occasion: z.enum(OCCASIONS),
    message: z.string().trim().max(800).optional(),
  })
  .refine((d) => isValidPhone(d.code, d.phone), { path: ["phone"] });

export type Enquiry = z.infer<typeof enquirySchema>;

export function formatPhone(code: string, local: string): string {
  const digits = local.replace(/[\s-]/g, "").replace(/^0/, "");
  return `${code} ${digits}`;
}

export function buildEnquiryMessage(e: Enquiry, occasionLabel: string): string {
  const lines = [
    "Hello AC Italian, I'd like to make an enquiry.",
    `Name: ${e.name}`,
    `Phone: ${formatPhone(e.code, e.phone)}`,
    `Occasion: ${occasionLabel}`,
  ];
  if (e.message) lines.push(`Message: ${e.message}`);
  return lines.join("\n");
}
