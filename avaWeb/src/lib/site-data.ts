import {
  Bot,
  Cpu,
  Database,
  Gauge,
  Plug,
  Smartphone,
  type LucideIcon,
} from "lucide-react";

import ftcShot from "@/assets/work/ftc-scorer.jpg";
import businessShot from "@/assets/work/feast-business.jpg";
import adminShot from "@/assets/work/feast-admin.jpg";

/** Block colours. Each pairs a fill with the only text colour allowed on it. */
export const TONES = {
  cobalt: "bg-cobalt text-white",
  violet: "bg-violet text-white",
  tangerine: "bg-tangerine text-ink",
  lime: "bg-lime text-ink",
  pink: "bg-pink text-ink",
  aqua: "bg-aqua text-ink",
  ink: "bg-ink text-white",
} as const;
export type Tone = keyof typeof TONES;

export const CONTACT_EMAIL = "hello@feastapp.ro";

export const STATS = [
  { value: "14", label: "National medals", sub: "Informatics and AI Olympiads", tone: "lime" },
  { value: "4", label: "International medals", sub: "Informatics", tone: "tangerine" },
  { value: "100+", label: "Contests", sub: "National and international", tone: "pink" },
  { value: "4", label: "Hackathons won", sub: "By the core team", tone: "aqua" },
] as const;

export const COMPETITIONS = [
  "ONAI, National AI Olympiad",
  "CEOI, Central European Olympiad in Informatics",
  "Info1Cup",
  "Balkan Olympiad in Informatics",
  "National Informatics Olympiad",
];

export type Capability = {
  icon: LucideIcon;
  title: string;
  body: string;
  items: string[];
  tone: Tone;
  wide?: boolean;
};

export const CAPABILITIES: Capability[] = [
  {
    icon: Smartphone,
    title: "Web and mobile platforms",
    body: "Products people open every day, from the first screen to the admin console behind it.",
    items: ["React", "Next.js", "React Native", "TypeScript"],
    tone: "cobalt",
    wide: true,
  },
  {
    icon: Cpu,
    title: "AI and ML systems",
    body: "Models that do a real job inside your product, built by AI Olympiad medalists.",
    items: ["Python", "PyTorch"],
    tone: "lime",
  },
  {
    icon: Bot,
    title: "AI agents and developer tools",
    body: "Automation that takes repetitive work off your team.",
    items: ["Agents", "Tooling", "Open source"],
    tone: "pink",
  },
  {
    icon: Plug,
    title: "Integrations and realtime",
    body: "Checkout, point of sale and live data, wired together so every transaction counts once.",
    items: ["POS integration", "WebSockets", "GraphQL"],
    tone: "tangerine",
    wide: true,
  },
  {
    icon: Database,
    title: "Data and infrastructure",
    body: "Schemas, pipelines and deployments that stay calm as you grow.",
    items: ["PostgreSQL", "Redis", "Docker", "Kubernetes"],
    tone: "aqua",
  },
  {
    icon: Gauge,
    title: "Performance rescue",
    body: "Slow or fragile system? Profiling and algorithms are what we trained on.",
    items: ["Rust", "Go", "Profiling"],
    tone: "violet",
    wide: true,
  },
];

export const FEAST = {
  name: "Feast",
  intro:
    "Our own loyalty platform. It helps businesses reward their customers, and helps customers get rewarded for coming back.",
  tags: ["React Native", "Next.js", "TypeScript", "PostgreSQL", "POS integration", "WebSockets"],
  parts: [
    { name: "Feast app", body: "Where customers collect and redeem their rewards." },
    { name: "Feast Kiosk", body: "In store, plugged into checkout, verifying the points on every transaction." },
    { name: "Feast Admin", body: "Where owners manage menus, promotions and analytics." },
    { name: "Feast Business", body: "The public site that explains Feast to businesses." },
  ],
  shots: [
    { src: businessShot, alt: "Feast Business landing page", label: "business.feastapp.ro", href: "https://business.feastapp.ro/" },
    { src: adminShot, alt: "Feast Admin sign-in screen", label: "admin.feastapp.ro", href: "https://admin.feastapp.ro/login" },
  ],
};

export type Project = {
  name: string;
  kind: string;
  summary: string;
  highlights: string[];
  tags: string[];
  tone: Tone;
  image?: { src: string; alt: string };
  href?: string;
};

export const PROJECTS: Project[] = [
  {
    name: "FTC Scorer Pro",
    kind: "Mobile app",
    summary:
      "A scoring app for FIRST Tech Challenge teams playing the Into the Deep season.",
    highlights: [
      "Tracks points live during a match",
      "Simulates full matches to plan strategy",
      "Saves match history for review",
    ],
    tags: ["React Native", "TypeScript", "Node.js", "PostgreSQL"],
    tone: "lime",
    image: { src: ftcShot, alt: "FTC Scorer Pro screens on Google Play" },
    href: "https://play.google.com/store/apps/details?id=com.SoftHoardersApp&hl=ro",
  },
  {
    name: "Erasmus Platform",
    kind: "Client platform",
    summary:
      "An Erasmus programme platform built for Colegiul Național Frații Buzești.",
    highlights: ["Handles applications", "Runs mobilities"],
    tags: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    tone: "violet",
    // No link: erasmus.softhoarders.me was unreachable when this was written.
  },
];

export const SERVICES = [
  {
    kicker: "For clients",
    title: "Custom software",
    pitch:
      "New products and load-bearing systems, architected, shipped and owned alongside your team.",
    points: ["Web and mobile platforms", "AI and ML systems", "Data and infrastructure", "Performance rescue"],
    tone: "ink" as Tone,
  },
  {
    kicker: "For ourselves",
    title: "Our own products",
    pitch:
      "A growing family of products we build, fund and operate. It is how we prove the standard we hold client work to.",
    points: ["Developer tooling", "AI agents", "Productivity apps", "Open source"],
    tone: "cobalt" as Tone,
  },
];

export type Member = {
  name: string;
  role: string;
  focus: string;
  tone: Tone;
  photo?: string;
  /** Placeholders show in `npm run dev` only and are left out of the build. */
  placeholder?: boolean;
};

const slot = (n: number, tone: Tone): Member => ({
  name: `Team member ${n}`,
  role: "Role",
  focus: "One line on what this person builds and any medals they hold.",
  tone,
  placeholder: true,
});

// TODO: replace each slot with a real person and drop `placeholder`.
export const TEAM: Member[] = [slot(1, "cobalt"), slot(2, "tangerine"), slot(3, "lime"), slot(4, "pink")];

export const VISIBLE_TEAM = TEAM.filter((m) => import.meta.env.DEV || !m.placeholder);

export const PROCESS = [
  { title: "Discovery", body: "We map the real problem, its constraints and the system it has to live inside.", tone: "lime" as Tone },
  { title: "Architecture", body: "Decisions made for the next five years, not just the next sprint.", tone: "aqua" as Tone },
  { title: "Build", body: "Tight feedback loops, production-grade from the first commit.", tone: "pink" as Tone },
  { title: "Grow", body: "We stay, instrumenting and scaling the system over time.", tone: "tangerine" as Tone },
];

export const STACK = [
  "TypeScript", "React", "Next.js", "React Native", "Node.js", "Python", "PyTorch",
  "Rust", "Go", "PostgreSQL", "Redis", "GraphQL", "Docker", "Kubernetes",
];

export const FAQ = [
  {
    q: "What kind of projects do you take on?",
    a: "New web and mobile products, AI and ML systems, data and infrastructure work, and rescuing systems that have become slow or fragile.",
  },
  {
    q: "Do you stay after launch?",
    a: "Yes. We set up each engagement as a system that keeps improving, and we stay to instrument and scale it.",
  },
  {
    q: "Do you only do client work?",
    a: "No. We also build and run our own products, such as the Feast loyalty platform.",
  },
  {
    q: "How do we start?",
    a: "Email us and tell us about the hard part. We start with discovery: the real problem and its constraints.",
  },
];

export const NAV_ITEMS = [
  { label: "Capabilities", href: "#capabilities" },
  { label: "Work", href: "#work" },
  ...(VISIBLE_TEAM.length ? [{ label: "Team", href: "#team" }] : []),
  { label: "FAQ", href: "#faq" },
];
