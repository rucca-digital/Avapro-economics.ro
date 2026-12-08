/*
  Build-time pre-rendering (run by scripts/prerender.mjs after `vite build`).

  Without this, every page ships as an empty <div id="root">: Google can run
  the JavaScript, but most AI crawlers (ChatGPT, Perplexity, Claude…) can't,
  so to them the site would be blank. Here each page is rendered to real
  Romanian HTML, and its <head> gets a proper title, description, canonical
  URL, Open Graph tags and schema.org JSON-LD. llms.txt and sitemap.xml are
  generated from the same copy, so they never drift from the site.
*/
import type { ComponentType } from "react";
import { renderToString } from "react-dom/server";

import { DICTS, LangProvider, type Dict } from "./i18n";
import { LEGAL_LINKS } from "./legal";
import { ContactPage } from "./pages/ContactPage";
import { Home } from "./pages/Home";
import { CookiesPage, PrivacyPage, TermsPage } from "./pages/LegalPages";
import { TeamPage } from "./pages/TeamPage";
import { Shell } from "./Shell";
import { COMPANY, CONTACT, TEAM } from "./site";

const ORIGIN = "https://avaproeconomics.com";
const t = DICTS.ro;
const tEn = DICTS.en;

type Page = { path: string; Page: ComponentType; title: (d: Dict) => string; desc: (d: Dict) => string };

export const PAGES: Record<string, Page> = {
  "index.html": { path: "/", Page: Home, title: (d) => d.meta.title, desc: (d) => d.seo.home },
  "team/index.html": { path: "/team/", Page: TeamPage, title: (d) => d.meta.team, desc: (d) => d.seo.team },
  "contact/index.html": { path: "/contact/", Page: ContactPage, title: (d) => d.meta.contact, desc: (d) => d.seo.contact },
  "terms/index.html": { path: "/terms/", Page: TermsPage, title: (d) => d.meta.terms, desc: (d) => d.seo.terms },
  "privacy/index.html": { path: "/privacy/", Page: PrivacyPage, title: (d) => d.meta.privacy, desc: (d) => d.seo.privacy },
  "cookies/index.html": { path: "/cookies/", Page: CookiesPage, title: (d) => d.meta.cookies, desc: (d) => d.seo.cookies },
};

export function render(file: string) {
  const p = PAGES[file];
  return renderToString(
    <LangProvider initial="ro">
      <Shell title={p.title}>
        <p.Page />
      </Shell>
    </LangProvider>,
  );
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const phoneE164 = CONTACT.phone.replace(/[^\d+]/g, "");

/* ---------------- structured data (schema.org) ---------------- */

const ORG_ID = `${ORIGIN}/#org`;
const SITE_ID = `${ORIGIN}/#website`;

function person(i: number) {
  const m = TEAM[i];
  const text = t.team.members[i];
  return {
    "@type": "Person",
    "@id": `${ORIGIN}/team/#${m.id}`,
    name: text.name,
    jobTitle: text.role,
    description: text.bio,
    award: text.achievement,
    worksFor: { "@id": ORG_ID },
    ...(m.photo ? { image: ORIGIN + m.photo } : {}),
    sameAs: [m.linkedin, m.github, m.codeforces].filter(Boolean),
  };
}

function organization() {
  const services = t.services.groups.flatMap((g) => g.items);
  return {
    "@type": "ProfessionalService",
    "@id": ORG_ID,
    name: "AvaPro",
    ...(COMPANY.legalName ? { legalName: COMPANY.legalName } : {}),
    url: `${ORIGIN}/`,
    logo: `${ORIGIN}/favicon.svg`,
    image: `${ORIGIN}/og.jpg`,
    description: t.seo.home,
    slogan: `${t.hero.titleA} ${t.hero.titleB} ${t.hero.titleC}`,
    telephone: phoneE164,
    email: CONTACT.email,
    address: {
      "@type": "PostalAddress",
      ...(COMPANY.address ? { streetAddress: COMPANY.address } : {}),
      addressLocality: "Craiova",
      addressRegion: "Dolj",
      addressCountry: "RO",
    },
    geo: { "@type": "GeoCoordinates", latitude: CONTACT.coords.lat, longitude: CONTACT.coords.lon },
    areaServed: { "@type": "Country", name: "România" },
    knowsLanguage: ["ro", "en"],
    ...(COMPANY.cui ? { taxID: COMPANY.cui } : {}),
    ...(COMPANY.regCom ? { identifier: { "@type": "PropertyValue", name: "Nr. Reg. Com.", value: COMPANY.regCom } } : {}),
    founder: TEAM.map((_, i) => ({ "@id": `${ORIGIN}/team/#${TEAM[i].id}` })),
    knowsAbout: [
      "Dezvoltare software",
      "Site-uri de prezentare",
      "Optimizare SEO",
      "Generative Engine Optimisation (GEO)",
      "Design UI/UX",
      "Aplicații web",
      "Aplicații mobile iOS și Android",
      "Agenți AI",
      "Automatizări",
      "Software la comandă",
      "Algoritmică",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: phoneE164,
      email: CONTACT.email,
      availableLanguage: ["Romanian", "English"],
      areaServed: "RO",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: t.nav.services,
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, description: s.body, provider: { "@id": ORG_ID }, areaServed: "RO" },
      })),
    },
  };
}

const website = () => ({
  "@type": "WebSite",
  "@id": SITE_ID,
  url: `${ORIGIN}/`,
  name: "AvaPro",
  inLanguage: ["ro-RO", "en"],
  publisher: { "@id": ORG_ID },
});

const faqPage = (items: { q: string; a: string }[], url: string) => ({
  "@type": "FAQPage",
  "@id": `${url}#faq`,
  mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

const projects = () => ({
  "@type": "ItemList",
  "@id": `${ORIGIN}/#projects`,
  name: `${t.work.titleA} ${t.work.titleB}`,
  itemListElement: t.work.projects.map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": p.id === "bulk" ? "SoftwareApplication" : "CreativeWork",
      name: p.name,
      description: `${p.problem} ${p.result}`,
      ...(p.link ? { url: p.link.href } : {}),
      keywords: p.tags.join(", "),
      creator: { "@id": ORG_ID },
      ...(p.id === "bulk" ? { applicationCategory: "BusinessApplication", operatingSystem: "Windows" } : {}),
    },
  })),
});

function graph(file: string) {
  const p = PAGES[file];
  const url = ORIGIN + p.path;
  const page = {
    "@type": file.startsWith("contact") ? "ContactPage" : file.startsWith("team") ? "AboutPage" : "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: p.title(t),
    description: p.desc(t),
    inLanguage: "ro-RO",
    isPartOf: { "@id": SITE_ID },
    about: { "@id": ORG_ID },
  };
  const nodes: object[] = [organization(), website(), page, ...TEAM.map((_, i) => person(i))];
  if (file === "index.html") nodes.push(faqPage(t.faq.items, url), projects());
  if (file === "contact/index.html") nodes.push(faqPage(t.contactPage.faq, url));
  return { "@context": "https://schema.org", "@graph": nodes };
}

/** Everything that goes into <head> for a page, replacing the static title + description. */
export function head(file: string) {
  const p = PAGES[file];
  const url = ORIGIN + p.path;
  const title = p.title(t);
  const desc = p.desc(t);
  const json = JSON.stringify(graph(file)).replace(/</g, "\\u003c");
  return [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(desc)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="AvaPro" />`,
    `<meta property="og:locale" content="ro_RO" />`,
    `<meta property="og:locale:alternate" content="en_GB" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(desc)}" />`,
    `<meta property="og:image" content="${ORIGIN}/og.jpg" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(`${t.hero.titleA} ${t.hero.titleB} ${t.hero.titleC}`)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:image" content="${ORIGIN}/og.jpg" />`,
    `<meta name="geo.region" content="RO-DJ" />`,
    `<meta name="geo.placename" content="Craiova" />`,
    `<meta name="geo.position" content="${CONTACT.coords.lat};${CONTACT.coords.lon}" />`,
    `<link rel="alternate" type="text/plain" title="llms.txt" href="/llms.txt" />`,
    `<script type="application/ld+json">${json}</script>`,
  ].join("\n    ");
}

/* ---------------- llms.txt (https://llmstxt.org) ---------------- */

export function llmsTxt() {
  const L: string[] = [];
  L.push("# AvaPro", "");
  L.push(`> ${t.seo.home}`, "");
  L.push(`English: ${tEn.seo.home}`, "");
  L.push(
    `- Locație: Craiova, județul Dolj, România. Lucrăm cu clienți din toată România, online sau față în față, în română și engleză.`,
    `- Telefon: ${CONTACT.phone}`,
    `- Email: ${CONTACT.email}`,
    ...(COMPANY.legalName ? [`- Denumire: ${COMPANY.legalName}`] : []),
    ...(COMPANY.cui ? [`- CUI: ${COMPANY.cui}`] : []),
    ...(COMPANY.regCom ? [`- Nr. Reg. Com.: ${COMPANY.regCom}`] : []),
    `- Site: ${ORIGIN}/`,
    "",
  );
  L.push("## Servicii", "");
  for (const g of t.services.groups) {
    L.push(`### ${g.title}`, "");
    for (const s of g.items) L.push(`- **${s.title}**: ${s.body}`);
    L.push("");
  }
  L.push("## Proiecte", "");
  for (const p of t.work.projects) {
    L.push(`- **${p.name}** (${p.kind}): ${p.problem} ${p.result}${p.link ? ` Link: ${p.link.href}` : ""}`);
  }
  L.push("", "## Echipa", "");
  t.team.members.forEach((m, i) => {
    const links = [TEAM[i].github, TEAM[i].codeforces, TEAM[i].linkedin].filter(Boolean).join(", ");
    L.push(`- **${m.name}**, ${m.role}. ${m.achievement}. ${m.bio}${links ? ` (${links})` : ""}`);
  });
  L.push("", "## De ce AvaPro", "", `${t.about.titleA} ${t.about.titleB} ${t.about.body}`, "");
  L.push("## Cum lucrăm", "");
  t.process.steps.forEach((s, i) => L.push(`${i + 1}. **${s.title}**: ${s.body}`));
  L.push("", "## Întrebări frecvente", "");
  for (const f of [...t.faq.items, ...t.contactPage.faq.filter((c) => !t.faq.items.some((h) => h.q === c.q))]) {
    L.push(`### ${f.q}`, "", f.a, "");
  }
  L.push("## Pagini", "");
  L.push(`- [Acasă](${ORIGIN}/): ${t.seo.home}`);
  L.push(`- [Echipa](${ORIGIN}/team/): ${t.seo.team}`);
  L.push(`- [Contact și ofertă](${ORIGIN}/contact/): ${t.seo.contact}`);
  L.push("", "## Optional", "");
  for (const l of LEGAL_LINKS) L.push(`- [${t.footer[l.key]}](${ORIGIN}${l.href})`);
  L.push("");
  return L.join("\n");
}

export function sitemap(lastmod: string) {
  const urls = Object.values(PAGES).map(
    (p) =>
      `  <url><loc>${ORIGIN}${p.path}</loc><lastmod>${lastmod}</lastmod><priority>${p.path === "/" ? "1.0" : LEGAL_LINKS.some((l) => l.href === p.path) ? "0.3" : "0.8"}</priority></url>`,
  );
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
}
