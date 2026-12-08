import { useEffect, useRef, useState } from "react";

import { useLang } from "../i18n";
import { isLowEnd } from "../lib/canvas2d";
import { mountHero } from "../lib/hero-mount";
import type { HeroScene } from "../lib/hero-scene";
import { goTo, prefersReducedMotion } from "../lib/motion";
import { Arrow, Button, Magnetic } from "./ui";

type OrientationCtor = typeof DeviceOrientationEvent & { requestPermission?: () => Promise<"granted" | "denied"> };

const MOBILE_QUERY = "(max-width: 1023px), (pointer: coarse)";
const getOrientation = () => (window as unknown as { DeviceOrientationEvent?: OrientationCtor }).DeviceOrientationEvent;
/** iOS needs a tap to grant gyroscope access; without a prompt there, phones tilt only where it's free (Android). */
const gyroNeedsTap = () =>
  typeof window !== "undefined" &&
  !prefersReducedMotion() && window.matchMedia(MOBILE_QUERY).matches && typeof getOrientation()?.requestPermission === "function";

/*
  Hero. The text comes first and is readable on first paint, on every screen.
  The 3D graph lives in its own stage: beside the text on desktop, below it as
  a wide band on phones. Nothing animates behind the copy.
*/
export function Hero() {
  const { t } = useLang();
  const stage = useRef<HTMLDivElement>(null);
  const holder = useRef<HTMLDivElement>(null);
  const scene = useRef<HeroScene | null>(null);
  const gyroBase = useRef<number | null>(null);
  const lastX = useRef<number | null>(null);
  const [ready, setReady] = useState(false);

  // Start the graph after first paint, stop it off screen, wire inputs.
  useEffect(() => {
    const box = stage.current;
    const host = holder.current;
    if (!box || !host) return;
    let cancelled = false;
    let onScreen = true;
    const mobile = window.matchMedia(MOBILE_QUERY).matches;
    const reduced = prefersReducedMotion();
    const sync = () => scene.current?.setActive(onScreen && !document.hidden);

    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 120));
    idle(() => {
      if (cancelled) return;
      mountHero(host, {
        mobile,
        reducedMotion: reduced,
        lowEnd: isLowEnd(),
        width: box.clientWidth,
        height: box.clientHeight,
        dpr: window.devicePixelRatio || 1,
      })
        .then((s) => {
          if (cancelled) return s.dispose();
          scene.current = s;
          sync();
          setReady(true);
        })
        .catch(() => {
          /* No canvas: the static glow stays. */
        });
    });

    const ro = new ResizeObserver(() => scene.current?.resize(box.clientWidth, box.clientHeight));
    ro.observe(box);
    const io = new IntersectionObserver(([en]) => {
      onScreen = en.isIntersecting;
      sync();
    });
    io.observe(box);
    document.addEventListener("visibilitychange", sync);

    // Desktop: the object leans slightly toward the cursor.
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      scene.current?.setPointer((e.clientX / window.innerWidth) * 2 - 1, -((e.clientY / window.innerHeight) * 2 - 1));
    };
    if (!reduced) window.addEventListener("pointermove", onPointer, { passive: true });

    // Phones: tilt with the gyroscope, relative to how the phone was first held.
    const onOrientation = (e: DeviceOrientationEvent) => {
      if (e.beta == null || e.gamma == null) return;
      if (gyroBase.current == null) gyroBase.current = e.beta;
      scene.current?.setPointer(e.gamma / 25, -(e.beta - gyroBase.current) / 25);
    };
    if (!reduced && mobile && getOrientation() && !gyroNeedsTap()) window.addEventListener("deviceorientation", onOrientation);

    return () => {
      cancelled = true;
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("deviceorientation", onOrientation);
      scene.current?.dispose();
      scene.current = null;
    };
  }, []);

  // Drag (mouse or touch) spins the object. touch-action: pan-y keeps vertical page scroll.
  const onDown = (e: React.PointerEvent) => {
    lastX.current = e.clientX;
  };
  const onMove = (e: React.PointerEvent) => {
    if (lastX.current == null) return;
    scene.current?.drag(e.clientX - lastX.current);
    lastX.current = e.clientX;
  };
  const onUp = () => {
    lastX.current = null;
  };

  return (
    <section id="top" className="relative" aria-labelledby="hero-title">
      <div className="container-x grid gap-10 pt-28 pb-4 lg:min-h-svh lg:grid-cols-12 lg:items-center lg:gap-8 lg:pt-28 lg:pb-16">
        <div className="lg:col-span-6">
          <h1 id="hero-title" className="text-[clamp(2.625rem,11vw,6.25rem)] leading-[0.98] font-medium">
            {t.hero.titleA} <span className="serif text-signal">{t.hero.titleB}</span>{" "}
            <span className="text-fog">{t.hero.titleC}</span>
          </h1>
          <p className="mt-6 max-w-[32rem] text-[clamp(1.0625rem,2.4vw,1.25rem)] leading-relaxed text-bone/80 md:mt-8">
            {t.hero.sub}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row md:mt-10">
            <Magnetic className="block sm:inline-block">
              <Button href="/contact/" className="w-full sm:w-auto">
                {t.hero.cta}
                <Arrow className="transition-transform duration-200 group-hover:translate-x-0.5" />
              </Button>
            </Magnetic>
            <Button variant="ghost" onClick={() => goTo("work")} className="w-full sm:w-auto">
              {t.hero.secondary}
            </Button>
          </div>
        </div>

        {/* 3D stage: its own space, never under the text. A wide band on phones, a square on desktop. */}
        <div className="lg:col-span-6">
          <div ref={stage} className="relative -mx-5 aspect-[4/3] sm:mx-0 lg:aspect-square">
            <div
              aria-hidden
              className="absolute inset-[6%] rounded-full bg-[radial-gradient(closest-side,rgb(75_92_255/0.16),rgb(198_244_50/0.04)_60%,transparent)]"
            />
            <div
              ref={holder}
              aria-hidden
              data-cursor
              onPointerDown={onDown}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerCancel={onUp}
              onPointerLeave={onUp}
              className={`absolute inset-0 cursor-grab touch-pan-y transition-opacity duration-700 active:cursor-grabbing ${ready ? "opacity-100" : "opacity-0"}`}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
