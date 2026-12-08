import { AnimatePresence, motion, useAnimate, useReducedMotion } from "framer-motion";
import {
  CalendarDays,
  CalendarRange,
  Coins,
  Compass,
  Cpu,
  Gem,
  Globe,
  Banknote,
  Infinity as InfinityIcon,
  Rocket,
  Smartphone,
  Sparkles,
  TrendingUp,
  LayoutTemplate,
  PiggyBank,
  ShieldCheck,
  Wallet,
  Workflow,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";

import { useLang } from "../i18n";
import { confetti } from "../lib/confetti";
import { Arrow } from "./ui";

/*
  Conversational, one-question-per-screen form.
  Submission is a console.log placeholder: replace `submitLead` with
  Formspree or your API when ready.
*/

async function submitLead(payload: Record<string, unknown>) {
  console.log("[AvaPro] New project enquiry", payload);
  await new Promise((r) => setTimeout(r, 900));
  // Example for Formspree:
  // await fetch("https://formspree.io/f/<your-id>", {
  //   method: "POST",
  //   headers: { "Content-Type": "application/json", Accept: "application/json" },
  //   body: JSON.stringify(payload),
  // });
}

type Answers = {
  type: string | null;
  platforms: string[];
  budget: string | null;
  timeline: string | null;
  description: string;
  name: string;
  email: string;
};

const EMPTY: Answers = { type: null, platforms: [], budget: null, timeline: null, description: "", name: "", email: "" };

const STEPS = ["type", "platforms", "budget", "timeline", "description", "name", "email", "review"] as const;
type StepId = (typeof STEPS)[number];
type ChoiceStep = "type" | "platforms" | "budget" | "timeline";

const ICONS: Record<string, LucideIcon> = {
  "type.website": LayoutTemplate,
  "type.new": Rocket,
  "type.improve": TrendingUp,
  "type.aiaudit": ShieldCheck,
  "type.ai": Sparkles,
  "type.unsure": Compass,
  "platforms.web": Globe,
  "platforms.mobile": Smartphone,
  "platforms.ai": Cpu,
  "platforms.automation": Workflow,
  "budget.lt2": PiggyBank,
  "budget.2-10": Wallet,
  "budget.10-25": Coins,
  "budget.25-50": Banknote,
  "budget.50plus": Gem,
  "budget.unsure": Compass,
  "timeline.asap": Zap,
  "timeline.1-3": CalendarDays,
  "timeline.3-6": CalendarRange,
  "timeline.flex": InfinityIcon,
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function ContactForm() {
  const { t, lang } = useLang();
  const c = t.contact;
  const reduce = useReducedMotion();

  const [answers, setAnswers] = useState<Answers>(EMPTY);
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [tried, setTried] = useState(false);
  const [returnToReview, setReturnToReview] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const heading = useRef<HTMLHeadingElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);
  const advanceTimer = useRef<number | undefined>(undefined);

  const id: StepId = STEPS[step];

  // Move focus to the new question once it has entered, so keyboard and
  // screen reader users follow along. Skipped on first load.
  const focusStep = () => {
    if (firstRender.current) return;
    const input = card.current?.querySelector<HTMLElement>("input, textarea");
    (input ?? heading.current)?.focus({ preventScroll: true });
  };
  useEffect(() => {
    if (step !== 0 || status !== "idle") firstRender.current = false;
  }, [step, status]);

  useEffect(() => () => window.clearTimeout(advanceTimer.current), []);

  const error = useMemo(() => {
    switch (id) {
      case "type":
      case "budget":
      case "timeline":
        return answers[id] ? null : c.selectOne;
      case "platforms":
        return answers.platforms.length ? null : c.selectSome;
      case "description":
        return answers.description.trim().length >= 20 ? null : c.steps.description.error;
      case "name":
        return answers.name.trim().length >= 2 ? null : c.steps.name.error;
      case "email":
        return EMAIL_RE.test(answers.email.trim()) ? null : c.steps.email.error;
      default:
        return null;
    }
  }, [id, answers, c]);

  const go = (to: number) => {
    window.clearTimeout(advanceTimer.current);
    setDir(to > step ? 1 : -1);
    setTried(false);
    setStep(to);
  };

  const next = () => {
    if (error) {
      setTried(true);
      return;
    }
    if (returnToReview) {
      setReturnToReview(false);
      go(STEPS.indexOf("review"));
      return;
    }
    if (step < STEPS.length - 1) go(step + 1);
  };

  const back = () => step > 0 && go(step - 1);

  const choose = (s: ChoiceStep, value: string) => {
    if (s === "platforms") {
      setAnswers((a) => ({
        ...a,
        platforms: a.platforms.includes(value) ? a.platforms.filter((p) => p !== value) : [...a.platforms, value],
      }));
      return;
    }
    setAnswers((a) => ({ ...a, [s]: value }));
    setTried(false);
    // Single choice: let the check animation land, then move on.
    window.clearTimeout(advanceTimer.current);
    advanceTimer.current = window.setTimeout(() => {
      if (returnToReview) {
        setReturnToReview(false);
        go(STEPS.indexOf("review"));
      } else go(STEPS.indexOf(s) + 1);
    }, 360);
  };

  const submit = async () => {
    setStatus("sending");
    const labelOf = (s: ChoiceStep, v: string | null) => c.steps[s].options.find((o) => o.id === v)?.label ?? v;
    await submitLead({
      ...answers,
      typeLabel: labelOf("type", answers.type),
      budgetLabel: labelOf("budget", answers.budget),
      timelineLabel: labelOf("timeline", answers.timeline),
      lang,
      submittedAt: new Date().toISOString(),
    });
    setStatus("done");
    if (!reduce && card.current) {
      const r = card.current.getBoundingClientRect();
      confetti(r.left + r.width / 2, r.top + r.height * 0.4);
    }
  };

  const reset = () => {
    setAnswers(EMPTY);
    setStatus("idle");
    setDir(-1);
    setStep(0);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement> | globalThis.KeyboardEvent) => {
    if (status !== "idle") return;
    const target = e.target as HTMLElement;
    const inText = target.matches("input, textarea");
    const isChoice = id === "type" || id === "platforms" || id === "budget" || id === "timeline";

    if (isChoice && !inText && /^[1-9]$/.test(e.key)) {
      const opt = c.steps[id].options[Number(e.key) - 1];
      if (opt) {
        e.preventDefault();
        choose(id, opt.id);
        // Echo the bounce on the chip that the key picked.
        card.current?.querySelector<HTMLButtonElement>(`[data-opt="${opt.id}"]`)?.dispatchEvent(new CustomEvent("bounce"));
      }
      return;
    }
    if (e.key === "Enter") {
      if (target.matches("textarea") && !(e.ctrlKey || e.metaKey)) return;
      if (target.matches("button, a")) return; // let buttons do their own thing
      e.preventDefault();
      if (id === "review") void submit();
      else next();
    }
    if (e.key === "ArrowLeft" && e.altKey) {
      e.preventDefault();
      back();
    }
  };

  // If focus was lost (e.g. to <body>) while the form is on screen, keys still reach it.
  const keyRef = useRef(onKeyDown);
  useLayoutEffect(() => {
    keyRef.current = onKeyDown;
  });
  useEffect(() => {
    const el = card.current;
    if (!el) return;
    let visible = false;
    const io = new IntersectionObserver(([en]) => (visible = en.intersectionRatio > 0.5), { threshold: [0, 0.5, 1] });
    io.observe(el);
    const onWin = (e: globalThis.KeyboardEvent) => {
      if (visible && (document.activeElement === document.body || document.activeElement === null)) keyRef.current(e);
    };
    window.addEventListener("keydown", onWin);
    return () => {
      io.disconnect();
      window.removeEventListener("keydown", onWin);
    };
  }, []);

  const progress = status === "done" ? 1 : (step + 1) / STEPS.length;
  const question = id === "review" ? c.steps.review.q : c.steps[id].q;

  const variants = {
    enter: (d: number) => (reduce ? { opacity: 0 } : { opacity: 0, x: 56 * d, filter: "blur(6px)" }),
    center: { opacity: 1, x: 0, filter: "blur(0px)" },
    exit: (d: number) =>
      reduce
        ? { opacity: 0, transition: { duration: 0.12 } }
        : { opacity: 0, x: -40 * d, filter: "blur(6px)", transition: { duration: 0.18, ease: EASE_OUT } },
  };

  return (
    <div
      ref={card}
      onKeyDown={onKeyDown}
      className="relative flex min-h-[600px] flex-col overflow-hidden rounded-[28px] border border-edge bg-panel"
    >
      {/* Progress */}
      <div className="h-1 bg-white/[0.04]">
        <motion.div
          className="h-full origin-left bg-signal"
          initial={false}
          animate={{ scaleX: progress }}
          transition={{ type: "spring", stiffness: 120, damping: 20 }}
        />
      </div>
      <div className="flex items-center justify-between px-6 pt-5 md:px-10">
        <button
          type="button"
          onClick={back}
          disabled={step === 0 || status !== "idle"}
          className="-ml-2 inline-flex h-11 items-center gap-2 rounded-full pr-3 pl-2 text-sm text-fog transition-[color,opacity] hover:text-bone disabled:opacity-0"
        >
          <Arrow dir="left" />
          {c.back}
        </button>
        <span className="font-mono text-xs text-fog tabular-nums" aria-hidden>
          {status === "done" ? "✓" : `${String(step + 1).padStart(2, "0")} / ${String(STEPS.length).padStart(2, "0")}`}
        </span>
      </div>
      <p className="sr-only" aria-live="polite">
        {status === "done" ? c.success.title : `${c.progress} ${step + 1} / ${STEPS.length}: ${question}`}
      </p>

      <div className="relative flex flex-1 flex-col px-6 pt-8 pb-6 md:px-10 md:pt-10">
        <AnimatePresence mode="wait" custom={dir} initial={false}>
          {status === "done" ? (
            <Success key="done" email={answers.email} onAgain={reset} />
          ) : (
            <motion.div
              key={id}
              custom={dir}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.38, ease: EASE_OUT }}
              onAnimationStart={(def) => def === "center" && focusStep()}
              className="flex flex-1 flex-col"
            >
              <h3
                ref={heading}
                tabIndex={-1}
                className="text-3xl leading-tight font-medium tracking-tight outline-none md:text-[2.5rem]"
              >
                {question}
              </h3>
              {id === "platforms" && <p className="mt-2 text-sm text-fog">{c.pickAll}</p>}

              <div className="mt-8 flex-1">
                {(id === "type" || id === "platforms" || id === "budget" || id === "timeline") && (
                  <div
                    role="group"
                    aria-label={question}
                    className="grid gap-2.5 sm:grid-cols-2"
                  >
                    {c.steps[id].options.map((o, i) => {
                      const selected =
                        id === "platforms" ? answers.platforms.includes(o.id) : answers[id] === o.id;
                      return (
                        <Chip
                          key={o.id}
                          optId={o.id}
                          index={i}
                          label={o.label}
                          hint={o.hint}
                          Icon={ICONS[`${id}.${o.id}`] ?? Sparkles}
                          selected={selected}
                          multi={id === "platforms"}
                          onSelect={() => choose(id, o.id)}
                        />
                      );
                    })}
                  </div>
                )}

                {id === "description" && (
                  <TextField
                    multiline
                    value={answers.description}
                    onChange={(v) => setAnswers((a) => ({ ...a, description: v }))}
                    placeholder={c.steps.description.placeholder}
                    label={question}
                    error={tried ? error : null}
                    counter={`${answers.description.trim().length} / 20+`}
                  />
                )}
                {id === "name" && (
                  <TextField
                    value={answers.name}
                    onChange={(v) => setAnswers((a) => ({ ...a, name: v }))}
                    placeholder={c.steps.name.placeholder}
                    label={question}
                    autoComplete="name"
                    error={tried ? error : null}
                  />
                )}
                {id === "email" && (
                  <TextField
                    type="email"
                    value={answers.email}
                    onChange={(v) => setAnswers((a) => ({ ...a, email: v }))}
                    placeholder={c.steps.email.placeholder}
                    label={question}
                    autoComplete="email"
                    error={tried ? error : null}
                  />
                )}
                {id === "review" && (
                  <Review
                    answers={answers}
                    onEdit={(s) => {
                      setReturnToReview(true);
                      go(STEPS.indexOf(s));
                    }}
                  />
                )}
              </div>

              {tried && error && (id === "type" || id === "platforms" || id === "budget" || id === "timeline") && (
                <p role="alert" className="mt-4 text-sm text-[#ff9a7a]">
                  {error}
                </p>
              )}

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                <p className="hidden font-mono text-[11px] text-fog sm:block" aria-hidden>
                  {id === "description"
                    ? c.keysTextarea
                    : id === "type" || id === "platforms" || id === "budget" || id === "timeline"
                      ? `${c.keysChoice} · ${c.keysEnter}`
                      : id === "review"
                        ? ""
                        : c.keysEnter}
                </p>
                {id === "review" ? (
                  <motion.button
                    type="button"
                    onClick={() => void submit()}
                    disabled={status === "sending"}
                    whileTap={{ scale: 0.96 }}
                    className="ml-auto inline-flex h-12 items-center gap-2 rounded-full bg-signal px-7 font-medium text-void disabled:opacity-60"
                  >
                    {status === "sending" ? c.sending : c.submit}
                    {status === "sending" ? <Spinner /> : <Arrow />}
                  </motion.button>
                ) : (
                  // Single choices advance on their own; the button stays for clarity and for keyboards.
                  <motion.button
                    type="button"
                    onClick={next}
                    whileTap={{ scale: 0.96 }}
                    className={`ml-auto inline-flex h-12 items-center gap-2 rounded-full px-7 font-medium transition-colors duration-200 ${
                      error ? "bg-white/[0.06] text-fog" : "bg-bone text-void"
                    }`}
                    aria-disabled={!!error}
                  >
                    {c.next}
                    <Arrow />
                  </motion.button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------------ */

function Chip({
  optId,
  index,
  label,
  hint,
  Icon,
  selected,
  multi,
  onSelect,
}: {
  optId: string;
  index: number;
  label: string;
  hint: string;
  Icon: LucideIcon;
  selected: boolean;
  multi: boolean;
  onSelect: () => void;
}) {
  const [scope, animate] = useAnimate<HTMLButtonElement>();
  const reduce = useReducedMotion();

  const bounce = () => {
    if (reduce || !scope.current) return;
    // Press in, overshoot, settle: a small, satisfying "pop".
    void animate(scope.current, { scale: [0.96, 1.035, 1] }, { duration: 0.45, ease: EASE_OUT, times: [0, 0.4, 1] });
  };

  useEffect(() => {
    const el = scope.current;
    if (!el) return;
    el.addEventListener("bounce", bounce);
    return () => el.removeEventListener("bounce", bounce);
  });

  return (
    <button
      ref={scope}
      type="button"
      data-opt={optId}
      aria-pressed={selected}
      onClick={() => {
        bounce();
        onSelect();
      }}
      className={`group relative flex min-h-[76px] items-center gap-4 rounded-2xl border px-4 py-3.5 text-left transition-[border-color,background-color] duration-200 ${
        selected ? "border-signal bg-signal/[0.08]" : "border-edge bg-white/[0.02] hover:border-fog/50 hover:bg-white/[0.04]"
      }`}
    >
      <span
        className={`grid size-10 shrink-0 place-items-center rounded-xl transition-colors duration-200 ${
          selected ? "bg-signal text-void" : "bg-white/[0.05] text-bone/80 group-hover:text-bone"
        }`}
      >
        <Icon size={19} strokeWidth={1.7} aria-hidden />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-medium">{label}</span>
        {hint && <span className="mt-0.5 block text-sm text-fog">{hint}</span>}
      </span>
      <span className="relative grid size-6 shrink-0 place-items-center">
        <span
          className={`absolute inset-0 grid place-items-center rounded-md border font-mono text-[11px] text-fog transition-opacity duration-150 ${
            selected ? "opacity-0" : "border-edge opacity-100"
          }`}
          aria-hidden
        >
          {index + 1}
        </span>
        <motion.span
          className={`absolute inset-0 grid place-items-center bg-signal text-void ${multi ? "rounded-md" : "rounded-full"}`}
          initial={false}
          animate={{ scale: selected ? 1 : 0, opacity: selected ? 1 : 0 }}
          transition={{ type: "spring", stiffness: 520, damping: 22 }}
          aria-hidden
        >
          <svg viewBox="0 0 16 16" width="13" height="13">
            <motion.path
              d="m3 8.5 3.2 3L13 4.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={false}
              animate={{ pathLength: selected ? 1 : 0 }}
              transition={{ duration: 0.28, delay: selected ? 0.08 : 0, ease: EASE_OUT }}
            />
          </svg>
        </motion.span>
      </span>
    </button>
  );
}

function TextField({
  value,
  onChange,
  placeholder,
  label,
  error,
  multiline = false,
  type = "text",
  autoComplete,
  counter,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  label: string;
  error: string | null;
  multiline?: boolean;
  type?: string;
  autoComplete?: string;
  counter?: string;
}) {
  const errId = useId();
  const common = {
    value,
    placeholder,
    "aria-label": label,
    "aria-invalid": !!error,
    "aria-describedby": error ? errId : undefined,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange(e.target.value),
    className:
      "w-full resize-none border-0 border-b-2 bg-transparent pb-3 text-2xl tracking-tight text-bone placeholder:text-fog/50 focus:outline-none md:text-3xl transition-colors duration-200 " +
      (error ? "border-[#ff9a7a]" : "border-edge focus:border-signal"),
  };
  return (
    <div>
      {multiline ? <textarea rows={4} {...common} /> : <input type={type} autoComplete={autoComplete} {...common} />}
      <div className="mt-3 flex min-h-5 items-start justify-between gap-4 text-sm">
        <AnimatePresence>
          {error && (
            <motion.p
              id={errId}
              role="alert"
              initial={{ opacity: 0, y: -4, x: 0 }}
              animate={{ opacity: 1, y: 0, x: [0, -6, 5, -3, 0] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="text-[#ff9a7a]"
            >
              {error}
            </motion.p>
          )}
        </AnimatePresence>
        {counter && <span className="ml-auto font-mono text-xs text-fog tabular-nums">{counter}</span>}
      </div>
    </div>
  );
}

function Review({ answers, onEdit }: { answers: Answers; onEdit: (s: StepId) => void }) {
  const { t } = useLang();
  const c = t.contact;
  const label = (s: ChoiceStep, v: string | null) => c.steps[s].options.find((o) => o.id === v)?.label ?? "—";
  const rows: { s: StepId; k: string; v: string }[] = [
    { s: "type", k: c.labels.type, v: label("type", answers.type) },
    { s: "platforms", k: c.labels.platforms, v: answers.platforms.map((p) => label("platforms", p)).join(", ") },
    { s: "budget", k: c.labels.budget, v: label("budget", answers.budget) },
    { s: "timeline", k: c.labels.timeline, v: label("timeline", answers.timeline) },
    { s: "description", k: c.labels.description, v: answers.description },
    { s: "name", k: c.labels.name, v: answers.name },
    { s: "email", k: c.labels.email, v: answers.email },
  ];
  return (
    <dl className="divide-y divide-edge border-y border-edge">
      {rows.map((r, i) => (
        <motion.div
          key={r.s}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 * i, duration: 0.4, ease: EASE_OUT }}
          className="grid grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-1 py-3 sm:grid-cols-[7rem_1fr_auto]"
        >
          <dt className="col-start-1 font-mono text-[11px] tracking-wider text-fog uppercase">{r.k}</dt>
          <dd className="col-start-1 row-start-2 line-clamp-2 min-w-0 break-words text-bone/90 sm:col-start-2 sm:row-start-1">{r.v}</dd>
          <button
            type="button"
            onClick={() => onEdit(r.s)}
            className="col-start-2 row-span-2 row-start-1 min-h-11 self-center px-2 text-sm text-fog underline decoration-edge underline-offset-4 transition-colors hover:text-signal hover:decoration-signal sm:col-start-3 sm:row-span-1"
          >
            {c.edit}
            <span className="sr-only"> {r.k}</span>
          </button>
        </motion.div>
      ))}
    </dl>
  );
}

function Success({ email, onAgain }: { email: string; onAgain: () => void }) {
  const { t } = useLang();
  const s = t.contact.success;
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: EASE_OUT }}
      className="flex flex-1 flex-col items-center justify-center py-10 text-center"
    >
      <motion.span
        className="grid size-24 place-items-center rounded-full bg-signal text-void"
        initial={{ scale: 0 }}
        animate={{ scale: [0, 1.15, 0.95, 1] }}
        transition={{ duration: 0.8, times: [0, 0.5, 0.75, 1], ease: EASE_OUT }}
      >
        <svg viewBox="0 0 16 16" width="44" height="44" aria-hidden>
          <motion.path
            d="m3 8.5 3.2 3L13 4.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.35, duration: 0.45, ease: EASE_OUT }}
          />
        </svg>
      </motion.span>
      <h3 tabIndex={-1} className="mt-8 text-4xl font-medium tracking-tight md:text-5xl">
        {s.title}
      </h3>
      <p className="mt-4 text-lg text-fog">{s.body.replace("{email}", email)}</p>
      <button
        type="button"
        onClick={onAgain}
        className="mt-10 text-sm text-fog underline decoration-edge underline-offset-4 hover:text-bone hover:decoration-signal"
      >
        {s.again}
      </button>
    </motion.div>
  );
}

function Spinner() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" className="animate-spin" aria-hidden>
      <circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2" />
      <path d="M14 8a6 6 0 0 0-6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
