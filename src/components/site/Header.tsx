import { useEffect, useState } from "react";

import { IMAGES } from "@/lib/content";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { isOpenNow, waLink } from "@/lib/whatsapp";

import { ExtLink, Ornament, Reveal, SiteImage, WhatsAppIcon, btnGold, btnOutline } from "./primitives";

/** Thin, blurred top bar: text logo on one side, live opening status + language + WhatsApp on the other. No nav links. */
export function TopBar() {
  const { t, lang, toggle } = useLang();
  // null until mounted so the server render never guesses Dubai time.
  const [open, setOpen] = useState<boolean | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const tick = () => setOpen(isOpenNow());
    tick();
    const id = window.setInterval(tick, 60_000);
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearInterval(id);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const status = open === null ? t.openDaily : open ? t.openNow : t.closedNow;
  const statusShort = open === null ? t.dailyShort : open ? t.openShort : t.closedShort;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 border-b backdrop-blur-md transition-colors duration-500",
        scrolled ? "border-gold/25 bg-ivory/85 text-charcoal" : "border-gold/20 bg-charcoal/25 text-ivory",
      )}
    >
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:h-16 sm:px-8">
        {/* [LOGO] Text logo until the client's logo file is supplied. */}
        <a href="#top" className="flex shrink-0 items-baseline gap-1.5 leading-none" aria-label={t.brand}>
          <span className="font-serif text-lg font-semibold tracking-[0.2em] sm:text-2xl">AC ITALIAN</span>
          <span className={cn("hidden text-[0.6rem] font-semibold tracking-[0.35em] min-[380px]:inline sm:text-[0.65rem]", scrolled ? "text-gold-deep" : "text-gold-soft")}>
            COLLECTION
          </span>
        </a>

        <div className="flex min-w-0 items-center gap-2 sm:gap-4">
          <p className="flex min-w-0 items-center gap-2 text-[0.68rem] font-medium whitespace-nowrap sm:text-sm" aria-live="polite">
            <span className="relative flex size-2 shrink-0">
              {open !== false && <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />}
              <span className={cn("relative inline-flex size-2 rounded-full", open === false ? "bg-stone-400" : "animate-pulse bg-emerald-500")} />
            </span>
            <span className="truncate sm:hidden">{statusShort}</span>
            <span className="hidden truncate sm:inline">{status}</span>
          </p>
          <button
            type="button"
            onClick={toggle}
            className={cn(
              "shrink-0 rounded-sm border px-2 py-1 text-xs font-semibold transition sm:px-2.5",
              scrolled ? "border-charcoal/20 hover:border-gold" : "border-ivory/35 hover:border-ivory",
            )}
            aria-label={lang === "en" ? "التبديل إلى العربية" : "Switch to English"}
            lang={lang === "en" ? "ar" : "en"}
          >
            {t.langSwitch}
          </button>
          <ExtLink
            href={waLink(t.waGeneral)}
            label={t.whatsapp}
            className="flex size-8 shrink-0 items-center justify-center rounded-full bg-gold text-charcoal transition hover:brightness-110 sm:size-9"
          >
            <WhatsAppIcon className="size-4 sm:size-[1.1rem]" />
          </ExtLink>
        </div>
      </div>
    </header>
  );
}

export function Hero() {
  const { t } = useLang();
  return (
    <section id="top" className="relative flex min-h-[100svh] items-end overflow-hidden bg-charcoal sm:items-center">
      <SiteImage image={IMAGES.hero} alt={t.heroTitle} priority className="absolute inset-0 size-full" />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/45 to-charcoal/30 sm:bg-gradient-to-r sm:from-charcoal/85 sm:via-charcoal/45 sm:to-transparent rtl:sm:bg-gradient-to-l" />

      <div className="relative mx-auto w-full max-w-7xl px-5 pt-28 pb-16 sm:px-8 sm:pt-32 sm:pb-24">
        <div className="max-w-2xl text-ivory">
          <p className="eyebrow animate-in fade-in slide-in-from-bottom-2 !text-gold-soft duration-700">{t.tagline}</p>
          <h1 className="mt-5 text-[2.6rem] leading-[1.02] animate-in fade-in slide-in-from-bottom-4 duration-1000 sm:text-6xl lg:text-7xl">
            {t.heroTitle}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ivory/85 animate-in fade-in duration-1000 sm:text-lg">{t.heroSub}</p>
          <div className="mt-9 flex flex-col gap-3 animate-in fade-in slide-in-from-bottom-2 duration-1000 sm:flex-row">
            <ExtLink href={waLink(t.waGeneral)} className={btnGold}>
              <WhatsAppIcon className="size-5" />
              {t.orderWa}
            </ExtLink>
            <a href="#visit" className={cn(btnOutline, "border-ivory/60 text-ivory hover:border-ivory hover:bg-ivory/10")}>
              {t.visit}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function TrustStrip() {
  const { t } = useLang();
  return (
    <div className="border-y border-gold/25 bg-ivory">
      <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-px bg-gold/15 sm:grid-cols-4">
        {t.trust.map((item) => (
          <li key={item} className="flex items-center justify-center gap-2 bg-ivory px-3 py-5 text-center text-xs font-medium tracking-wide text-charcoal sm:text-sm">
            <span className="text-gold" aria-hidden="true">✦</span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Occasions() {
  const { t } = useLang();
  return (
    <section id="occasions" className="px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal className="text-center">
          <p className="eyebrow">{t.occasionsEyebrow}</p>
          <h2 className="mx-auto mt-4 max-w-2xl text-4xl leading-[1.1] sm:text-5xl">{t.occasionsTitle}</h2>
          <Ornament className="mt-6" />
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {t.occasions.map((o, i) => (
            <Reveal key={o.key} delay={i * 90}>
              <article className="group relative flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-sm bg-charcoal">
                <SiteImage
                  image={IMAGES.occasions[o.key as keyof typeof IMAGES.occasions]}
                  alt={o.title}
                  className="absolute inset-0 size-full transition duration-[1.2s] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/95 via-charcoal/40 to-transparent" />
                <div className="relative p-3 text-ivory sm:p-6">
                  <h3 className="text-xl leading-tight sm:text-3xl">{o.title}</h3>
                  <p className="mt-2 hidden text-sm leading-relaxed text-ivory/80 sm:block">{o.text}</p>
                  <ExtLink
                    href={waLink(`${t.waIntro} ${o.title}`)}
                    className="mt-3 inline-flex items-center gap-1.5 border-b border-gold-soft/60 pb-0.5 text-xs font-semibold text-gold-soft transition hover:border-gold-soft sm:mt-5 sm:text-sm"
                  >
                    <WhatsAppIcon className="size-3.5 sm:size-4" />
                    {t.askWa}
                  </ExtLink>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
