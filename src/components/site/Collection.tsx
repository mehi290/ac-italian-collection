import { Gem, Gift, MessageCircleHeart, Store } from "lucide-react";
import { useState } from "react";

import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { GALLERY_PREVIEW, IMAGES, PRODUCTS, type Shape } from "@/lib/content";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { waLink } from "@/lib/whatsapp";

import { ExtLink, Ornament, Reveal, SectionHeading, SiteImage, WhatsAppIcon, btnGold, btnOutline } from "./primitives";

const SHAPE_CLASS: Record<Shape, string> = { tall: "aspect-[4/5]", square: "aspect-square", wide: "aspect-[4/3]" };

export function Gallery() {
  const { t, lang } = useLang();
  const [active, setActive] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? PRODUCTS : PRODUCTS.slice(0, GALLERY_PREVIEW);
  const current = active === null ? null : PRODUCTS[active];
  const currentName = current ? t.products[current.key] : "";

  return (
    <section id="collection" className="bg-secondary/60 px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow={t.galleryEyebrow} title={t.galleryTitle} />

        <div className="masonry mt-14 columns-2 lg:columns-3">
          {visible.map((p, i) => {
            const name = t.products[p.key];
            return (
              <Reveal key={p.key} delay={(i % 3) * 80}>
                <figure className="group overflow-hidden rounded-sm border border-gold/15 bg-card shadow-[0_18px_40px_-28px_rgb(0_0_0/0.35)]">
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    className="relative block w-full overflow-hidden focus-visible:outline-2 focus-visible:outline-gold"
                    aria-label={name}
                  >
                    <SiteImage
                      image={p.image}
                      alt={name}
                      className={cn("w-full transition duration-[1.2s] group-hover:scale-[1.04]", SHAPE_CLASS[p.shape])}
                    />
                  </button>
                  <figcaption className="flex items-start justify-between gap-3 p-3 sm:p-5">
                    <div className="min-w-0">
                      <p className="text-[0.6rem] font-semibold tracking-[0.2em] text-gold-deep uppercase rtl:tracking-normal sm:text-[0.65rem]">
                        {t.madeInItaly} 🇮🇹
                      </p>
                      <h3 className="mt-1 text-base leading-snug sm:text-xl">{name}</h3>
                      {p.period && <p className="mt-1 text-xs text-muted-foreground">{p.period[lang]}</p>}
                      <p className="mt-1 text-xs text-muted-foreground italic sm:text-sm">{t.priceOnRequest}</p>
                      <button
                        type="button"
                        onClick={() => setActive(i)}
                        className="mt-2 hidden text-xs font-semibold text-gold-deep underline-offset-4 hover:underline sm:inline"
                      >
                        {t.viewPiece} {lang === "ar" ? "←" : "→"}
                      </button>
                    </div>
                    <ExtLink
                      href={waLink(`${t.waIntro} ${name}`)}
                      label={`${t.enquireAbout} ${name}`}
                      className="flex size-9 shrink-0 items-center justify-center rounded-full border border-gold/40 text-gold-deep transition hover:bg-gold hover:text-charcoal sm:size-10"
                    >
                      <WhatsAppIcon className="size-4" />
                    </ExtLink>
                  </figcaption>
                </figure>
              </Reveal>
            );
          })}
        </div>

        {PRODUCTS.length > GALLERY_PREVIEW && (
          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={() => {
                if (showAll) document.getElementById("collection")?.scrollIntoView();
                setShowAll((v) => !v);
              }}
              aria-expanded={showAll}
              className={cn(btnOutline, "border-gold/60 text-charcoal hover:bg-gold/10")}
            >
              {showAll ? t.showFewer : `${t.showAll} (${PRODUCTS.length})`}
            </button>
          </div>
        )}
      </div>

      <Dialog open={active !== null} onOpenChange={(o) => !o && setActive(null)}>
        <DialogContent className="max-w-3xl gap-0 overflow-hidden border-gold/30 bg-ivory p-0">
          {current && (
            <>
              <SiteImage image={current.image} alt={currentName} className="max-h-[60vh] w-full bg-[#d9d9d7] object-contain" />
              <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                <div>
                  <p className="eyebrow">{t.madeInItaly} 🇮🇹</p>
                  <DialogTitle className="mt-1 font-serif text-2xl font-medium">{currentName}</DialogTitle>
                  {current.description && <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">{current.description[lang]}</p>}
                  {(current.period || current.dimensions) && (
                    <dl className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm">
                      {current.period && (
                        <div className="flex gap-1.5">
                          <dt className="font-semibold">{t.periodLabel}:</dt>
                          <dd className="text-muted-foreground">{current.period[lang]}</dd>
                        </div>
                      )}
                      {current.dimensions && (
                        <div className="flex gap-1.5">
                          <dt className="font-semibold">{t.sizeLabel}:</dt>
                          <dd className="text-muted-foreground">{current.dimensions[lang]}</dd>
                        </div>
                      )}
                    </dl>
                  )}
                  <DialogDescription className="mt-2 italic">{t.priceOnRequest}</DialogDescription>
                </div>
                <ExtLink href={waLink(`${t.waIntro} ${currentName}`)} className={btnGold}>
                  <WhatsAppIcon className="size-5" />
                  {t.askWa}
                </ExtLink>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}

export function Story() {
  const { t } = useLang();
  return (
    <section id="craft" className="px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <div className="relative">
            <div className="absolute -inset-3 border border-gold/30 sm:-inset-4" aria-hidden="true" />
            <SiteImage image={IMAGES.artisan} alt={t.storyEyebrow} className="relative aspect-[4/5] w-full rounded-sm" />
          </div>
        </Reveal>
        <Reveal delay={120}>
          <p className="eyebrow">{t.storyEyebrow}</p>
          <h2 className="mt-4 text-4xl leading-[1.1] sm:text-5xl">{t.storyTitle}</h2>
          <Ornament className="mt-6 justify-start" />
          <div className="mt-8 space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            {t.storyParas.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>
          <p className="mt-10 font-serif text-3xl text-gold-deep italic sm:text-4xl">{t.storyLine}</p>
        </Reveal>
      </div>
    </section>
  );
}

const WHY_ICONS = [Gem, Store, MessageCircleHeart, Gift];

export function Why() {
  const { t } = useLang();
  return (
    <section className="bg-charcoal px-5 py-20 text-ivory sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow={t.whyEyebrow} title={t.whyTitle} light />
        <div className="mt-14 grid gap-px overflow-hidden rounded-sm bg-gold/20 sm:grid-cols-2 lg:grid-cols-4">
          {t.why.map((w, i) => {
            const Icon = WHY_ICONS[i] ?? Gem;
            return (
              <Reveal key={w.title} delay={i * 90} className="h-full">
                <div className="h-full bg-charcoal p-8">
                  <Icon className="size-7 text-gold" strokeWidth={1.3} aria-hidden="true" />
                  <h3 className="mt-6 text-2xl">{w.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ivory/70">{w.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
