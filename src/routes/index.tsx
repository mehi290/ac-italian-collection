import { createFileRoute } from "@tanstack/react-router";

import { Gallery, Story, Why } from "@/components/site/Collection";
import { EnquiryForm, FloatingWhatsApp, Footer, Reviews, Social, Visit } from "@/components/site/Contact";
import { Hero, Occasions, TopBar, TrustStrip } from "@/components/site/Header";
import { REVIEWS } from "@/lib/content";
import { GEO, INSTAGRAM_URL, TIKTOK_URL, WA_NUMBER } from "@/lib/whatsapp";

const TITLE = "AC Italian Collection | Hand-Painted Italian Porcelain in Dubai | Jumeirah Centre";
const DESCRIPTION =
  "Luxury hand-painted porcelain made in Italy: Arabic coffee sets, tea sets, cake stands and gifts. Visit our Jumeirah Centre boutique or order on WhatsApp. UAE delivery.";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeGoodsStore",
  name: "AC Italian Collection",
  legalName: "AC Italian Collection General Trading LLC",
  description: DESCRIPTION,
  telephone: `+${WA_NUMBER}`,
  priceRange: "Price on request",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Jumeirah Centre, 21 14A St, Jumeira First",
    addressLocality: "Dubai",
    addressRegion: "Dubai",
    addressCountry: "AE",
  },
  geo: { "@type": "GeoCoordinates", latitude: GEO.lat, longitude: GEO.lng },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "10:00",
      closes: "21:00",
    },
  ],
  areaServed: { "@type": "Country", name: "United Arab Emirates" },
  sameAs: [INSTAGRAM_URL, TIKTOK_URL],
  review: REVIEWS.map((r) => ({
    "@type": "Review",
    author: { "@type": "Person", name: r.author },
    reviewRating: { "@type": "Rating", ratingValue: r.rating, bestRating: 5 },
    reviewBody: r.text,
  })),
};

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      {
        name: "keywords",
        content:
          "Italian porcelain Dubai, hand-painted porcelain, Arabic coffee cups Dubai, luxury tea set Dubai, porcelain gifts UAE, wedding gifts Dubai, Jumeirah Centre",
      },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:locale", content: "en_AE" },
      { property: "og:locale:alternate", content: "ar_AE" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(jsonLd) }],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <a
        href="#collection"
        className="sr-only z-50 rounded-sm bg-gold px-4 py-2 text-charcoal focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
      >
        Skip to collection
      </a>
      <TopBar />
      <main>
        <Hero />
        <TrustStrip />
        <Occasions />
        <Gallery />
        <Story />
        <Why />
        <Social />
        <Reviews />
        <Visit />
        <EnquiryForm />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
