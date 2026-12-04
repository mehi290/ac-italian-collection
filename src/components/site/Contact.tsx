import { CheckCircle2, Clock, MapPin, Navigation, Phone, Play, Star } from "lucide-react";
import { useState, type FormEvent } from "react";

import { IMAGES, INSTAGRAM_TILES, REVIEWS } from "@/lib/content";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import {
  COUNTRY_CODES,
  DIRECTIONS_URL,
  GOOGLE_REVIEW_LINK,
  INSTAGRAM_URL,
  MAP_EMBED_URL,
  OCCASIONS,
  PHONE_TEL,
  TIKTOK_URL,
  WA_DISPLAY,
  buildEnquiryMessage,
  enquirySchema,
  waLink,
  type Occasion,
} from "@/lib/whatsapp";

import {
  ExtLink,
  GoogleIcon,
  InstagramIcon,
  Ornament,
  Reveal,
  SectionHeading,
  SiteImage,
  TikTokIcon,
  WhatsAppIcon,
  btnGold,
  btnOutline,
} from "./primitives";

export function Social() {
  const { t } = useLang();
  return (
    <section id="instagram" className="bg-secondary/60 px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="@acitaliancollection" title={t.socialTitle} />
        <div className="mt-14 grid gap-4 lg:grid-cols-[1fr_minmax(0,300px)] lg:gap-6">
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {INSTAGRAM_TILES.map((tile, i) => (
              <Reveal key={tile.label} delay={i * 60}>
                <ExtLink href={INSTAGRAM_URL} label={`Instagram ${i + 1}`} className="group relative block overflow-hidden rounded-sm">
                  <SiteImage image={tile} alt={`${t.brand} Instagram ${i + 1}`} className="aspect-square w-full transition duration-700 group-hover:scale-105" />
                  <span className="absolute inset-0 flex items-center justify-center bg-charcoal/0 text-ivory opacity-0 transition group-hover:bg-charcoal/35 group-hover:opacity-100">
                    <InstagramIcon className="size-7" />
                  </span>
                </ExtLink>
              </Reveal>
            ))}
          </div>

          {/* [REEL / TIKTOK VIDEO] Swap the cover for an embedded reel when the client shares one. */}
          <Reveal delay={150}>
            <ExtLink
              href={TIKTOK_URL}
              label={t.reelSoon}
              className="group relative mx-auto block aspect-[9/16] max-h-[540px] w-full max-w-[300px] overflow-hidden rounded-sm bg-charcoal"
            >
              <SiteImage image={IMAGES.reel} alt={t.reelLabel} className="absolute inset-0 size-full opacity-85 transition duration-700 group-hover:scale-105" />
              <span className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-transparent to-charcoal/20" />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="flex size-16 items-center justify-center rounded-full border border-ivory/70 bg-charcoal/30 text-ivory backdrop-blur-sm transition group-hover:scale-110">
                  <Play className="size-6 translate-x-0.5 fill-current" aria-hidden="true" />
                </span>
              </span>
              <span className="absolute inset-x-0 bottom-0 flex items-center gap-2 p-5 text-sm font-medium text-ivory">
                <TikTokIcon className="size-4" />
                {t.reelSoon}
              </span>
            </ExtLink>
          </Reveal>
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <ExtLink href={INSTAGRAM_URL} className={btnGold}>
            <InstagramIcon className="size-5" />
            {t.follow}
          </ExtLink>
          <ExtLink href={TIKTOK_URL} className={cn(btnOutline, "border-charcoal/25 text-charcoal hover:border-gold")}>
            <TikTokIcon className="size-4" />
            TikTok
          </ExtLink>
        </div>
      </div>
    </section>
  );
}

function Stars({ n }: { n: number }) {
  return (
    <div className="flex gap-0.5 text-gold" aria-label={`${n} / 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} className={cn("size-4", i < n ? "fill-current" : "opacity-30")} strokeWidth={1.2} aria-hidden="true" />
      ))}
    </div>
  );
}

export function Reviews() {
  const { t } = useLang();
  const reviewHref = GOOGLE_REVIEW_LINK.startsWith("http") ? GOOGLE_REVIEW_LINK : null;
  return (
    <section id="reviews" className="px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow={t.reviewsEyebrow} title={t.reviewsTitle} />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {REVIEWS.map((r, i) => (
            <Reveal key={r.author} delay={i * 100} className="h-full">
              <figure className="flex h-full flex-col rounded-sm border border-gold/25 bg-card p-7">
                <div className="flex items-center justify-between">
                  <Stars n={r.rating} />
                  <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <GoogleIcon className="size-4" />
                    {t.googleReview}
                  </span>
                </div>
                {/* Google reviews are kept in their original English, word for word. */}
                <blockquote lang="en" dir="ltr" className="mt-5 flex-1 font-serif text-xl leading-snug text-charcoal">
                  “{r.text}”
                </blockquote>
                <figcaption className="mt-6 border-t border-gold/20 pt-4 text-sm font-semibold" dir="ltr">
                  {r.author}
                </figcaption>
              </figure>
            </Reveal>
          ))}
          {/* Slot for the next real review. */}
          <Reveal delay={200} className="h-full">
            <figure className="flex h-full min-h-56 flex-col items-center justify-center rounded-sm border border-dashed border-gold/40 bg-card/50 p-7 text-center">
              <Stars n={5} />
              <p className="mt-5 text-sm text-muted-foreground italic">{t.reviewPlaceholder}</p>
            </figure>
          </Reveal>
        </div>
        <div className="mt-10 text-center">
          {reviewHref ? (
            <ExtLink href={reviewHref} className={cn(btnOutline, "border-charcoal/25 text-charcoal hover:border-gold")}>
              <GoogleIcon className="size-4" />
              {t.leaveReview}
            </ExtLink>
          ) : (
            // [GOOGLE_REVIEW_LINK] Set GOOGLE_REVIEW_LINK in src/lib/whatsapp.ts to activate this button.
            <span
              className={cn(btnOutline, "cursor-not-allowed border-dashed border-charcoal/25 text-charcoal/60")}
              title="GOOGLE_REVIEW_LINK"
              aria-disabled="true"
            >
              <GoogleIcon className="size-4" />
              {t.leaveReview}
            </span>
          )}
        </div>
      </div>
    </section>
  );
}

export function Visit() {
  const { t } = useLang();
  return (
    <section id="visit" className="bg-charcoal text-ivory">
      <div className="mx-auto grid max-w-7xl lg:grid-cols-2">
        <div className="px-5 py-20 sm:px-8 sm:py-28 lg:pe-16">
          <Reveal>
            <p className="eyebrow !text-gold-soft">{t.visitEyebrow}</p>
            <h2 className="mt-4 text-4xl leading-[1.1] sm:text-5xl">{t.visitTitle}</h2>
            <Ornament className="mt-6 justify-start" light />
            <dl className="mt-10 space-y-6 text-base">
              <div className="flex gap-4">
                <MapPin className="mt-0.5 size-5 shrink-0 text-gold" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-semibold tracking-[0.2em] text-gold-soft uppercase rtl:tracking-normal">{t.addressLabel}</dt>
                  <dd className="mt-1 text-ivory/85">{t.address}</dd>
                </div>
              </div>
              <div className="flex gap-4">
                <Clock className="mt-0.5 size-5 shrink-0 text-gold" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-semibold tracking-[0.2em] text-gold-soft uppercase rtl:tracking-normal">{t.hoursLabel}</dt>
                  <dd className="mt-1 text-ivory/85">{t.hours}</dd>
                </div>
              </div>
              <div className="flex gap-4">
                <Phone className="mt-0.5 size-5 shrink-0 text-gold" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-semibold tracking-[0.2em] text-gold-soft uppercase rtl:tracking-normal">{t.phoneLabel}</dt>
                  <dd className="mt-1 text-ivory/85" dir="ltr">
                    {WA_DISPLAY}
                  </dd>
                </div>
              </div>
            </dl>
            <div className="mt-10 grid gap-3 sm:grid-cols-3">
              <ExtLink href={DIRECTIONS_URL} className={btnGold}>
                <Navigation className="size-4" aria-hidden="true" />
                {t.directions}
              </ExtLink>
              <a href={PHONE_TEL} className={cn(btnOutline, "border-ivory/40 text-ivory hover:border-ivory hover:bg-ivory/10")}>
                <Phone className="size-4" aria-hidden="true" />
                {t.call}
              </a>
              <ExtLink href={waLink(t.waVisit)} className={cn(btnOutline, "border-ivory/40 text-ivory hover:border-ivory hover:bg-ivory/10")}>
                <WhatsAppIcon className="size-4" />
                {t.whatsapp}
              </ExtLink>
            </div>
          </Reveal>
        </div>
        <div className="relative min-h-[360px] lg:min-h-full">
          <iframe
            title={`${t.brand} — Google Map`}
            src={MAP_EMBED_URL}
            className="absolute inset-0 size-full border-0 grayscale-[35%] sepia-[15%]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}

const FLAGS: Record<(typeof COUNTRY_CODES)[number], string> = {
  "+971": "🇦🇪",
  "+966": "🇸🇦",
  "+965": "🇰🇼",
  "+974": "🇶🇦",
  "+973": "🇧🇭",
  "+968": "🇴🇲",
  "+44": "🇬🇧",
  "+1": "🇺🇸",
  "+91": "🇮🇳",
};

type Errors = Partial<Record<"name" | "phone", string>>;

export function EnquiryForm() {
  const { t } = useLang();
  const [name, setName] = useState("");
  const [code, setCode] = useState<(typeof COUNTRY_CODES)[number]>("+971");
  const [phone, setPhone] = useState("");
  const [occasion, setOccasion] = useState<Occasion>("majlis");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [sentLink, setSentLink] = useState<string | null>(null);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const parsed = enquirySchema.safeParse({ name, code, phone, occasion, message: message.trim() || undefined });
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        if (issue.path[0] === "name") next.name = t.errName;
        if (issue.path[0] === "phone") next.phone = t.errPhone;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    const link = waLink(buildEnquiryMessage(parsed.data, t.occasionOptions[parsed.data.occasion]));
    setSentLink(link);
    window.open(link, "_blank", "noopener,noreferrer");
  }

  const field =
    "mt-2 block w-full rounded-sm border border-input bg-card px-4 py-3 text-base text-charcoal outline-none transition placeholder:text-muted-foreground/60 focus:border-gold focus:ring-2 focus:ring-gold/25";

  return (
    <section id="enquire" className="px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-2xl">
        <SectionHeading eyebrow={t.formEyebrow} title={t.formTitle} sub={t.formSub} />

        <Reveal className="mt-12">
          {sentLink ? (
            <div className="rounded-sm border border-gold/30 bg-card p-10 text-center" role="status">
              <CheckCircle2 className="mx-auto size-12 text-gold" strokeWidth={1.3} aria-hidden="true" />
              <p className="mt-5 font-serif text-2xl">{t.thanks}</p>
              <ExtLink href={sentLink} className={cn(btnGold, "mt-8")}>
                <WhatsAppIcon className="size-5" />
                {t.openWa}
              </ExtLink>
            </div>
          ) : (
            <form noValidate onSubmit={onSubmit} className="space-y-5 rounded-sm border border-gold/25 bg-card p-6 shadow-[0_24px_60px_-40px_rgb(0_0_0/0.4)] sm:p-10">
              <div>
                <label htmlFor="enq-name" className="text-sm font-medium">
                  {t.name}
                </label>
                <input
                  id="enq-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="name"
                  maxLength={80}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "enq-name-err" : undefined}
                  className={cn(field, errors.name && "border-destructive")}
                />
                {errors.name && (
                  <p id="enq-name-err" className="mt-1.5 text-sm text-destructive">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="enq-phone" className="text-sm font-medium">
                  {t.phone}
                </label>
                <div className="mt-2 flex gap-2" dir="ltr">
                  <select
                    aria-label="Country code"
                    value={code}
                    onChange={(e) => setCode(e.target.value as (typeof COUNTRY_CODES)[number])}
                    className={cn(field, "mt-0 w-auto shrink-0 pe-2")}
                  >
                    {COUNTRY_CODES.map((c) => (
                      <option key={c} value={c}>
                        {FLAGS[c]} {c}
                      </option>
                    ))}
                  </select>
                  <input
                    id="enq-phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel-national"
                    placeholder={code === "+971" ? "50 123 4567" : ""}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    maxLength={20}
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? "enq-phone-err" : undefined}
                    className={cn(field, "mt-0 min-w-0 flex-1", errors.phone && "border-destructive")}
                  />
                </div>
                {errors.phone && (
                  <p id="enq-phone-err" className="mt-1.5 text-sm text-destructive">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="enq-occasion" className="text-sm font-medium">
                  {t.occasion}
                </label>
                <select id="enq-occasion" value={occasion} onChange={(e) => setOccasion(e.target.value as Occasion)} className={field}>
                  {OCCASIONS.map((o) => (
                    <option key={o} value={o}>
                      {t.occasionOptions[o]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="enq-message" className="text-sm font-medium">
                  {t.message}
                </label>
                <textarea id="enq-message" rows={4} maxLength={800} value={message} onChange={(e) => setMessage(e.target.value)} className={field} />
              </div>

              <button type="submit" className={cn(btnGold, "w-full")}>
                <WhatsAppIcon className="size-5" />
                {t.submit}
              </button>
              <p className="text-center text-xs text-muted-foreground">{t.formNote}</p>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="border-t border-gold/25 bg-ivory px-5 pt-14 pb-28 sm:px-8 sm:pb-14">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 text-center">
        <a href="#top" className="flex flex-col items-center leading-none" aria-label={t.backToTop}>
          <span className="font-serif text-2xl font-semibold tracking-[0.25em]">AC ITALIAN</span>
          <span className="mt-1.5 text-[0.65rem] font-semibold tracking-[0.4em] text-gold-deep">COLLECTION</span>
        </a>
        <p className="max-w-md text-sm text-muted-foreground">{t.address}</p>
        <div className="flex items-center gap-3">
          {[
            { href: waLink(t.waGeneral), label: t.whatsapp, icon: <WhatsAppIcon className="size-4" /> },
            { href: INSTAGRAM_URL, label: "Instagram", icon: <InstagramIcon className="size-4" /> },
            { href: TIKTOK_URL, label: "TikTok", icon: <TikTokIcon className="size-4" /> },
          ].map((s) => (
            <ExtLink
              key={s.label}
              href={s.href}
              label={s.label}
              className="flex size-10 items-center justify-center rounded-full border border-gold/40 text-charcoal transition hover:bg-gold"
            >
              {s.icon}
            </ExtLink>
          ))}
        </div>
        <p className="text-xs text-muted-foreground">{t.rights}</p>
      </div>
    </footer>
  );
}

export function FloatingWhatsApp() {
  const { t } = useLang();
  return (
    <ExtLink
      href={waLink(t.waGeneral)}
      label={t.chat}
      className="fixed end-4 bottom-4 z-50 flex items-center gap-2 rounded-full bg-[#25D366] p-3.5 text-white shadow-[0_12px_30px_-8px_rgb(0_0_0/0.45)] transition hover:scale-105 sm:end-6 sm:bottom-6 sm:px-5 sm:py-3.5"
    >
      <WhatsAppIcon className="size-6 sm:size-5" />
      <span className="hidden text-sm font-semibold sm:inline">{t.chat}</span>
    </ExtLink>
  );
}
