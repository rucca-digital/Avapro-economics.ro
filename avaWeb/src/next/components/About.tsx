import { useLang } from "../i18n";
import { trackLight } from "../lib/motion";
import { Counter } from "./Counter";
import { SectionHeader } from "./ui";

/* Signature animation: the counters. Everything else in this section is still. */
export function About() {
  const { t } = useLang();

  return (
    <section id="about" className="relative py-12 md:py-24" aria-labelledby="about-title">
      <div className="container-x">
        <SectionHeader id="about-title" kicker={t.about.kicker} a={t.about.titleA} b={t.about.titleB} sub={t.about.body} side />

        <ul className="mt-8 grid grid-cols-2 gap-2.5 md:mt-14 md:gap-3 lg:grid-cols-4">
          {t.about.stats.map((s) => (
            <li
              key={s.label}
              onPointerMove={trackLight}
              className="lit relative flex flex-col gap-3 rounded-3xl p-4 md:p-6 lg:aspect-[4/3] lg:p-7"
            >
              <span className="order-2 lg:order-none">
                <span className="block text-sm leading-snug text-bone/90 md:text-base">{s.label}</span>
                <span className="kicker mt-1 block text-[10px]">{s.sub}</span>
              </span>
              <Counter value={s.value} suffix={s.suffix} className="text-[clamp(2.5rem,11vw,5rem)] leading-none lg:mt-auto" />
            </li>
          ))}
        </ul>

        <div className="mt-8 md:mt-10">
          <h3 className="kicker mb-3">{t.about.arenasTitle}</h3>
          <ul className="flex flex-wrap gap-2">
            {t.about.arenas.map((a) => (
              <li key={a.code} className="rounded-full border border-edge px-3.5 py-2 text-sm text-bone/85">
                <span className="mr-2 font-mono text-xs text-signal">{a.code}</span>
                {a.name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
