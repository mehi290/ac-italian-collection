# AC Italian Collection — boutique website

One long, mobile-first page for the Jumeirah Centre boutique. Every button leads to WhatsApp or a visit. There is no cart and no checkout.

## Decisions
- Images: realistic sample photos of hand-painted Italian porcelain, to be replaced with real photos later.
- Enquiry form: opens WhatsApp with the customer's name, phone, occasion and message filled in. Nothing is stored.
- Language: English and Arabic, with a switch in the slim top bar. Arabic reads right to left and uses an Arabic serif font.
- Opening hours and the Google review link: clearly marked spots to fill in later.

## Page sections, in order
1. Slim top bar: logo, EN | عربي switch and a WhatsApp icon. No menu links.
2. Full-screen opening section: the coffee set photo, headline, sub-headline, "Order on WhatsApp" (gold) and "Visit the Boutique" (scrolls to the map).
3. Trust strip with 4 items: Made in Italy, Hand-Painted, UAE Delivery, 21K+ on Instagram.
4. Shop by occasion: 4 cards (Majlis, Ramadan & Eid, Weddings & Bridal, Cafés & Hospitality), each with its own WhatsApp message.
5. Featured gallery: 10 products in a masonry grid, each marked "Made in Italy" and "Price on request", with a WhatsApp button and a larger view on tap.
6. "The Art of Italian Hand-Painting" story, ending with "Not printed. Painted."
7. Why AC Italian: 4 features.
8. Instagram and TikTok: a 6-photo grid, one vertical video spot and a "Follow @acitaliancollection" button.
9. Testimonials: 3 "[Customer review here]" placeholders and a "Leave us a Google review" button.
10. Visit the boutique: Google Map, address, opening hours placeholder, and Directions, Call and WhatsApp buttons.
11. Enquiry form with phone validation (UAE +971 by default), then a thank-you message and an "Open WhatsApp" button.
12. Minimal footer.
13. Floating WhatsApp button: "Chat with Us" on desktop, icon only on mobile.

## Design
Ivory #FAF7F2, gold #B8933E, charcoal #1F1F1F, with sage, powder blue and blush used sparingly. Cormorant Garamond for headings and Inter for body text. Thin gold dividers, small arabesque ornaments and gentle fade-ins as you scroll.

## Technical details
- TanStack route `/` built from section components under `src/components/site/`. Text lives in a typed `en`/`ar` dictionary with a language context that sets `dir` and `lang` on `<html>`.
- A `waLink(text)` helper builds every WhatsApp URL and opens it in a new tab.
- The form uses zod validation and `encodeURIComponent` on every field.
- Images are generated, then uploaded with lovable-assets and lazy-loaded.
- head(): the title and meta description from the brief, plus HomeGoodsStore JSON-LD with the address, phone, Instagram and geo-location.
- Fonts are loaded with a `<link>` in the root head.
- One small test for the WhatsApp message builder.
