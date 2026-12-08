import { useRef } from "react";

import { useLang } from "../i18n";
import { EASE, gsap, prefersReducedMotion, scrollToTop } from "../lib/motion";
import { LEGAL_LINKS, REDRESS, SAL } from "../legal";
import { CONTACT, telHref } from "../site";
import { CompanyDetails } from "./Legal";
import { Arrow, LangToggle, Logo, Magnetic } from "./ui";

const WORD = "AvaPro";

export function Footer() {
  const { t } = useLang();
  const busy = useRef(new WeakSet<Element>());

  // Hover (or tap) a letter: anticipation -> stretch -> squash -> settle.
  const jump = (el: Element) => {
    if (prefersReducedMotion() || busy.current.has(el)) return;
    busy.current.add(el);
    gsap
      .timeline({ onComplete: () => busy.current.delete(el) })
      .to(el, { scaleY: 0.86, scaleX: 1.08, y: 6, duration: 0.12, ease: "power2.out" })
      .to(el, { scaleY: 1.1, scaleX: 0.94, y: "-0.22em", duration: 0.26, ease: "power3.out" })
      .to(el, { scaleY: 0.92, scaleX: 1.05, y: 0, duration: 0.2, ease: "power2.in" })
      .to(el, { scaleY: 1, scaleX: 1, duration: 0.6, ease: EASE.settle });
  };

  const links = [
    { href: "/#work", label: t.nav.work },
    { href: "/#services", label: t.nav.services },
    { href: "/#about", label: t.nav.about },
    { href: "/team/", label: t.nav.team },
    { href: "/contact/", label: t.nav.contact },
  ];

  return (
    <footer id="site-footer" className="relative overflow-hidden border-t border-edge pt-12 md:pt-16">
      <div className="container-x grid gap-10 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-4">
          <Logo className="text-xl" />
          <p className="mt-4 max-w-xs text-fog">{t.footer.line}</p>
          <div className="mt-6">
            <LangToggle />
          </div>
        </div>
        <nav aria-label={t.footer.nav} className="md:col-span-2">
          <p className="kicker mb-2">{t.footer.nav}</p>
          <ul>
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="inline-flex min-h-11 items-center text-bone/80 transition-colors hover:text-signal">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label={t.footer.legal} className="md:col-span-3">
          <p className="kicker mb-2">{t.footer.legal}</p>
          <ul>
            {LEGAL_LINKS.map((l) => (
              <li key={l.key}>
                <a href={l.href} className="inline-flex min-h-11 items-center text-bone/80 transition-colors hover:text-signal">
                  {t.footer[l.key]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="md:col-span-3">
          <p className="kicker mb-2">{t.footer.contact}</p>
          <a href={`mailto:${CONTACT.email}`} className="inline-flex min-h-11 items-center text-lg text-bone/90 transition-colors hover:text-signal">
            {CONTACT.email}
          </a>
          {CONTACT.phone && (
            <a href={telHref(CONTACT.phone)} className="flex min-h-11 items-center text-lg text-bone/90 transition-colors hover:text-signal">
              {CONTACT.phone}
            </a>
          )}
          <p className="text-sm text-fog">{t.contactPage.city}</p>
          <div className="mt-6">
            <Magnetic>
              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex h-12 items-center gap-3 rounded-full border border-edge pr-5 pl-2 text-sm transition-colors hover:border-signal"
              >
                <span className="grid size-8 place-items-center rounded-full bg-signal text-void">
                  <Arrow dir="up" className="size-3.5" />
                </span>
                {t.footer.top}
              </button>
            </Magnetic>
          </div>
        </div>
      </div>

      {/* The wordmark: hover any letter and it jumps. Purely decorative. */}
      <div className="container-x mt-12 select-none md:mt-16" aria-hidden>
        <p className="kicker mb-2 hidden text-right text-[10px] text-fog [@media(hover:hover)]:block">{t.footer.play}</p>
        <div className="flex justify-center overflow-hidden pt-[0.3em] text-[min(24vw,22rem)] leading-[0.78] font-semibold tracking-[-0.06em]">
          {WORD.split("").map((ch, i) => (
            <span
              key={i}
              onPointerEnter={(e) => jump(e.currentTarget)}
              onClick={(e) => jump(e.currentTarget)}
              className={`inline-block origin-bottom ${i >= 3 ? "text-signal" : "text-bone"}`}
            >
              {ch}
            </span>
          ))}
        </div>
      </div>

      <div className="border-t border-edge">
        <div className="container-x flex flex-col gap-5 py-6 text-xs text-fog lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1.5">
            <p>
              © {new Date().getFullYear()} AvaPro. {t.footer.rights}
            </p>
            <CompanyDetails compact />
          </div>
          {/* Consumer protection, as required for Romanian commercial websites (ANPC). */}
          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <a href={SAL} target="_blank" rel="noreferrer" aria-label={t.footer.sal} className="block rounded-md bg-white p-1 transition-opacity hover:opacity-90">
              <img src="/legal/anpc-sal.png" alt={t.footer.sal} width={201} height={50} loading="lazy" decoding="async" className="block h-[50px] w-auto" />
            </a>
            <a
              href={REDRESS}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center rounded-md border border-edge px-3 text-bone/80 transition-colors hover:border-signal hover:text-signal"
            >
              {t.footer.redress}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
