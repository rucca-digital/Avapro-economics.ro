import { Mail, MapPin, Phone, Plus } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { useLang } from "../i18n";
import type { GlobeScene } from "../lib/globe-scene";
import { prefersReducedMotion, trackLight } from "../lib/motion";
import { CONTACT, SHOW_PLACEHOLDERS } from "../site";
import { Arrow } from "./ui";

/* ------------------------------------------------------------------------ */
/* Direct channels. Unset ones (empty in site.ts) show as dashed slots in    */
/* dev and are left out of the production build.                            */
/* ------------------------------------------------------------------------ */

export function Channels() {
  const { t } = useLang();
  const c = t.contactPage.channels;
  const items: { key: string; label: string; hint: string; value: string; href: string | null; icon: ReactNode; external?: boolean }[] = [
    { key: "email", ...c.email, value: CONTACT.email, href: CONTACT.email ? `mailto:${CONTACT.email}` : null, icon: <Mail size={20} /> },
    { key: "phone", ...c.phone, value: CONTACT.phone, href: CONTACT.phone ? `tel:${CONTACT.phone.replace(/\s/g, "")}` : null, icon: <Phone size={20} /> },
  ];

  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {items.map((it) => {
        if (!it.href && !SHOW_PLACEHOLDERS) return null;
        const body = (
          <>
            <span className="grid size-11 place-items-center rounded-xl bg-white/[0.05] text-bone transition-colors group-hover:bg-signal group-hover:text-void" aria-hidden>
              {it.icon}
            </span>
            <span className="mt-6 block font-medium">{it.label}</span>
            <span className="mt-1 block text-sm text-fog">{it.href ? it.value : t.contactPage.missing}</span>
            <span className="mt-1 block text-xs text-fog/70">{it.hint}</span>
          </>
        );
        return (
          <li key={it.key}>
            {it.href ? (
              <a
                href={it.href}
                onPointerMove={trackLight}
                {...(it.external ? { target: "_blank", rel: "noreferrer" } : {})}
                className="lit group relative flex h-full min-h-44 flex-col rounded-2xl p-5 transition-transform duration-200 active:scale-[0.98]"
              >
                {body}
                <Arrow dir={it.external ? "out" : "right"} className="absolute top-6 right-5 text-fog transition-colors group-hover:text-signal" />
              </a>
            ) : (
              <div className="flex h-full min-h-44 flex-col rounded-2xl border border-dashed border-edge p-5 opacity-60">{body}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/* ------------------------------------------------------------------------ */
/* Location card with the globe                                               */
/* ------------------------------------------------------------------------ */

export function Location() {
  const { t } = useLang();
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    let scene: GlobeScene | null = null;
    let cancelled = false;
    // Only load three.js when the card is close to the viewport.
    const loader = new IntersectionObserver(
      ([en]) => {
        if (!en.isIntersecting || scene) return;
        loader.disconnect();
        import("../lib/globe-scene").then(({ createGlobeScene }) => {
          if (cancelled) return;
          try {
            scene = createGlobeScene(el, {
              lat: CONTACT.coords.lat,
              lon: CONTACT.coords.lon,
              mobile: window.matchMedia("(max-width: 1023px), (pointer: coarse)").matches,
              reducedMotion: prefersReducedMotion(),
            });
            setReady(true);
          } catch {
            /* no WebGL: the static pin fallback stays */
          }
        });
      },
      { rootMargin: "300px" },
    );
    loader.observe(el);
    const pause = new IntersectionObserver(([en]) => scene?.setActive(en.isIntersecting));
    pause.observe(el);
    const ro = new ResizeObserver(() => scene?.resize());
    ro.observe(el);
    return () => {
      cancelled = true;
      loader.disconnect();
      pause.disconnect();
      ro.disconnect();
      scene?.dispose();
    };
  }, []);

  return (
    <div className="relative overflow-hidden rounded-3xl border border-edge bg-panel">
      <div className="relative mx-auto aspect-square w-full max-w-[420px]">
        {!ready && (
          <div aria-hidden className="absolute inset-[18%] grid place-items-center rounded-full border border-edge">
            <span className="size-3 rounded-full bg-signal" />
          </div>
        )}
        <canvas
          ref={canvas}
          role="img"
          aria-label={t.contactPage.city}
          className={`absolute inset-0 size-full transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}
        />
      </div>
      <div className="flex items-start gap-3 border-t border-edge p-5 md:p-6">
        <MapPin size={20} className="mt-0.5 shrink-0 text-signal" aria-hidden />
        <div>
          <p className="kicker text-[10px]">{t.contactPage.locationTitle}</p>
          <p className="mt-1 text-lg font-medium">{t.contactPage.city}</p>
          <p className="mt-1 text-sm text-fog">{t.contactPage.locationNote}</p>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------------ */
/* FAQ accordion. Height animates with the grid-rows 0fr -> 1fr technique,   */
/* so nothing is measured in JS and nothing below it jumps.                  */
/* ------------------------------------------------------------------------ */

export function Faq({ title, items, id = "faq", heading = true }: { title: string; items: { q: string; a: string }[]; id?: string; heading?: boolean }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div>
      {heading && <h2 className="text-[clamp(1.75rem,5vw,2.75rem)] font-medium tracking-tight">{title}</h2>}
      <ul className={`${heading ? "mt-8" : ""} border-t border-edge`}>
        {items.map((f, i) => {
          const isOpen = open === i;
          return (
            <li key={f.q} className="border-b border-edge">
              <h3>
                <button
                  type="button"
                  id={`${id}-q-${i}`}
                  aria-expanded={isOpen}
                  aria-controls={`${id}-a-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex min-h-16 w-full items-center justify-between gap-6 py-4 text-left text-[clamp(1.0625rem,2.6vw,1.375rem)] font-medium"
                >
                  {f.q}
                  <Plus
                    size={20}
                    aria-hidden
                    className={`shrink-0 text-signal transition-transform duration-300 ease-[var(--ease-out-strong)] ${isOpen ? "rotate-45" : ""}`}
                  />
                </button>
              </h3>
              <div
                id={`${id}-a-${i}`}
                role="region"
                aria-labelledby={`${id}-q-${i}`}
                className={`grid ease-[var(--ease-out-expo)] motion-reduce:transition-none lg:transition-[grid-template-rows] lg:duration-400 ${
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden" inert={!isOpen}>
                  <p className={`max-w-2xl pb-6 leading-relaxed text-fog ${isOpen ? "dialog-body" : ""}`}>{f.a}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
