import { Phone } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import { useLang } from "../i18n";
import { lockScroll, scrollToId } from "../lib/motion";
import { CONTACT, telHref } from "../site";
import { Arrow, LangToggle, Logo, Magnetic } from "./ui";

type NavKey = "work" | "services" | "about" | "team" | "contact";
const LINKS: { key: NavKey; section?: string; page?: string }[] = [
  { key: "work", section: "work" },
  { key: "services", section: "services" },
  { key: "about", section: "about" },
  { key: "team", page: "/team/" },
  { key: "contact", page: "/contact/" },
];

const isCurrent = (page?: string) => !!page && typeof window !== "undefined" && window.location.pathname.startsWith(page.replace(/\/$/, ""));
const never = () => () => {};
/** Same as isCurrent, but "no page" while hydrating so it matches the pre-rendered HTML. */
const usePath = () => useSyncExternalStore(never, () => window.location.pathname, () => "");

/** On the home page, section links scroll; elsewhere they go to "/#section". */
function useNavigate(close: () => void) {
  return (e: React.MouseEvent, section?: string) => {
    if (!section) return close();
    if (document.getElementById(section)) {
      e.preventDefault();
      close();
      // Let the overlay start closing before the page moves.
      window.setTimeout(() => scrollToId(section), 60);
    }
  };
}

export function Nav() {
  const { t } = useLang();
  const toggle = useRef<HTMLButtonElement>(null);
  const overlay = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const close = () => setOpen(false);
  const navigate = useNavigate(close);
  const path = usePath();
  const current = (page?: string) => (page && path.startsWith(page.replace(/\/$/, "")) ? ("page" as const) : undefined);

  // Hide on scroll down, return on scroll up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (Math.abs(y - last) < 8) return; // ignore finger jitter so the bar doesn't flap
      setHidden(y > last && y > 400 && !open);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  // Open menu: lock scroll, make the page inert, move focus in, close on Esc.
  useEffect(() => {
    if (!open) return;
    // Both of these restyle the whole page, so they wait until the menu has faded in.
    const settle = window.setTimeout(() => {
      lockScroll(true);
      for (const id of ["main", "site-footer"]) document.getElementById(id)?.setAttribute("inert", "");
    }, 320);
    const tm = window.setTimeout(() => overlay.current?.querySelector<HTMLElement>("a, button")?.focus({ preventScroll: true }), 340);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(tm);
      window.clearTimeout(settle);
      window.removeEventListener("keydown", onKey);
      lockScroll(false);
      for (const id of ["main", "site-footer"]) document.getElementById(id)?.removeAttribute("inert");
    };
  }, [open]);

  return (
    <>
      {/* Full-screen menu (below lg). Opacity and transform only, so the phone never repaints it per frame. */}
      <div
        ref={overlay}
        id="mobile-menu"
        inert={!open}
        className={`fixed inset-0 z-[45] h-dvh touch-none bg-void transition-[opacity,transform,visibility] duration-300 ease-[var(--ease-out-strong)] motion-reduce:transition-none lg:hidden ${
          open ? "visible opacity-100" : "invisible -translate-y-3 opacity-0"
        }`}
      >
        <nav aria-label="Mobile" className="container-x flex h-full flex-col pt-28 pb-[max(2rem,env(safe-area-inset-bottom))]">
          <ul className="flex flex-col">
            {LINKS.map((l, i) => (
              <li
                key={l.key}
                className="border-b border-edge transition-[transform,opacity] duration-400 ease-[var(--ease-out-strong)] motion-reduce:transition-none"
                style={{
                  transform: open ? "none" : "translateY(16px)",
                  opacity: open ? 1 : 0,
                  transitionDelay: open ? `${60 + i * 35}ms` : "0ms",
                }}
              >
                <a
                  href={l.page ?? `/#${l.section}`}
                  onClick={(e) => navigate(e, l.section)}
                  aria-current={current(l.page)}
                  className="flex min-h-16 items-center justify-between py-3 text-[clamp(2rem,9vw,3rem)] font-medium tracking-tight aria-[current=page]:text-signal"
                >
                  {t.nav[l.key]}
                  <Arrow className="size-5 text-fog" />
                </a>
              </li>
            ))}
          </ul>
          <div
            className="mt-auto flex flex-col gap-5 transition-opacity duration-700 motion-reduce:transition-none"
            style={{ opacity: open ? 1 : 0, transitionDelay: open ? "240ms" : "0ms" }}
          >
            <a href="/contact/" className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-signal font-medium text-void">
              {t.nav.cta}
              <Arrow />
            </a>
            <div className="flex items-center justify-between gap-4">
              <a href={`mailto:${CONTACT.email}`} className="inline-flex min-h-11 items-center text-fog">
                {CONTACT.email}
              </a>
              <LangToggle />
            </div>
          </div>
        </nav>
      </div>

    <header
      className={`fixed inset-x-0 top-0 z-50 transition-transform duration-300 ease-[var(--ease-out-strong)] motion-reduce:transition-none ${hidden ? "-translate-y-[130%]" : ""}`}
    >
      <div className="container-x relative pt-3 md:pt-4">
        <div
          className={`flex h-14 items-center justify-between rounded-full pr-1.5 pl-4 transition-[background-color,border-color] duration-500 md:pr-2 md:pl-5 ${
            scrolled && !open ? "border border-edge/80 bg-void/95 lg:bg-void/75 lg:backdrop-blur-xl" : "border border-transparent"
          }`}
        >
          <a href="/" aria-label="AvaPro, home" className="flex min-h-11 items-center">
            <Logo className="text-[17px]" />
          </a>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {LINKS.map((l) => (
                <li key={l.key}>
                  <a
                    href={l.page ?? `/#${l.section}`}
                    onClick={(e) => navigate(e, l.section)}
                    aria-current={current(l.page)}
                    className="inline-flex h-11 items-center rounded-full px-4 text-sm text-fog transition-colors duration-200 hover:text-bone aria-[current=page]:text-bone"
                  >
                    {t.nav[l.key]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <span className="hidden sm:block">
              <LangToggle />
            </span>
            <span className="hidden lg:inline-block">
              <Magnetic strength={0.25}>
                <a
                  href="/contact/"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-bone px-5 text-sm font-medium text-void transition-transform duration-200 active:scale-[0.97]"
                >
                  {t.nav.cta}
                  <Arrow className="size-3.5" />
                </a>
              </Magnetic>
            </span>
            <button
              ref={toggle}
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="grid size-11 place-items-center rounded-full border border-edge bg-void/60 lg:hidden"
            >
              <span className="sr-only">{open ? t.nav.close : t.nav.menu}</span>
              <span aria-hidden className="relative block h-3 w-4">
                <span
                  className={`absolute left-0 h-[1.5px] w-4 bg-bone transition-[transform,top] duration-300 ease-[var(--ease-out-strong)] ${
                    open ? "top-1.5 rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute left-0 h-[1.5px] w-4 bg-bone transition-[transform,top] duration-300 ease-[var(--ease-out-strong)] ${
                    open ? "top-1.5 -rotate-45" : "top-3"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </div>
    </header>
    </>
  );
}

/* ------------------------------------------------------------------------ */
/* Sticky "Start a project" bar on phones and tablets. Appears after the     */
/* hero, steps aside when the footer arrives, never shown on /contact/.      */
/* ------------------------------------------------------------------------ */

export function MobileCTA() {
  const { t } = useLang();
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (isCurrent("/contact/")) return;
    let footerVisible = false;
    const update = () => setShow(window.scrollY > window.innerHeight * 0.6 && !footerVisible);
    const footer = document.getElementById("site-footer");
    const io = new IntersectionObserver(([en]) => {
      footerVisible = en.isIntersecting;
      update();
    });
    if (footer) io.observe(footer);
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, []);

  return (
    <div
      inert={!show}
      className={`fixed inset-x-0 bottom-0 z-40 px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-[transform,opacity] duration-500 ease-[var(--ease-out-expo)] lg:hidden ${
        show ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
      }`}
    >
      <div className="mx-auto flex max-w-md gap-2">
        <a
          href="/contact/"
          className="flex h-14 flex-1 items-center justify-center gap-2 rounded-full bg-signal font-medium text-void shadow-[0_12px_40px_-8px_rgb(0_0_0/0.8)] active:scale-[0.98]"
        >
          {t.mobileCta}
          <Arrow />
        </a>
        {CONTACT.phone && (
          <a
            href={telHref(CONTACT.phone)}
            aria-label={`${t.contactTeaser.call} ${CONTACT.phone}`}
            className="grid size-14 shrink-0 place-items-center rounded-full border border-edge bg-void text-signal shadow-[0_12px_40px_-8px_rgb(0_0_0/0.8)] active:scale-[0.96]"
          >
            <Phone size={20} aria-hidden />
          </a>
        )}
      </div>
    </div>
  );
}
