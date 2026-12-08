import { Bot, Bug, Code2, Gauge, Globe, PenTool, ScanSearch, Search, ShieldCheck, Smartphone, Sparkles, TrendingUp, type LucideIcon } from "lucide-react";
import { useRef } from "react";

import { useLang } from "../i18n";
import { trackLight, useReveal } from "../lib/motion";
import { Arrow, SectionHeader } from "./ui";

const ICONS: Record<string, LucideIcon> = {
  site: Globe,
  design: PenTool,
  seo: Search,
  geo: Sparkles,
  apps: Smartphone,
  ai: Bot,
  custom: Code2,
  rescue: Gauge,
  audit: ScanSearch,
  security: ShieldCheck,
  scale: TrendingUp,
  bugs: Bug,
};

/*
  Everything we take on, from a one-page website to a platform.
  Signature: the two groups fade up in turn as they arrive (CSS, see useReveal).
*/
export function Services() {
  const { t } = useLang();
  const s = t.services;

  return (
    <section id="services" className="relative py-12 md:py-24" aria-labelledby="services-title">
      <div className="container-x">
        <SectionHeader id="services-title" kicker={s.kicker} a={s.titleA} b={s.titleB} sub={s.sub} side />
        <div className="mt-8 grid gap-3 md:mt-14 lg:grid-cols-2">
          {s.groups.map((g, gi) => (
            <Group key={g.title} title={g.title} note={g.note} items={g.items} delay={gi * 120} wide={gi === 2} />
          ))}
        </div>
        <a href="/contact/" className="kicker mt-5 inline-flex min-h-11 items-center gap-2 text-bone/80 transition-colors hover:text-signal">
          {s.cta}
          <Arrow className="size-3.5" />
        </a>
      </div>
    </section>
  );
}

function Group({ title, note, items, delay, wide = false }: { title: string; note: string; items: { id: string; title: string; body: string }[]; delay: number; wide?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useReveal(ref);
  return (
    <div
      ref={ref}
      onPointerMove={trackLight}
      className={`lit relative rounded-3xl p-5 md:p-7 ${wide ? "lg:col-span-2" : ""}`}
      style={{ "--reveal-delay": `${delay}ms` } as React.CSSProperties}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="text-xl font-medium tracking-tight md:text-2xl">{title}</h3>
        <p className="kicker text-right text-[10px] text-signal">{note}</p>
      </div>
      <ul className={`mt-4 divide-y divide-edge ${wide ? "md:grid md:grid-cols-2 md:gap-x-10 md:divide-y-0" : ""}`}>
        {items.map((it) => {
          const Icon = ICONS[it.id] ?? Globe;
          return (
            <li key={it.id} className={`flex gap-4 py-4 ${wide ? "md:border-t md:border-edge md:last:pb-4" : "last:pb-0"}`}>
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/[0.05] text-signal" aria-hidden>
                <Icon size={18} />
              </span>
              <span>
                <span className="block font-medium">{it.title}</span>
                <span className="mt-1 block text-sm leading-relaxed text-fog">{it.body}</span>
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
