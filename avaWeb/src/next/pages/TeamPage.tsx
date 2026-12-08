import { Counter } from "../components/Counter";
import { TeamGrid } from "../components/Team";
import { Arrow, Button, SectionHeader } from "../components/ui";
import { useLang } from "../i18n";
import { trackLight } from "../lib/motion";
import { TEAM_STATS } from "../site";

/* /team/ — signature animations: the stat counters and the card flips. */
export function TeamPage() {
  const { t } = useLang();
  const p = t.teamPage;
  const stats = [
    { value: TEAM_STATS.awards, suffix: "", label: p.stats.awards },
    { value: TEAM_STATS.contests, suffix: "+", label: p.stats.contests },
    ...(TEAM_STATS.years != null ? [{ value: TEAM_STATS.years, suffix: "+", label: p.stats.years }] : []),
  ];

  return (
    <>
      <section className="pt-32 pb-16 md:pt-44 md:pb-24" aria-labelledby="team-page-title">
        <div className="container-x">
          <SectionHeader as="h1" id="team-page-title" kicker={p.kicker} a={p.titleA} b={p.titleB} sub={p.intro} size="lg" />
          <ul className="mt-14 grid gap-3 md:mt-20 md:grid-cols-3">
            {p.diff.map((d, i) => (
              <li key={d.title} onPointerMove={trackLight} className="lit relative rounded-3xl p-6 md:p-8">
                <span className="font-mono text-xs text-signal">{String(i + 1).padStart(2, "0")}</span>
                <h2 className="mt-6 text-2xl font-medium tracking-tight">{d.title}</h2>
                <p className="mt-3 leading-relaxed text-fog">{d.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-12 md:py-20" aria-labelledby="team-stats-title">
        <div className="container-x">
          <h2 id="team-stats-title" className="kicker mb-6">
            {p.statsTitle}
          </h2>
          <ul className={`grid gap-px overflow-hidden rounded-3xl border border-edge bg-edge sm:grid-cols-2 ${stats.length === 3 ? "lg:grid-cols-3" : ""}`}>
            {stats.map((s) => (
              <li key={s.label} className="flex items-end justify-between gap-4 bg-void p-6 md:flex-col md:items-start md:p-8">
                <span className="order-2 text-right text-bone/90 md:order-none md:text-left">{s.label}</span>
                <Counter value={s.value} suffix={s.suffix} className="text-[clamp(3.25rem,10vw,5.5rem)]" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-12 md:py-20" aria-labelledby="team-grid-title">
        <div className="container-x">
          <h2 id="team-grid-title" className="mb-4 text-[clamp(2rem,6vw,3.5rem)] font-medium tracking-tight">
            {p.gridTitle}
          </h2>
          <p className="kicker mb-8">
            <span className="hidden [@media(hover:hover)]:inline">{t.team.flipHint}</span>
            <span className="[@media(hover:hover)]:hidden">{t.team.tapHint}</span>
          </p>
          <TeamGrid />
        </div>
      </section>

      <section className="py-12 md:py-20" aria-labelledby="team-together-title">
        <div className="container-x">
          <h2 id="team-together-title" className="text-[clamp(2rem,6vw,3.5rem)] font-medium tracking-tight">
            {p.togetherTitle}
          </h2>
          <ol className="mt-10 grid border-t border-edge md:grid-cols-2 lg:grid-cols-4">
            {p.together.map((s, i) => (
              <li key={s.title} className="border-b border-edge py-6 md:pr-8 lg:border-b-0 lg:border-l lg:pt-8 lg:pl-6 lg:first:border-l-0 lg:first:pl-0">
                <span className="font-mono text-xs text-signal">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-xl font-medium tracking-tight">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-fog">{s.body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-14">
            <Button href="/contact/" className="h-14 w-full px-8 text-base sm:w-auto">
              {p.cta}
              <Arrow />
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
