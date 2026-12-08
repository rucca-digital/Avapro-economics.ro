import { useEffect, useRef } from "react";

import { prefersReducedMotion } from "../lib/motion";

/*
  A number that counts up once, when it scrolls into view. The final value is
  rendered from the start and digits are tabular, so nothing around it moves.
*/
export function Counter({ value, suffix = "", className = "" }: { value: number; suffix?: string; className?: string }) {
  const num = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = num.current;
    if (!el || prefersReducedMotion()) return;
    let raf = 0;
    const io = new IntersectionObserver(([en]) => {
      if (!en.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const k = Math.min(1, (now - start) / 1200);
        const next = String(Math.round(value * (1 - Math.pow(1 - k, 3))));
        if (el.textContent !== next) el.textContent = next;
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      el.textContent = "0";
      raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      el.textContent = String(value);
    };
  }, [value]);

  return (
    <span className={`flex items-baseline leading-none font-medium tracking-[-0.05em] tabular-nums ${className}`}>
      {/* Reserve the final width so counting never shifts the label beside it. */}
      <span className="relative inline-block">
        <span className="invisible" aria-hidden>
          {value}
        </span>
        <span ref={num} className="absolute inset-0">
          {value}
        </span>
      </span>
      {suffix && <span className="text-signal">{suffix}</span>}
    </span>
  );
}
