import { useLang } from "../i18n";
import { Faq } from "./ContactExtras";
import { SectionHeader } from "./ui";

/*
  Plain questions with direct answers. Useful to visitors, and the format
  Google and AI assistants quote (it is also published as FAQPage data).
*/
export function HomeFaq() {
  const { t } = useLang();
  return (
    <section id="faq" className="relative py-12 md:py-24" aria-labelledby="faq-title">
      <div className="container-x grid gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <SectionHeader id="faq-title" kicker={t.faq.kicker} a={t.faq.title} />
        </div>
        <div className="lg:col-span-8">
          <Faq title={t.faq.title} items={t.faq.items} id="home-faq" heading={false} />
        </div>
      </div>
    </section>
  );
}
