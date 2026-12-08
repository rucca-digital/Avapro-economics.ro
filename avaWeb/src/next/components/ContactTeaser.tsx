import { Phone } from "lucide-react";

import { useLang } from "../i18n";
import { CONTACT, telHref } from "../site";
import { Arrow, Button, Magnetic, SectionHeader } from "./ui";

/* Home page close. Two ways in: the guided form at /contact/, or a phone call. */
export function ContactTeaser() {
  const { t } = useLang();
  const c = t.contactTeaser;
  return (
    <section id="contact" className="relative py-12 md:py-24" aria-labelledby="contact-title">
      <div className="container-x">
        <div className="lit relative overflow-hidden rounded-[28px] p-6 py-10 md:p-14">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-1/2 right-[-20%] size-[80%] rounded-full bg-[radial-gradient(closest-side,rgb(198_244_50/0.10),transparent)]"
          />
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-signal/30 bg-signal/10 px-3 py-1.5 font-mono text-[11px] tracking-wider text-signal uppercase">
            <span className="size-1.5 rounded-full bg-signal" />
            {c.reply}
          </p>
          <SectionHeader id="contact-title" kicker={c.kicker} a={c.titleA} b={c.titleB} sub={c.sub} size="lg" />
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center md:mt-10">
            <Magnetic className="block sm:inline-block">
              <Button href="/contact/" className="h-14 w-full px-8 text-base sm:w-auto">
                {c.cta}
                <Arrow />
              </Button>
            </Magnetic>
            {CONTACT.phone && (
              <Button href={telHref(CONTACT.phone)} variant="ghost" className="h-14 w-full px-7 text-base sm:w-auto">
                <Phone size={18} aria-hidden />
                {c.call} · {CONTACT.phone}
              </Button>
            )}
            <a
              href={`mailto:${CONTACT.email}`}
              className="inline-flex min-h-11 items-center justify-center text-fog underline decoration-edge underline-offset-4 transition-colors hover:text-bone hover:decoration-signal sm:justify-start sm:px-4"
            >
              {CONTACT.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
