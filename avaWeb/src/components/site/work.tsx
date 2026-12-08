import { ArrowUpRight } from "lucide-react";
import { FEAST, PROJECTS, TONES } from "@/lib/site-data";
import { cn } from "@/lib/utils";
import { Chip, Container, Reveal, SectionHeading } from "./ui";

export function Work() {
  return (
    <section id="work" className="scroll-mt-18 border-t border-line bg-surface py-20 md:py-28">
      <Container className="flex flex-col gap-6">
        <SectionHeading
          title="What we have shipped"
          description="Our own platform and the products we have built for others."
          className="mb-6"
        />

        {/* Featured: the Feast ecosystem */}
        <Reveal>
          <article className="flex flex-col gap-10 rounded-lg bg-tangerine p-6 text-ink md:p-10">
            <div className="flex flex-col gap-4">
              <p className="font-mono text-sm">Our product · 4 connected parts</p>
              <h3 className="text-5xl font-extrabold tracking-[-0.04em] md:text-7xl">{FEAST.name}</h3>
              <p className="max-w-2xl text-xl leading-relaxed text-pretty">{FEAST.intro}</p>
              <ul className="flex flex-wrap gap-2">
                {FEAST.tags.map((t) => (
                  <Chip key={t}>{t}</Chip>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {FEAST.shots.map((shot) => (
                <a
                  key={shot.href}
                  href={shot.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group overflow-hidden rounded-md bg-ink text-white transition-transform duration-150 ease-out-strong active:scale-[0.98]"
                >
                  <span className="flex items-center justify-between px-4 py-3 font-mono text-xs">
                    {shot.label}
                    <ArrowUpRight aria-hidden className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                  <img src={shot.src} alt={shot.alt} width={1200} height={750} loading="lazy" className="h-auto w-full" />
                </a>
              ))}
            </div>

            <ul className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
              {FEAST.parts.map((part) => (
                <li key={part.name} className="flex flex-col gap-1 border-t-2 border-ink pt-4">
                  <h4 className="text-lg font-bold">{part.name}</h4>
                  <p className="text-sm leading-relaxed">{part.body}</p>
                </li>
              ))}
            </ul>
          </article>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {PROJECTS.map((p) => (
            <Reveal key={p.name} className="flex">
              <article className={cn("flex w-full flex-col gap-6 rounded-lg p-6 md:p-10", TONES[p.tone])}>
                <div className="flex flex-col gap-3">
                  <p className="font-mono text-sm">{p.kind}</p>
                  <h3 className="text-4xl font-extrabold tracking-[-0.035em]">{p.name}</h3>
                  <p className="text-lg leading-relaxed text-pretty">{p.summary}</p>
                </div>
                <ul className="flex flex-col">
                  {p.highlights.map((h) => (
                    <li key={h} className="border-t border-current/25 py-2.5 font-medium">{h}</li>
                  ))}
                </ul>
                <ul className="flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <Chip key={t}>{t}</Chip>
                  ))}
                </ul>
                {p.image && (
                  <img src={p.image.src} alt={p.image.alt} width={840} height={296} loading="lazy" className="mt-auto h-auto w-full rounded-sm" />
                )}
                {p.href && (
                  <a href={p.href} target="_blank" rel="noreferrer noopener" className="mt-auto inline-flex w-fit items-center gap-1.5 font-bold underline underline-offset-4">
                    View on Google Play
                    <ArrowUpRight aria-hidden className="size-4" />
                  </a>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
