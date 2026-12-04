import { useEffect, useRef, useState, type ReactNode } from "react";

import type { Img } from "@/lib/content";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/**
 * Lazy-loaded image. If the photo can't load it tries `image.fallback`, and if that fails too it shows a
 * labelled placeholder (e.g. "[PRODUCT IMAGE 3]") so every image slot is easy to spot and swap.
 */
export function SiteImage({
  image,
  alt,
  className,
  priority = false,
}: {
  image: Img;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  // 0 = main photo, 1 = fallback photo, 2 = placeholder
  const [stage, setStage] = useState(0);
  const ref = useRef<HTMLImageElement>(null);
  const { t } = useLang();

  const fail = () => setStage((s) => (s === 0 && image.fallback ? 1 : 2));

  // Reset when a different image is passed in (e.g. the lightbox switching pieces).
  useEffect(() => setStage(0), [image.src]);

  // An image that failed before hydration never fires onError in React, so check once mounted.
  useEffect(() => {
    const el = ref.current;
    if (el && el.complete && el.naturalWidth === 0) fail();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage]);

  if (stage === 2) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          "flex items-center justify-center bg-[repeating-linear-gradient(135deg,var(--gold-soft)_0_12px,var(--ivory)_12px_24px)] p-4 text-center",
          className,
        )}
      >
        <span className="rounded-sm border border-gold/50 bg-ivory/90 px-3 py-2 font-sans text-[0.65rem] font-semibold tracking-[0.18em] text-gold-deep uppercase">
          [{image.label}]
          <span className="sr-only"> {t.imagePlaceholder}</span>
        </span>
      </div>
    );
  }

  return (
    <img
      key={stage}
      ref={ref}
      src={stage === 1 && image.fallback ? image.fallback : image.src}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={priority ? "high" : "auto"}
      onError={fail}
      className={cn("object-cover", className)}
    />
  );
}

/** Fades its children up once they scroll into view. */
export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn("reveal", visible && "is-visible", className)}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}

/** Thin gold rule with a small arabesque diamond in the middle. */
export function Ornament({ className, light = false }: { className?: string; light?: boolean }) {
  const stroke = light ? "var(--gold-soft)" : "var(--gold)";
  return (
    <div className={cn("flex items-center justify-center gap-3", className)} aria-hidden="true">
      <span className="h-px w-12 sm:w-20" style={{ background: `linear-gradient(to right, transparent, ${stroke})` }} />
      <svg width="28" height="14" viewBox="0 0 28 14" fill="none">
        <path d="M14 1 L19 7 L14 13 L9 7 Z" stroke={stroke} strokeWidth="1" />
        <circle cx="14" cy="7" r="1.6" fill={stroke} />
        <path d="M2 7 Q5.5 3 9 7 M19 7 Q22.5 11 26 7" stroke={stroke} strokeWidth="0.9" />
      </svg>
      <span className="h-px w-12 sm:w-20" style={{ background: `linear-gradient(to left, transparent, ${stroke})` }} />
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  sub,
  light = false,
  className,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  light?: boolean;
  className?: string;
}) {
  return (
    <Reveal className={cn("mx-auto max-w-2xl text-center", className)}>
      <p className={cn("eyebrow", light && "!text-gold-soft")}>{eyebrow}</p>
      <h2 className={cn("mt-4 text-4xl leading-[1.1] sm:text-5xl", light ? "text-ivory" : "text-charcoal")}>{title}</h2>
      <Ornament className="mt-6" light={light} />
      {sub && <p className={cn("mt-6 text-base leading-relaxed", light ? "text-ivory/80" : "text-muted-foreground")}>{sub}</p>}
    </Reveal>
  );
}

/* Brand glyphs (lucide no longer ships brand icons). */
export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.56.93.95-3.47-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.23-9.43 9.43-9.43 2.52 0 4.89.98 6.67 2.77a9.36 9.36 0 0 1 2.76 6.67c0 5.2-4.23 9.43-9.43 9.43m8.02-17.45A11.27 11.27 0 0 0 12.05.73C5.8.73.72 5.81.72 12.06c0 2 .52 3.95 1.51 5.66L.62 23.6l6.01-1.58a11.3 11.3 0 0 0 5.41 1.38h.01c6.25 0 11.33-5.08 11.34-11.33 0-3.03-1.18-5.88-3.32-8.02" />
    </svg>
  );
}

export function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5 2.6 2.6 0 0 1-2.6-2.6 2.6 2.6 0 0 1 3.37-2.48V9.67a5.7 5.7 0 0 0-.77-.05A5.69 5.69 0 0 0 4.17 15.3 5.69 5.69 0 0 0 9.86 21a5.69 5.69 0 0 0 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3a4.3 4.3 0 0 1-3.25-1.48" />
    </svg>
  );
}

export function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23" />
      <path fill="#FBBC05" d="M5.84 14.1A6.6 6.6 0 0 1 5.5 12c0-.73.13-1.44.34-2.1V7.06H2.18A11 11 0 0 0 1 12c0 1.78.43 3.45 1.18 4.94z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15A10.6 10.6 0 0 0 12 1 11 11 0 0 0 2.18 7.06L5.84 9.9C6.71 7.31 9.14 5.38 12 5.38" />
    </svg>
  );
}

/** Opens in a new tab; used for every WhatsApp / social / maps link. */
export function ExtLink({ href, className, children, label }: { href: string; className?: string; children: ReactNode; label?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} aria-label={label}>
      {children}
    </a>
  );
}

export const btnGold =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-sm bg-gold px-7 py-3 text-sm font-semibold tracking-wide text-charcoal shadow-[0_8px_24px_-12px_var(--gold)] transition hover:brightness-105 hover:shadow-[0_12px_28px_-12px_var(--gold)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";
export const btnOutline =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-sm border px-7 py-3 text-sm font-semibold tracking-wide transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";
