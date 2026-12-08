import { Plus } from "lucide-react";
import { CONTACT_EMAIL, FAQ, NAV_ITEMS } from "@/lib/site-data";
import { ButtonLink, Container, Logo, SectionHeading } from "./ui";

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-18 border-t border-line py-20 md:py-28">
      <Container className="grid gap-10 lg:grid-cols-[2fr_3fr]">
        <SectionHeading title="Questions" />
        <div>
          {FAQ.map((item) => (
            <details key={item.q} className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-xl font-bold [&::-webkit-details-marker]:hidden">
                {item.q}
                <Plus aria-hidden className="size-5 shrink-0 transition-transform duration-200 ease-out-strong group-open:rotate-45" />
              </summary>
              <p className="max-w-xl pb-6 leading-relaxed text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="on-dark bg-cobalt py-24 text-white md:py-32">
      <Container className="flex flex-col items-start gap-8">
        <h2 className="max-w-4xl text-5xl leading-[0.98] font-extrabold tracking-[-0.04em] md:text-8xl">
          Tell us about the hard part.
        </h2>
        <p className="max-w-xl text-xl leading-relaxed">
          If it is worth solving well, it is the kind of problem we look for.
        </p>
        <ButtonLink href={`mailto:${CONTACT_EMAIL}`} variant="lime">
          {CONTACT_EMAIL}
        </ButtonLink>
      </Container>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="on-dark bg-ink py-12 text-white">
      <Container className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <Logo />
        <nav aria-label="Footer" className="flex flex-wrap gap-6 text-sm">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} className="hover:underline">{item.label}</a>
          ))}
        </nav>
        <p className="text-sm text-white/70">© {new Date().getFullYear()} AvaPro</p>
      </Container>
    </footer>
  );
}
