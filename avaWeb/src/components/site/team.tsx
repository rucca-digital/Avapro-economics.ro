import { TONES, VISIBLE_TEAM } from "@/lib/site-data";
import { cn } from "@/lib/utils";
import { Container, SectionHeading } from "./ui";

export function Team() {
  if (!VISIBLE_TEAM.length) return null;
  return (
    <section id="team" className="scroll-mt-18 py-20 md:py-28">
      <Container className="flex flex-col gap-12">
        <SectionHeading
          title="The people who build it"
          description="Olympiad medalists who work on your product themselves."
        />
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {VISIBLE_TEAM.map((m) => (
            <li key={m.name} className="flex flex-col overflow-hidden rounded-md border border-line bg-surface">
              <div className={cn("grid aspect-square place-items-center", TONES[m.tone])}>
                {m.photo ? (
                  <img src={m.photo} alt={m.name} loading="lazy" className="size-full object-cover" />
                ) : (
                  <span aria-hidden className="text-7xl font-extrabold tracking-tight">
                    {m.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
                  </span>
                )}
              </div>
              <div className="flex flex-col gap-1 p-5">
                <h3 className="text-lg font-bold">{m.name}</h3>
                <p className="font-mono text-xs text-cobalt">{m.role}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{m.focus}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
