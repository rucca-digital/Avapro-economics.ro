import { Award } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { SiCodeforces } from "react-icons/si";
import { useRef, useState } from "react";

import { useLang } from "../i18n";
import { EASE, gsap, isFinePointer, prefersReducedMotion, trackLight } from "../lib/motion";
import { TEAM, type Member } from "../site";
import { Arrow, SectionHeader } from "./ui";

type MemberText = { name: string; role: string; achievement: string; bio: string };

/* ------------------------------------------------------------------------ */
/* One card. Front: photo, name, role, standout achievement. Back: bio and   */
/* links. Hover flips it on desktop, tap flips it on touch, Enter/Space on   */
/* keyboard. The hidden face is `inert`, so focus never lands on it.         */
/* ------------------------------------------------------------------------ */

export function TeamCard({ member, text }: { member: Member; text: MemberText }) {
  const { t } = useLang();
  const tilt = useRef<HTMLDivElement>(null);
  const [flipped, setFlipped] = useState(false);
  const hover = isFinePointer();

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !tilt.current || prefersReducedMotion()) return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(tilt.current, { rotateY: px * 10, rotateX: -py * 10, duration: 0.5, ease: EASE.ui, overwrite: "auto" });
  };
  const onLeave = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse") setFlipped(false);
    if (tilt.current) gsap.to(tilt.current, { rotateX: 0, rotateY: 0, duration: 0.9, ease: EASE.settle });
  };

  const links = [
    member.linkedin && { href: member.linkedin, label: "LinkedIn", Icon: FaLinkedin },
    member.github && { href: member.github, label: "GitHub", Icon: FaGithub },
    member.codeforces && { href: member.codeforces, label: "Codeforces", Icon: SiCodeforces },
  ].filter(Boolean) as { href: string; label: string; Icon: typeof FaGithub }[];

  const face = "rounded-[22px] border border-white/10 [grid-area:1/1] [backface-visibility:hidden] overflow-hidden";

  return (
    <div
      style={{ perspective: 1100 }}
      onPointerMove={onMove}
      onPointerEnter={(e) => e.pointerType === "mouse" && hover && setFlipped(true)}
      onPointerLeave={onLeave}
    >
      <div ref={tilt} className="[transform-style:preserve-3d]">
        <div
          className={`grid transition-transform duration-700 ease-[var(--ease-out-expo)] [transform-style:preserve-3d] motion-reduce:duration-0 ${
            flipped ? "[transform:rotateY(180deg)]" : ""
          }`}
        >
          {/* Front */}
          <div className={`${face} relative bg-panel`} inert={flipped}>
            <div className="relative aspect-[4/5]">
              <Avatar member={member} name={text.name} />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-void via-void/80 to-transparent p-5 pt-20 md:p-6 md:pt-24">
                <p className="mb-3 inline-flex max-w-full items-center gap-2 rounded-full bg-signal/15 px-3 py-1.5 text-[13px] text-signal">
                  <Award size={14} aria-hidden className="shrink-0" />
                  <span className="truncate">{text.achievement}</span>
                </p>
                <h3 className="text-2xl font-medium tracking-tight">{text.name}</h3>
                <p className="mt-1 text-fog">{text.role}</p>
              </div>
              {member.placeholder && (
                <span className="absolute top-4 left-4 rounded-full border border-dashed border-fog/50 bg-void/60 px-2.5 py-1 font-mono text-[10px] tracking-wider text-fog uppercase">
                  {t.team.placeholder}
                </span>
              )}
            </div>
            {/* Whole-card button: tap or keyboard flips it. */}
            <button
              type="button"
              onClick={() => setFlipped(true)}
              className="absolute inset-0 rounded-[22px]"
              aria-label={`${t.team.bio}: ${text.name}`}
            />
          </div>

          {/* Back */}
          <div
            className={`${face} flex flex-col bg-[radial-gradient(90%_70%_at_100%_0%,rgb(75_92_255/0.22),transparent_60%),var(--color-panel)] p-6 [transform:rotateY(180deg)] md:p-7`}
            inert={!flipped}
          >
            <p className="kicker text-signal">{t.team.bio}</p>
            <h3 className="mt-3 text-2xl font-medium tracking-tight">{text.name}</h3>
            <p className="text-fog">{text.role}</p>
            <p className="mt-5 leading-relaxed text-bone/90">{text.bio}</p>
            <p className="mt-4 flex items-start gap-2 text-sm text-signal">
              <Award size={16} aria-hidden className="mt-0.5 shrink-0" />
              {text.achievement}
            </p>
            <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
              {links.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-edge px-4 text-sm transition-colors hover:border-signal hover:text-signal"
                >
                  <Icon size={16} aria-hidden />
                  {label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => setFlipped(false)}
                className="ml-auto grid size-11 place-items-center rounded-full border border-edge text-fog transition-colors hover:text-bone"
                aria-label={`${t.team.flipBack}: ${text.name}`}
              >
                <Arrow dir="left" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const initials = (name: string) =>
  name
    .split(/[\s-]+/)
    .filter(Boolean)
    .map((w) => w[0])
    .filter((_, i, a) => i === 0 || i === a.length - 1)
    .join("");

/* Portrait. Until a photo is set in site.ts (TEAM › photo), shows initials. */
function Avatar({ member, name, small = false }: { member: Member; name: string; small?: boolean }) {
  if (member.photo)
    return <img src={member.photo} alt={name} className="size-full object-cover" loading="lazy" decoding="async" width={600} height={750} />;
  return (
    <div
      role="img"
      aria-label={name}
      className="grid size-full place-items-center bg-[radial-gradient(90%_80%_at_70%_15%,#2a2f5c,#141722_60%,#0f1117)]"
    >
      <span className={`serif text-signal ${small ? "text-2xl" : "-mt-[18%] text-[clamp(4rem,14vw,7rem)]"}`}>{initials(name)}</span>
    </div>
  );
}

export function TeamGrid() {
  const { t } = useLang();
  return (
    <ul className="grid max-w-4xl gap-4 sm:grid-cols-2">
      {TEAM.map((m, i) => (
        <li key={m.id}>
          <TeamCard member={m} text={t.team.members[i]} />
        </li>
      ))}
    </ul>
  );
}

/* Home page: a compact strip. The flip cards and full bios live on /team/. */
export function TeamSection() {
  const { t } = useLang();
  return (
    <section id="team" className="relative py-12 md:py-24" aria-labelledby="team-title">
      <div className="container-x">
        <SectionHeader id="team-title" kicker={t.team.kicker} a={t.team.titleA} b={t.team.titleB} sub={t.team.sub} side />
        <ul className="mt-8 grid gap-3 md:mt-12 md:grid-cols-2">
          {TEAM.map((m, i) => {
            const text = t.team.members[i];
            return (
              <li key={m.id} className="min-w-0">
                <a
                  href="/team/"
                  onPointerMove={trackLight}
                  className="lit group relative flex h-full gap-4 rounded-3xl p-4 transition-transform duration-200 active:scale-[0.99] md:gap-5 md:p-5"
                >
                  <span className="size-20 shrink-0 overflow-hidden rounded-2xl md:size-24">
                    <Avatar member={m} name={text.name} small />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xl font-medium tracking-tight">{text.name}</span>
                    <span className="block text-sm text-fog">{text.role}</span>
                    <span className="mt-2.5 inline-flex max-w-full items-center gap-1.5 rounded-full bg-signal/15 px-2.5 py-1 text-xs text-signal">
                      <Award size={12} aria-hidden className="shrink-0" />
                      <span className="truncate">{text.achievement}</span>
                    </span>
                  </span>
                  <Arrow className="mt-1 shrink-0 text-fog transition-[color,transform] duration-200 group-hover:translate-x-0.5 group-hover:text-signal" />
                </a>
              </li>
            );
          })}
        </ul>
        <a href="/team/" className="kicker mt-5 inline-flex min-h-11 items-center gap-2 text-bone/80 transition-colors hover:text-signal">
          {t.team.seeAll}
          <Arrow className="size-3.5" />
        </a>
      </div>
    </section>
  );
}
