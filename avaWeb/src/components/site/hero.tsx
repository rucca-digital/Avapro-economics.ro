import type * as React from "react";
import { CAPABILITIES, COMPETITIONS, STATS, TONES } from "@/lib/site-data";
import { cn } from "@/lib/utils";
import { ButtonLink, Container } from "./ui";

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as React.CSSProperties;

export function Hero() {
  return (
    <section id="top" className="pt-14 pb-16 md:pt-24 md:pb-24">
      <Container className="flex flex-col gap-12">
        <div className="flex flex-col gap-8">
          <h1 className="rise max-w-5xl text-[clamp(2.75rem,8.5vw,6.5rem)] leading-[0.95] font-extrabold tracking-[-0.045em]">
            Medal-winning engineers.{" "}
            <span className="text-cobalt">Software that lasts.</span>
          </h1>
          <div className="rise flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between" style={delay(60)}>
            <p className="max-w-xl text-xl leading-relaxed text-pretty text-muted">
              We build web, mobile and AI products for ambitious teams, and we run a
              growing family of our own.
            </p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="#contact">Start a project</ButtonLink>
              <ButtonLink href="#work" variant="outline">See our work</ButtonLink>
            </div>
          </div>
        </div>

        <dl className="rise grid grid-cols-2 gap-3 lg:grid-cols-4" style={delay(130)}>
          {STATS.map((stat) => (
            <div key={stat.label} className={cn("flex flex-col gap-1 rounded-md p-5 md:p-7", TONES[stat.tone])}>
              <dt className="text-base font-semibold md:text-lg">{stat.label}</dt>
              <dd className="order-first text-6xl leading-none font-extrabold tracking-[-0.05em] tabular-nums md:text-8xl">{stat.value}</dd>
              <dd className="text-sm">{stat.sub}</dd>
            </div>
          ))}
        </dl>

        <ul aria-label="Where the medals came from" className="flex flex-wrap gap-2 text-muted">
          {COMPETITIONS.map((c) => (
            <li key={c} className="rounded-full border border-line bg-surface px-4 py-1.5 text-sm">
              {c}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export function Ticker() {
  const words = CAPABILITIES.map((c) => c.title);
  return (
    <div className="marquee overflow-hidden bg-ink py-5 text-white" aria-hidden>
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0">
            {words.map((w) => (
              <li key={w} className="flex items-center gap-6 pr-6 text-2xl font-bold tracking-tight whitespace-nowrap">
                {w}
                <span className="size-3 rounded-full bg-lime" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
