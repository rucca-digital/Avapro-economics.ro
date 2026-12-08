import { CAPABILITIES, STACK, TONES } from "@/lib/site-data";
import { cn } from "@/lib/utils";
import { Chip, Container, Reveal, SectionHeading } from "./ui";

export function Capabilities() {
  return (
    <section id="capabilities" className="scroll-mt-18 py-20 md:py-28">
      <Container className="flex flex-col gap-12">
        <SectionHeading
          title="What we can build for you"
          description="One team from the database to the pixel, with the algorithms background for the parts others route around."
        />
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {CAPABILITIES.map(({ icon: Icon, title, body, items, tone, wide }) => (
            <Reveal key={title} className={cn("flex", wide && "md:col-span-2")}>
              <article className={cn("flex w-full flex-col gap-10 rounded-lg p-7 md:p-9", TONES[tone])}>
                <Icon aria-hidden className="size-10" strokeWidth={1.75} />
                <div className="mt-auto flex flex-col gap-3">
                  <h3 className="text-2xl font-extrabold tracking-tight md:text-3xl">{title}</h3>
                  <p className="max-w-md leading-relaxed text-pretty">{body}</p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {items.map((i) => (
                      <Chip key={i}>{i}</Chip>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="flex flex-col gap-4 border-t border-line pt-8">
          <h3 className="text-lg font-bold">Tools we work in</h3>
          <ul className="flex flex-wrap gap-2">
            {STACK.map((s) => (
              <Chip key={s} className="bg-surface text-sm">{s}</Chip>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
