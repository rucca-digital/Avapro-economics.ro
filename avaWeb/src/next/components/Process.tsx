import { useEffect, useRef } from "react";

import { useLang } from "../i18n";
import { prefersReducedMotion } from "../lib/motion";
import { SectionHeader } from "./ui";

/* Signature animation: each step lights up as it's reached and the spine grows to it. */
export function Process() {
  const { t, lang } = useLang();
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const steps = [...el.querySelectorAll<HTMLElement>("[data-step]")];
    const spine = el.querySelector<HTMLElement>("[data-spine]");
    if (prefersReducedMotion()) {
      steps.forEach((s) => s.classList.add("is-on"));
      return;
    }
    // "Intersecting" here means: above the line 65% down the screen.
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => en.target.classList.toggle("is-on", en.isIntersecting));
        const lit = steps.filter((s) => s.classList.contains("is-on")).length;
        if (spine) spine.style.transform = `scaleY(${lit / steps.length})`;
      },
      { rootMargin: "100000px 0px -35% 0px" },
    );
    steps.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [lang]);

  return (
    <section ref={root} id="process" className="relative py-12 md:py-24" aria-labelledby="process-title">
      <div className="container-x">
        <SectionHeader id="process-title" kicker={t.process.kicker} a={t.process.titleA} b={t.process.titleB} />

        <ol data-timeline className="relative mt-8 md:mt-14">
          <span aria-hidden className="absolute top-2 bottom-2 left-[11px] w-px bg-edge md:left-[calc(33.333%+11px)]" />
          <span
            data-spine
            aria-hidden
            className="absolute top-2 bottom-2 left-[11px] w-px origin-top [transform:scaleY(0)] bg-signal transition-transform duration-700 ease-[var(--ease-out-strong)] motion-reduce:![transform:none] md:left-[calc(33.333%+11px)]"
          />
          {t.process.steps.map((s, i) => (
            <li key={s.title} data-step className="group relative grid pb-8 last:pb-0 md:grid-cols-3 md:pb-14">
              <span className="hidden pt-1 pr-10 text-right font-mono text-sm text-fog md:block">{String(i + 1).padStart(2, "0")}</span>
              <div className="relative pl-12 md:col-span-2">
                <span
                  aria-hidden
                  className="absolute top-1.5 left-0 grid size-[23px] place-items-center rounded-full border border-edge bg-void transition-colors duration-500 group-[.is-on]:border-signal"
                >
                  <span className="size-2 rounded-full bg-edge transition-colors duration-500 group-[.is-on]:bg-signal" />
                </span>
                <h3 className="text-[clamp(1.5rem,5.5vw,2.75rem)] font-medium tracking-tight text-bone/40 transition-colors duration-500 group-[.is-on]:text-bone">
                  <span className="mr-3 font-mono text-sm text-fog md:hidden">{String(i + 1).padStart(2, "0")}</span>
                  {s.title}
                </h3>
                <p className="mt-2 max-w-lg text-[1.0625rem] leading-relaxed text-fog md:text-lg">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
