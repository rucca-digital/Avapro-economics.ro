import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useEffect, useLayoutEffect, useSyncExternalStore, type DependencyList, type RefObject } from "react";

let triggers = false;
/**
 * ScrollTrigger keeps an animation loop alive for as long as it is registered,
 * so it is only switched on by the one thing that needs it: the desktop gallery.
 * Phones never load it.
 */
export function enableScrollTrigger() {
  if (triggers) return;
  triggers = true;
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
}
/** Re-measure pins after copy or fonts change. No-op where there are none. */
export function refreshScroll() {
  if (triggers) ScrollTrigger.refresh();
}

/*
  Motion principles (revised: calm)
  - One signature animation per section. Everything else is still.
  - Nothing moves behind text. Nothing loops faster than 6s.
  - Section entrances: a single CSS-3D tilt-up of the header block (SectionHeader).
  - Entrances: expo out, ~1s. UI feedback: 160–240ms, strong ease-out.
  - Cartoon principles, only where something "lands": counters, the project
    badge, form chips, the footer wordmark on hover.
  - Scroll-linked motion follows the scroll directly (scrub: true). Lenis already
    smooths the wheel on desktop; a second delay on top feels rubbery.
  - Entrances on scroll are CSS transitions (useReveal), so they run off the main thread.
*/
export const EASE = {
  out: "expo.out",
  ui: "power3.out",
  land: "back.out(1.6)",
  settle: "elastic.out(1, 0.45)",
};

export { gsap };

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const isFinePointer = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(hover: hover) and (pointer: fine)").matches;

let lenis: Lenis | null = null;

/**
 * Smooth wheel scrolling on desktop only. Phones keep native scrolling: it is
 * already smooth, runs off the main thread, and costs nothing on old devices.
 */
export function startSmoothScroll() {
  if (prefersReducedMotion() || lenis || !isFinePointer()) return () => {};
  lenis = new Lenis({ lerp: 0.12, wheelMultiplier: 1 });
  lenis.on("scroll", () => triggers && ScrollTrigger.update());
  const tick = (time: number) => lenis?.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  return () => {
    gsap.ticker.remove(tick);
    lenis?.destroy();
    lenis = null;
  };
}

/** Freeze page scroll (menu overlay). */
export function lockScroll(on: boolean) {
  if (lenis) {
    if (on) lenis.stop();
    else lenis.start();
  }
  document.documentElement.style.overflow = on ? "hidden" : "";
}

/**
 * Go to a section. On the home page it scrolls; from another page it
 * navigates to "/#id".
 */
export function goTo(id: string) {
  if (document.getElementById(id)) scrollToId(id);
  else window.location.href = `/#${id}`;
}

/** On load with a #hash, scroll there once pins and fonts have settled. */
export function useHashScroll() {
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    let done = false;
    const go = () => {
      if (done) return;
      done = true;
      refreshScroll();
      const el = document.getElementById(id);
      if (!el) return;
      if (lenis) lenis.scrollTo(el, { immediate: true, force: true });
      else el.scrollIntoView();
    };
    void document.fonts?.ready.then(() => setTimeout(go, 50));
    const fallback = setTimeout(go, 1200);
    return () => clearTimeout(fallback);
  }, []);
}

export function useMedia(query: string) {
  // `false` while hydrating (what the pre-rendered HTML assumed), then the real answer.
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: 0, duration: 1.4 });
  else el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
}

export function scrollToTop() {
  if (lenis) lenis.scrollTo(0, { duration: 1.6 });
  else window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
}

/** gsap.context bound to a ref, reverted on unmount or when deps change. */
export function useGsap(
  scope: RefObject<HTMLElement | null>,
  fn: (ctx: gsap.Context) => void | (() => void),
  deps: DependencyList = [],
) {
  useLayoutEffect(() => {
    if (!scope.current) return;
    const ctx = gsap.context((self) => fn(self), scope.current);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/** Sets --mx/--my on an element so `.lit` cards catch the cursor. */
export function trackLight(e: React.PointerEvent<HTMLElement>) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${e.clientX - r.left}px`);
  el.style.setProperty("--my", `${e.clientY - r.top}px`);
}

/**
 * Fade-and-rise once, when the element enters the screen. Pair with the
 * `[data-reveal]` rules in styles.css: opacity and transform only.
 */
export function useReveal<T extends HTMLElement>(ref: RefObject<T | null>) {
  useLayoutEffect(() => {
    const el = ref.current;
    // Anything already on screen stays put: hiding it again would just flash.
    if (!el || prefersReducedMotion() || el.getBoundingClientRect().top < window.innerHeight) return;
    el.dataset.reveal = "pending";
    const io = new IntersectionObserver(
      ([en]) => {
        if (!en.isIntersecting) return;
        el.dataset.reveal = "in";
        io.disconnect();
      },
      // The huge top margin counts everything above the screen as "seen", so a
      // fast fling or a jump link that skips past an element still reveals it.
      { rootMargin: "100000px 0px -4% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
}
