import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { useLang } from "../i18n";
import { EASE, enableScrollTrigger, gsap, isFinePointer, lockScroll, prefersReducedMotion, useGsap, useMedia } from "../lib/motion";
import { CardFront, type Project } from "./ProjectVisuals";
import { Arrow, Button, Check, SectionHeader } from "./ui";

/*
  "Some of our projects."
  Signature animation:
  - Desktop (≥1024px, motion allowed): the section pins and the cards travel
    sideways as you scroll, each one turning in 3D as it passes the centre.
  - Phones, tablets, reduced motion: a swipeable 3D carousel with snap points.
  Every card opens the project dialog: problem, what we built, result, stack, link.
*/

const GALLERY_QUERY = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";

export function Work() {
  const { t } = useLang();
  const gallery = useMedia(GALLERY_QUERY);
  const [open, setOpen] = useState<number | null>(null);
  const projects = t.work.projects;

  return (
    <section id="work" className="relative pt-8 pb-12 md:pt-16 md:pb-24" aria-labelledby="work-title">
      <div className="container-x mb-8 md:mb-12">
        <SectionHeader id="work-title" kicker={t.work.kicker} a={t.work.titleA} b={t.work.titleB} sub={t.work.sub} side />
      </div>

      {gallery ? <Gallery projects={projects} onOpen={setOpen} /> : <Carousel projects={projects} onOpen={setOpen} />}

      {open != null && <ProjectDialog projects={projects} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </section>
  );
}

/* ------------------------------------------------------------------------ */
/* The card. The whole surface is clickable: the button in the title is      */
/* stretched over it, so headings stay headings for screen readers.          */
/* ------------------------------------------------------------------------ */

function ProjectCard({ project, index, onOpen }: { project: Project; index: number; onOpen: (i: number) => void }) {
  const tilt = useRef<HTMLElement>(null);

  // Desktop: the card leans toward the cursor, then settles back.
  const onMove = (e: React.PointerEvent) => {
    if (!tilt.current || e.pointerType !== "mouse" || !isFinePointer() || prefersReducedMotion()) return;
    const r = tilt.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(tilt.current, { rotateY: px * 7, rotateX: -py * 5, duration: 0.5, ease: EASE.ui, overwrite: "auto" });
  };
  const onLeave = (e: React.PointerEvent) => e.pointerType === "mouse" && tilt.current && gsap.to(tilt.current, { rotateX: 0, rotateY: 0, duration: 0.5, ease: EASE.ui, overwrite: "auto" });

  return (
    <article
      ref={tilt}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      aria-labelledby={`${project.id}-name`}
      className="group relative flex h-full flex-col overflow-hidden rounded-[22px] border border-white/10 bg-panel shadow-[0_30px_80px_-30px_rgb(0_0_0/0.9)] transition-[border-color] duration-300 hover:border-signal/40 has-[:focus-visible]:border-signal"
    >
      <div className="overflow-hidden">
        <div className="transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.03]">
          <CardFront id={project.id} />
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5 md:p-6">
        <p className="kicker flex gap-3 text-[10px]">
          <span className="text-signal">{String(index + 1).padStart(2, "0")}</span>
          <span className="truncate">{project.kind}</span>
        </p>
        <h3 id={`${project.id}-name`} className="mt-3 text-[clamp(1.5rem,2.4vw,2rem)] leading-tight font-medium tracking-tight">
          <button
            type="button"
            onClick={() => onOpen(index)}
            className="text-left after:absolute after:inset-0 after:z-10 after:content-[''] focus-visible:outline-none"
          >
            {project.name}
          </button>
        </h3>
        <p className="mt-2 line-clamp-3 leading-relaxed text-fog">{project.problem}</p>
        <div className="mt-auto flex items-end justify-between gap-4 pt-6">
          <ul className="flex flex-wrap gap-1.5">
            {project.tags.slice(0, 3).map((tag) => (
              <li key={tag} className="rounded-full border border-edge px-2.5 py-1 font-mono text-[10px] text-fog">
                {tag}
              </li>
            ))}
          </ul>
          <span
            aria-hidden
            className="grid size-11 shrink-0 place-items-center rounded-full border border-edge text-signal transition-colors duration-200 group-hover:border-signal group-hover:bg-signal group-hover:text-void"
          >
            <Arrow className="transition-transform duration-200 group-hover:-rotate-45" />
          </span>
        </div>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------------ */
/* Desktop: pinned horizontal gallery                                         */
/* ------------------------------------------------------------------------ */

const EDGE = "max(3rem, calc((100vw - 1280px) / 2 + 3rem))";

function Gallery({ projects, onOpen }: { projects: Project[]; onOpen: (i: number) => void }) {
  const { t, lang } = useLang();
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const count = useRef<HTMLSpanElement>(null);

  useGsap(
    root,
    () => {
      const el = track.current;
      if (!el) return;
      enableScrollTrigger();
      const slides = gsap.utils.toArray<HTMLElement>("[data-slide]", el);
      const distance = () => Math.max(0, el.scrollWidth - window.innerWidth);

      // Each card turns away from the centre line, so the one in front faces you.
      // Positions are cached so scrolling never forces a layout.
      let centres: number[] = [];
      const measure = () => (centres = slides.map((s) => s.offsetLeft + s.offsetWidth / 2));
      const turn = () => {
        const x = Number(gsap.getProperty(el, "x"));
        const width = window.innerWidth;
        slides.forEach((s, i) => {
          const d = (centres[i] + x - width / 2) / width;
          const c = Math.max(-1, Math.min(1, d * 1.6));
          gsap.set(s.firstElementChild, { rotateY: c * -18, z: -Math.abs(c) * 120, opacity: 1 - Math.abs(c) * 0.12 });
        });
      };

      gsap.to(el, {
        x: () => -distance(),
        ease: "none",
        onUpdate: turn,
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onRefresh: () => {
            measure();
            turn();
          },
          onUpdate: (self) => {
            if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`;
            if (count.current) count.current.textContent = String(Math.round(self.progress * (slides.length - 1)) + 1).padStart(2, "0");
          },
        },
      });
      measure();
      turn();

      // Fetch and decode the card images before the section is reached, not mid-scroll.
      const warm = new IntersectionObserver(
        ([en]) => {
          if (!en.isIntersecting) return;
          warm.disconnect();
          el.querySelectorAll("img").forEach((img) => {
            img.loading = "eager";
            void img.decode().catch(() => {});
          });
        },
        { rootMargin: "1200px 0px" },
      );
      warm.observe(root.current!);
      return () => warm.disconnect();
    },
    [lang],
  );

  return (
    <div ref={root} className="relative flex h-svh flex-col justify-center overflow-hidden">
      <div ref={track} className="relative flex w-max items-stretch gap-6 will-change-transform xl:gap-8" style={{ paddingInline: EDGE }}>
        {projects.map((p, i) => (
          <div
            key={p.id}
            data-slide
            className="shrink-0"
            style={{ width: "clamp(340px, min(38vw, calc((100svh - 300px) * 1.45)), 540px)", perspective: 1400 }}
          >
            <div className="h-full will-change-transform [transform-style:preserve-3d]">
              <ProjectCard project={p} index={i} onOpen={onOpen} />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 flex items-center gap-5" style={{ paddingInline: EDGE }} aria-hidden>
        <span className="font-mono text-xs text-fog tabular-nums">
          <span ref={count} className="text-bone">
            01
          </span>{" "}
          / {String(projects.length).padStart(2, "0")}
        </span>
        <span className="relative h-px flex-1 overflow-hidden bg-edge">
          <span ref={bar} className="absolute inset-0 origin-left scale-x-0 bg-signal" />
        </span>
        <span className="kicker text-[10px]">{t.work.scroll} →</span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------------ */
/* Phones & tablets: 3D carousel                                              */
/* ------------------------------------------------------------------------ */

function Carousel({ projects, onOpen }: { projects: Project[]; onOpen: (i: number) => void }) {
  const { t } = useLang();
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  // Only tracks which card is centred (for the dots). The 3D turn is pure CSS.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const mid = el.scrollLeft + el.clientWidth / 2;
      let best = 0;
      let bestD = Infinity;
      el.querySelectorAll<HTMLElement>("[data-slide]").forEach((slide, i) => {
        const d = Math.abs(slide.offsetLeft + slide.offsetWidth / 2 - mid);
        if (d < bestD) {
          bestD = d;
          best = i;
        }
      });
      setActive(best);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("scroll", onScroll);
    };
  }, []);

  const goToSlide = (i: number) => {
    const el = track.current;
    const slide = el?.querySelectorAll<HTMLElement>("[data-slide]")[i];
    if (!el || !slide) return;
    el.scrollTo({
      left: slide.offsetLeft - (el.clientWidth - slide.offsetWidth) / 2,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  return (
    <div aria-roledescription="carousel" aria-label={`${t.work.titleA} ${t.work.titleB}`}>
      <div
        ref={track}
        data-lenis-prevent
        className="relative flex snap-x snap-mandatory items-stretch gap-4 overflow-x-auto overscroll-x-contain py-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{ paddingInline: "calc((100% - min(82vw, 420px)) / 2)" }}
      >
        {projects.map((p, i) => (
          <div
            key={p.id}
            data-slide
            className="w-[min(82vw,420px)] shrink-0 snap-center"
            aria-roledescription="slide"
            aria-label={`${i + 1} / ${projects.length}: ${p.name}`}
          >
            <div className="carousel-card h-full">
              <ProjectCard project={p} index={i} onOpen={onOpen} />
            </div>
          </div>
        ))}
      </div>

      <div className="container-x mt-4 flex items-center justify-between">
        <div className="flex">
          {projects.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => goToSlide(i)}
              aria-label={p.name}
              aria-current={active === i}
              className="grid size-11 place-items-center"
            >
              <span
                className={`h-1.5 rounded-full transition-[width,background-color] duration-300 ${
                  active === i ? "w-6 bg-signal" : "w-1.5 bg-fog/50"
                }`}
              />
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => goToSlide(Math.max(0, active - 1))}
            disabled={active === 0}
            aria-label={t.work.prev}
            className="grid size-11 place-items-center rounded-full border border-edge transition-opacity disabled:opacity-30"
          >
            <Arrow dir="left" />
          </button>
          <button
            type="button"
            onClick={() => goToSlide(Math.min(projects.length - 1, active + 1))}
            disabled={active === projects.length - 1}
            aria-label={t.work.next}
            className="grid size-11 place-items-center rounded-full border border-edge transition-opacity disabled:opacity-30"
          >
            <Arrow />
          </button>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------------ */
/* Project dialog. A bottom sheet on phones, a centred panel on desktop.     */
/* The page behind is inert and scroll-locked; Esc, the backdrop or ✕ close  */
/* it, and focus goes back to the card that opened it.                       */
/* ------------------------------------------------------------------------ */

function ProjectDialog({
  projects,
  index,
  onIndex,
  onClose,
}: {
  projects: Project[];
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
}) {
  const { t } = useLang();
  const backdrop = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const closing = useRef(false);
  const p = projects[index];

  const close = () => {
    if (closing.current) return;
    closing.current = true;
    if (prefersReducedMotion()) return onClose();
    backdrop.current?.classList.add("is-closing");
    panel.current?.classList.add("is-closing");
    window.setTimeout(onClose, 220);
  };

  // Open: lock the page, move focus in, animate up. Undo everything on close.
  useLayoutEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const root = document.getElementById("root");
    panel.current?.focus({ preventScroll: true });
    // Locking restyles the whole page: do it once the sheet has arrived.
    const settle = window.setTimeout(() => {
      lockScroll(true);
      root?.setAttribute("inert", "");
    }, 340);
    return () => {
      window.clearTimeout(settle);
      root?.removeAttribute("inert");
      lockScroll(false);
      opener?.focus({ preventScroll: true });
    };
  }, []);

  // Switching project inside the dialog: back to the top, a short fade.
  useEffect(() => {
    panel.current?.scrollTo({ top: 0 });
    // Restart the short fade on the new content.
    body.current?.classList.remove("dialog-body");
    void body.current?.offsetWidth;
    body.current?.classList.add("dialog-body");
  }, [index]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight" && index < projects.length - 1) onIndex(index + 1);
      else if (e.key === "ArrowLeft" && index > 0) onIndex(index - 1);
      else if (e.key === "Tab" && panel.current) {
        // Keep Tab inside the panel.
        const f = panel.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const navBtn = "grid size-11 place-items-center rounded-full border border-edge transition-[opacity,border-color] hover:border-fog/60 disabled:opacity-30";

  return createPortal(
    <div className="fixed inset-0 z-[85] flex items-end justify-center lg:items-center lg:p-8">
      <div ref={backdrop} className="dialog-backdrop absolute inset-0 touch-none bg-void/90 lg:bg-void/80 lg:backdrop-blur-sm" onClick={close} aria-hidden />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-dialog-title"
        tabIndex={-1}
        data-lenis-prevent
        className="dialog-panel relative outline-none max-h-[92svh] w-full overflow-y-auto overscroll-contain rounded-t-[28px] border border-edge bg-panel shadow-[0_40px_120px_-20px_rgb(0_0_0/0.9)] lg:max-h-[88svh] lg:max-w-3xl lg:rounded-[28px]"
      >
        <div className="sticky top-0 z-10 flex items-center gap-2 border-b border-edge bg-panel px-5 pt-4 pb-3 md:px-8">
          <span aria-hidden className="absolute top-1.5 left-1/2 h-1 w-10 -translate-x-1/2 rounded-full bg-edge lg:hidden" />
          <p className="kicker text-[10px]">
            <span className="text-signal">{String(index + 1).padStart(2, "0")}</span> / {String(projects.length).padStart(2, "0")}
          </p>
          <div className="ml-auto flex gap-2">
            <button type="button" onClick={() => onIndex(index - 1)} disabled={index === 0} aria-label={t.work.prev} className={navBtn}>
              <Arrow dir="left" />
            </button>
            <button
              type="button"
              onClick={() => onIndex(index + 1)}
              disabled={index === projects.length - 1}
              aria-label={t.work.next}
              className={navBtn}
            >
              <Arrow />
            </button>
            <button type="button" onClick={close} aria-label={t.work.close} className={`${navBtn} bg-white/[0.04]`}>
              <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden>
                <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>

        <div ref={body} className="px-5 pt-5 pb-8 md:px-8 md:pt-6 md:pb-10">
          <div className="overflow-hidden rounded-2xl border border-white/10">
            <CardFront id={p.id} />
          </div>

          <p className="kicker mt-8 text-[10px]">{p.kind}</p>
          <h2 id="project-dialog-title" className="mt-3 text-[clamp(2rem,6vw,3.25rem)] leading-[1.02] font-medium">
            {p.name}
          </h2>

          <div className="mt-8 grid gap-8 md:grid-cols-2 md:gap-10">
            <div>
              <p className="kicker mb-3 text-signal">{t.work.steps.problem}</p>
              <p className="text-lg leading-relaxed text-bone/90">{p.problem}</p>
            </div>
            <div>
              <p className="kicker mb-3 text-signal">{t.work.steps.built}</p>
              <ul className="space-y-3">
                {p.built.map((b) => (
                  <li key={b} className="flex gap-3 leading-snug text-bone/90">
                    <Check className="mt-0.5 shrink-0 text-signal" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-signal/25 bg-signal/[0.06] p-5 md:p-6">
            <p className="kicker mb-2 text-signal">{t.work.steps.result}</p>
            <p className="text-xl leading-snug font-medium tracking-tight md:text-2xl">{p.result}</p>
          </div>

          <p className="kicker mt-8 mb-3">{t.work.stack}</p>
          <ul className="flex flex-wrap gap-2">
            {p.tags.map((tag) => (
              <li key={tag} className="rounded-full border border-edge px-3 py-1 font-mono text-[11px] text-fog">
                {tag}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            {p.link && (
              <Button href={p.link.href} external className="w-full sm:w-auto">
                {t.work.visit} {p.link.label}
                <Arrow dir="out" />
              </Button>
            )}
            <Button href="/contact/" variant={p.link ? "ghost" : "signal"} className="w-full sm:w-auto">
              {t.work.similar}
              <Arrow />
            </Button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
