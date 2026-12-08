import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function Container({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-6xl px-5 md:px-8", className)}>{children}</div>;
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 text-lg font-extrabold tracking-tight", className)}>
      <svg viewBox="0 0 32 32" className="size-8" aria-hidden>
        <rect width="32" height="32" rx="8" className="fill-cobalt" />
        <path d="M8 24 16 7l8 17" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M11.5 18h9" stroke="#c6f432" strokeWidth="3" strokeLinecap="round" />
      </svg>
      AvaPro
    </span>
  );
}

const BUTTON = {
  primary: "bg-cobalt text-white hover:bg-ink",
  lime: "bg-lime text-ink hover:bg-white",
  outline: "border-2 border-ink text-ink hover:bg-ink hover:text-white",
};

export function ButtonLink({
  variant = "primary",
  className,
  children,
  ...props
}: React.AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: keyof typeof BUTTON }) {
  return (
    <a
      className={cn(
        "group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-base font-semibold",
        "transition-[transform,background-color,color] duration-150 ease-out-strong active:scale-[0.97]",
        BUTTON[variant],
        className
      )}
      {...props}
    >
      {children}
      <ArrowRight aria-hidden className="size-4 transition-transform duration-200 ease-out-strong group-hover:translate-x-1" />
    </a>
  );
}

export function Chip({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <li className={cn("rounded-full border border-current/25 px-3 py-1 font-mono text-xs", className)}>
      {children}
    </li>
  );
}

export function SectionHeading({
  title,
  description,
  className,
}: {
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <div className={cn("flex max-w-3xl flex-col gap-4", className)}>
      <h2 className="text-4xl leading-[1.02] font-extrabold tracking-[-0.035em] md:text-6xl">{title}</h2>
      {description && <p className="max-w-xl text-lg leading-relaxed text-pretty opacity-80">{description}</p>}
    </div>
  );
}

/** One short fade-up as a block scrolls into view. */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, transform: "translateY(20px)" }}
      whileInView={{ opacity: 1, transform: "translateY(0px)" }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1], delay }}
    >
      {children}
    </motion.div>
  );
}
