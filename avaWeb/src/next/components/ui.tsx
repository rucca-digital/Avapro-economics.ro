import { useEffect, useRef, type ElementType, type ReactNode } from "react";

import { useLang } from "../i18n";
import { EASE, gsap, isFinePointer, prefersReducedMotion, useReveal } from "../lib/motion";

/* ------------------------------------------------------------------------ */
/* Section header: kicker, two-tone title, optional sub. Its one entrance is  */
/* a short fade-and-rise done in CSS, so it never competes with scrolling.    */
/* ------------------------------------------------------------------------ */

export function SectionHeader({
  id,
  kicker,
  a,
  b,
  sub,
  as: Tag = "h2",
  size = "md",
  side = false,
}: {
  id?: string;
  kicker: string;
  a: string;
  b?: string;
  sub?: string;
  as?: ElementType;
  size?: "md" | "lg";
  /** Put the sub text beside the title on large screens. */
  side?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useReveal(ref);

  const titleSize = size === "lg" ? "text-[clamp(2.5rem,8.5vw,6rem)]" : "text-[clamp(2.25rem,7vw,5rem)]";

  return (
    <div ref={ref} className={side ? "grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8" : ""}>
      <div className={side ? "lg:col-span-7" : ""}>
        <p className="kicker mb-4 md:mb-6">{kicker}</p>
        <Tag id={id} className={`${titleSize} leading-[1.02] font-medium`}>
          {a} {b && <span className="serif text-signal">{b}</span>}
        </Tag>
      </div>
      {sub && (
        <p
          className={`max-w-[34rem] text-[clamp(1.0625rem,2.2vw,1.25rem)] leading-relaxed text-fog ${
            side ? "lg:col-span-5" : "mt-5 md:mt-6"
          }`}
        >
          {sub}
        </p>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------------ */
/* Magnetic: desktop-only lean toward the cursor, settling with a soft        */
/* elastic when it leaves. Inert on touch and with reduced motion.            */
/* ------------------------------------------------------------------------ */

export function Magnetic({ children, strength = 0.3, className = "inline-block" }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !isFinePointer() || prefersReducedMotion()) return;
    const xTo = gsap.quickTo(el, "x", { duration: 0.4, ease: EASE.ui });
    const yTo = gsap.quickTo(el, "y", { duration: 0.4, ease: EASE.ui });
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * strength);
      yTo((e.clientY - (r.top + r.height / 2)) * strength);
    };
    const leave = () => gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: EASE.settle, overwrite: true });
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [strength]);
  return (
    <span ref={ref} className={className}>
      {children}
    </span>
  );
}

/* ------------------------------------------------------------------------ */
/* Buttons                                                                    */
/* ------------------------------------------------------------------------ */

type BtnProps = {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: "signal" | "ghost";
  className?: string;
  external?: boolean;
};

export function Button({ children, onClick, href, variant = "signal", className = "", external }: BtnProps) {
  const base =
    "group inline-flex h-12 min-w-11 items-center justify-center gap-2 rounded-full px-6 text-[15px] font-medium transition-[transform,background-color,border-color,color] duration-200 ease-[var(--ease-out-strong)] active:scale-[0.97]";
  const tone =
    variant === "signal"
      ? "bg-signal text-void hover:bg-[#d4ff4a]"
      : "border border-edge bg-white/[0.03] text-bone hover:border-fog/60 hover:bg-white/[0.06]";
  if (href)
    return (
      <a href={href} className={`${base} ${tone} ${className}`} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
        {children}
      </a>
    );
  return (
    <button type="button" onClick={onClick} className={`${base} ${tone} ${className}`}>
      {children}
    </button>
  );
}

export function Arrow({ className = "", dir = "right" }: { className?: string; dir?: "right" | "down" | "up" | "left" | "out" }) {
  const rot = { right: 0, down: 90, left: 180, up: -90, out: -45 }[dir];
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden className={className} style={{ transform: `rotate(${rot}deg)` }}>
      <path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ------------------------------------------------------------------------ */
/* Language toggle with a sliding pill. 44px tall for touch.                  */
/* ------------------------------------------------------------------------ */

export function LangToggle() {
  const { lang, setLang, t } = useLang();
  return (
    <div role="group" aria-label={t.nav.lang} className="relative inline-flex h-11 w-fit shrink-0 rounded-full border border-edge p-1 font-mono text-[11px]">
      <span
        aria-hidden
        className="absolute top-1 bottom-1 w-[calc(50%-4px)] rounded-full bg-bone transition-transform duration-300 ease-[var(--ease-out-expo)]"
        style={{ transform: lang === "en" ? "translateX(0)" : "translateX(100%)" }}
      />
      {(["en", "ro"] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`relative z-10 w-11 rounded-full uppercase transition-colors duration-200 after:absolute after:inset-x-0 after:-inset-y-[5px] after:content-[''] ${lang === l ? "text-void" : "text-fog hover:text-bone"}`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------------ */
/* Logo                                                                       */
/* ------------------------------------------------------------------------ */

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 font-semibold tracking-tight ${className}`}>
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden>
        <circle cx="4" cy="18" r="2.4" fill="#c6f432" />
        <circle cx="12" cy="6" r="2.4" fill="currentColor" />
        <circle cx="20" cy="18" r="2.4" fill="#c6f432" />
        <path d="M4 18 12 6l8 12" fill="none" stroke="#c6f432" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
      AvaPro
    </span>
  );
}

export function Check({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden className={className}>
      <path d="m3 8.5 3.2 3L13 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ------------------------------------------------------------------------ */
/* Cursor: a ring that trails the pointer, grows over anything clickable,     */
/* squishes on press and springs back. Fine pointers only, no reduced motion. */
/* ------------------------------------------------------------------------ */

const CLICKABLE = "a, button, label, summary, [role=button], [data-cursor]";

export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !isFinePointer() || prefersReducedMotion()) return;
    const xTo = gsap.quickTo(el, "x", { duration: 0.45, ease: EASE.ui });
    const yTo = gsap.quickTo(el, "y", { duration: 0.45, ease: EASE.ui });
    let shown = false;
    let hovering = false;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if (!shown) {
        shown = true;
        gsap.set(el, { x: e.clientX, y: e.clientY });
        gsap.to(el, { autoAlpha: 1, duration: 0.3 });
      }
      xTo(e.clientX);
      yTo(e.clientY);
      const target = e.target as Element | null;
      const over = !!target?.closest?.(CLICKABLE) && !target.closest("input, textarea, select");
      if (over !== hovering) {
        hovering = over;
        gsap.to(el, { scale: over ? 1.9 : 1, opacity: over ? 0.5 : 1, duration: 0.35, ease: EASE.ui, overwrite: "auto" });
      }
    };
    const onDown = () => gsap.to(el, { scale: hovering ? 1.5 : 0.7, duration: 0.15, ease: "power2.out", overwrite: "auto" });
    const onUp = () => gsap.to(el, { scale: hovering ? 1.9 : 1, duration: 0.6, ease: EASE.land, overwrite: "auto" });
    const onLeave = () => {
      shown = false;
      gsap.to(el, { autoAlpha: 0, duration: 0.3 });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-[95] -mt-4 -ml-4 size-8 rounded-full border border-signal/70 opacity-0 mix-blend-difference"
    />
  );
}
