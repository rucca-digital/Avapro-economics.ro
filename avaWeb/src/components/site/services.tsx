import { PROCESS, SERVICES, TONES } from "@/lib/site-data";
import { cn } from "@/lib/utils";
import { Container, Reveal, SectionHeading } from "./ui";

export function Services() {
  return (
    <section id="services" className="py-20 md:py-28">
      <Container className="flex flex-col gap-12">
        <SectionHeading
          title="Two tracks, one standard"
          description="Client work keeps us sharp on real constraints. Our own products keep us honest about quality."
        />
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {SERVICES.map((s) => (
            <article key={s.title} className={cn("flex flex-col gap-5 rounded-lg p-7 md:p-10", TONES[s.tone])}>
              <p className="font-mono text-sm">{s.kicker}</p>
              <h3 className="text-3xl font-extrabold tracking-tight md:text-4xl">{s.title}</h3>
              <p className="text-lg leading-relaxed text-pretty">{s.pitch}</p>
              <ul className="mt-auto">
                {s.points.map((p) => (
                  <li key={p} className="border-t border-white/25 py-3 font-medium">{p}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function Process() {
  return (
    <section id="process" className="border-t border-line bg-surface py-20 md:py-28">
      <Container className="flex flex-col gap-12">
        <SectionHeading title="How we work" description="We do not disappear at launch." />
        <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((step, i) => (
            <li key={step.title} className="flex">
              <Reveal delay={i * 0.05} className="flex w-full">
                <div className={cn("flex w-full flex-col gap-8 rounded-md p-6", TONES[step.tone])}>
                  <span className="text-5xl font-extrabold tracking-tight tabular-nums">{i + 1}</span>
                  <div className="flex flex-col gap-2">
                    <h3 className="text-xl font-bold">{step.title}</h3>
                    <p className="leading-relaxed text-pretty">{step.body}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
