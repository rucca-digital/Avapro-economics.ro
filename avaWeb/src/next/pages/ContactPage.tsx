import { Clock } from "lucide-react";

import { Channels, Faq, Location } from "../components/ContactExtras";
import { ContactForm } from "../components/ContactForm";
import { SectionHeader } from "../components/ui";
import { useLang } from "../i18n";

/* /contact/ — form first (left / top), direct channels and location beside it, FAQ below. */
export function ContactPage() {
  const { t } = useLang();
  const p = t.contactPage;
  return (
    <>
      <section className="pt-32 pb-16 md:pt-44 md:pb-24" aria-labelledby="contact-page-title">
        <div className="container-x">
          <SectionHeader as="h1" id="contact-page-title" kicker={p.kicker} a={p.titleA} b={p.titleB} sub={p.sub} size="lg" side />
          <p className="mt-8 inline-flex min-h-11 items-center gap-2.5 rounded-full border border-signal/40 bg-signal/10 px-4 text-sm text-signal">
            <Clock size={16} aria-hidden />
            {p.response}
          </p>

          <div className="mt-12 grid gap-12 md:mt-16 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
            <aside className="space-y-10 lg:col-span-5" aria-labelledby="channels-title">
              <div>
                <h2 id="channels-title" className="kicker mb-5">
                  {p.channelsTitle}
                </h2>
                <Channels />
              </div>
              <Location />
            </aside>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-24" aria-label={p.faqTitle}>
        <div className="container-x max-w-4xl">
          <Faq title={t.contactPage.faqTitle} items={t.contactPage.faq} />
        </div>
      </section>
    </>
  );
}
