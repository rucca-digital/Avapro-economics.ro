/* eslint-disable react-refresh/only-export-components -- copy, provider and hook live together on purpose */
import { createContext, useContext, useEffect, useState, useSyncExternalStore, type ReactNode } from "react";

/*
  All copy for the page, in English and Romanian.
  Romanian must have the same shape as English (TypeScript checks it).
*/

const en = {
  meta: {
    title: "AvaPro – Software development, websites and apps | Craiova, Romania",
    team: "Team – informatics olympiad medalists | AvaPro",
    contact: "Contact – get a quote for a website or app | AvaPro",
    terms: "Terms of service | AvaPro",
    privacy: "Privacy policy | AvaPro",
    cookies: "Cookie policy | AvaPro",
  },
  seo: {
    home: "AvaPro is a software development company in Craiova, Romania, founded by informatics olympiad medalists. Presentation websites, SEO and GEO, design, web and mobile apps, AI agents, custom software, and audits, security testing and bug fixing for AI-built apps.",
    team: "Meet the AvaPro team: Vlad-Andrei Nistor and David-Ioan Curcă, national and international informatics olympiad medalists who build software in Craiova, Romania.",
    contact: "Get a quote for a website, app or custom software from AvaPro, Craiova. Phone +40 773 851 782. We reply within 24 hours.",
    terms: "Terms of service for avaproeconomics.com, operated by AvaPro.",
    privacy: "How AvaPro handles personal data under the GDPR.",
    cookies: "avaproeconomics.com uses no cookies. What is stored on your device, and why.",
  },
  nav: {
    work: "Work",
    services: "Services",
    about: "About",
    process: "Process",
    team: "Team",
    contact: "Contact",
    home: "Home",
    cta: "Start a project",
    menu: "Menu",
    close: "Close",
    lang: "Language",
    skip: "Skip to content",
  },
  hero: {
    titleA: "We find the",
    titleB: "optimal path",
    titleC: "from idea to product.",
    sub: "A software development company in Craiova, Romania. We build presentation websites, SEO and GEO, web and mobile apps, AI agents and custom software, and make AI-built apps secure and production-ready. Made by informatics olympiad medalists.",
    cta: "Start a project",
    secondary: "See the work",
  },
  about: {
    kicker: "03 · Why us",
    titleA: "The people who build your product",
    titleB: "already solved some of the world's hardest problems.",
    body: "Olympiad problems are designed so that almost nobody solves them. Our team has been solving them for years, in informatics, AI and cybersecurity, nationally and internationally. Your product gets the same thinking: find the real problem, choose the optimal solution, ship code that holds up.",
    stats: [
      { value: 14, suffix: "", label: "National medals", sub: "Informatics, AI, cybersecurity" },
      { value: 4, suffix: "", label: "International medals", sub: "Informatics" },
      { value: 100, suffix: "+", label: "Contests", sub: "National & international" },
      { value: 4, suffix: "", label: "Hackathons won", sub: "By the core team" },
    ],
    arenasTitle: "Where we've competed",
    arenas: [
      { code: "CEOI", name: "Central European Olympiad in Informatics" },
      { code: "BOI", name: "Balkan Olympiad in Informatics" },
      { code: "JBOI", name: "Junior Balkan Olympiad in Informatics" },
      { code: "ONI", name: "National Olympiad in Informatics" },
      { code: "ONIA", name: "National AI Olympiad" },
      { code: "SEC", name: "National Cybersecurity Olympiad" },
    ],
  },
  work: {
    kicker: "01 · Work",
    titleA: "Some of our",
    titleB: "projects.",
    sub: "Each one started as a problem someone lived with every day. Open any of them to see how we solved it.",
    open: "Open project",
    close: "Close",
    steps: { problem: "The problem", built: "What we built", result: "The result" },
    stack: "Stack",
    visit: "Visit",
    similar: "Start a project like this",
    prev: "Previous project",
    next: "Next project",
    scroll: "Scroll",
    projects: [
      {
        id: "feast",
        name: "Feast",
        kind: "Our SaaS · loyalty & marketing for HoReCa",
        problem:
          "Romanian restaurants run loyalty on paper stamp cards and scattered social posts. Owners can't see who comes back, or why.",
        built: [
          "Feast app, where guests collect and redeem rewards",
          "Feast Kiosk, plugged into checkout to verify every transaction",
          "Feast Admin, for menus, promotions and analytics",
          "Feast Business, the site that brings restaurants on board",
        ],
        result: "One platform, four surfaces, live today.",
        tags: ["React Native", "Nest.js", "TypeScript", "PostgreSQL", "AI APIs"],
        link: { label: "business.feastapp.ro", href: "https://business.feastapp.ro/" } as null | { label: string; href: string },
      },
      {
        id: "bulk",
        name: "Declarații Bulk",
        kind: "Desktop app · for accountants",
        problem:
          "Accountants file the same ANAF declarations for many companies every month, signing in and uploading them one at a time.",
        built: [
          "Bulk filing of signed D112, D300, D390, D394 and D406 declarations",
          "Automatic status checks, with the receipt index next to every file",
          "Sign-in with a qualified certificate on a SafeNet / eToken token",
          "SPV messages and a receipt archive in the same window",
        ],
        result: "A whole folder of declarations, filed and tracked in one run.",
        tags: ["Java 17", "Desktop", "ANAF SPV", "Qualified e-signature"],
        link: { label: "algoritmus.ro", href: "http://algoritmus.ro/declaratii-bulk" },
      },
      {
        id: "voice",
        name: "Voice Agent",
        kind: "AI · conversational phone agent",
        problem:
          "Phone calls don't scale. Every call needs a person on the line, and once it ends nobody can see what was said.",
        built: [
          "A Python voice worker on LiveKit and OpenAI that holds real phone calls through Twilio",
          "A Nest.js REST API on PostgreSQL for users and contacts, secured with JWT and bcrypt",
          "A React dashboard to manage contacts and watch call sessions in real time",
        ],
        result: "A containerised, full-stack voice platform, ready to deploy and scale.",
        tags: ["LiveKit", "Python", "OpenAI", "Twilio", "Nest.js", "PostgreSQL", "Docker", "React"],
        link: null,
      },
      {
        id: "ftc",
        name: "FTC Scorer Pro",
        kind: "Our app · robotics competitions",
        problem:
          "FIRST Tech Challenge teams score matches by hand and plan strategy on guesswork, with rules that change every season.",
        built: [
          "Live scoring that follows the match as it happens",
          "Full match simulation to test a strategy before the event",
          "Match history to review what actually worked",
        ],
        result: "Published on Google Play for the Into the Deep season.",
        tags: ["React Native", "TypeScript", "Node.js", "PostgreSQL"],
        link: {
          label: "Google Play",
          href: "https://play.google.com/store/apps/details?id=com.SoftHoardersApp&hl=ro",
        },
      },
      {
        id: "erasmus",
        name: "Erasmus Platform",
        kind: "Client project · education",
        problem:
          "A national college needed one place to run its Erasmus+ programme, from the first student application to the last mobility.",
        built: [
          "An application flow students can finish in one sitting",
          "Mobility management for programme coordinators",
          "A typed, relational core on Next.js, Prisma and PostgreSQL",
        ],
        result: "Delivered to Colegiul Național „Frații Buzești”.",
        tags: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
        link: null,
      },
    ],
  },
  services: {
    kicker: "02 · Services",
    titleA: "A website or a platform.",
    titleB: "Same standard.",
    sub: "Not every project needs months of engineering. Plenty just need a fast, good-looking website that people actually find. We do both, with the same care.",
    groups: [
      {
        title: "Quick to launch",
        note: "Small budgets, fast turnaround",
        items: [
          { id: "site", title: "Presentation websites", body: "A fast, modern site for your business, in Romanian and English, that loads instantly on any phone." },
          { id: "design", title: "Design", body: "UI/UX, landing pages and visual identity, so you look as good as you are." },
          { id: "seo", title: "SEO", body: "Technical SEO, speed and structured content, so Google finds you and ranks you." },
          { id: "geo", title: "GEO", body: "Generative Engine Optimisation: getting your business into the answers of ChatGPT, Gemini and Perplexity." },
        ],
      },
      {
        title: "Built to scale",
        note: "Products that run your business",
        items: [
          { id: "apps", title: "Web & mobile apps", body: "Platforms, dashboards and iOS / Android apps, like Feast." },
          { id: "ai", title: "AI agents & automation", body: "Voice agents, assistants and workflows that take repetitive work off your team." },
          { id: "custom", title: "Custom software", body: "Internal tools and integrations, like Declarații Bulk for accountants." },
          { id: "rescue", title: "Performance rescue", body: "A slow or fragile product made fast and reliable again." },
        ],
      },
      {
        title: "Built with AI? We make it production-ready",
        note: "Audits for AI-generated software",
        items: [
          { id: "audit", title: "AI code review", body: "We read the code Cursor, Lovable, Bolt, v0 or ChatGPT wrote for you and tell you, in plain words, what's solid and what will break." },
          { id: "security", title: "Security testing", body: "Exposed keys, open databases, missing authentication, injection: the holes AI tools leave most often, found and closed before someone else finds them." },
          { id: "scale", title: "Scaling", body: "Database, queries, caching and infrastructure set up so the app holds when real users arrive, not just in the demo." },
          { id: "bugs", title: "Bug fixing", body: "The bugs the AI keeps going around in circles on, found at the root and fixed for good, with tests so they stay fixed." },
        ],
      },
    ],
    cta: "Not sure what you need? Ask us",
  },
  process: {
    kicker: "05 · How we work",
    titleA: "Four steps.",
    titleB: "No guesswork.",
    steps: [
      { title: "Discovery", body: "We map the real problem, its constraints and the context the solution has to work in." },
      { title: "Architecture", body: "Decisions made for the next five years, not just the next sprint." },
      { title: "Build", body: "Tight feedback loops. Production-grade from the first commit." },
      { title: "Grow", body: "We stay, measuring and scaling the system as it meets real users." },
    ],
  },
  contact: {
    kicker: "05 · Start a project",
    titleA: "Tell us about",
    titleB: "the hard part.",
    sub: "Seven quick questions, about a minute. We read every answer ourselves.",
    progress: "Step",
    back: "Back",
    next: "Continue",
    submit: "Send it",
    sending: "Sending…",
    edit: "Edit",
    keysChoice: "Press a number or click",
    keysEnter: "Enter to continue",
    keysTextarea: "Ctrl + Enter to continue",
    pickAll: "Pick all that apply",
    steps: {
      type: {
        q: "What are we building?",
        options: [
          { id: "website", label: "A website", hint: "Presentation site, redesign, SEO / GEO" },
          { id: "new", label: "A new product", hint: "From zero to launch" },
          { id: "improve", label: "An existing product", hint: "Upgrade, scale, fix bugs" },
          { id: "aiaudit", label: "An app built with AI", hint: "Code review, security, scaling" },
          { id: "ai", label: "AI or automation", hint: "Models, agents, workflows" },
          { id: "unsure", label: "Not sure yet", hint: "Let's figure it out together" },
        ],
      },
      platforms: {
        q: "Where should it run?",
        options: [
          { id: "web", label: "Web", hint: "Sites, apps, dashboards" },
          { id: "mobile", label: "Mobile", hint: "iOS and Android" },
          { id: "ai", label: "AI", hint: "ML models and agents" },
          { id: "automation", label: "Automation", hint: "Integrations, back office" },
        ],
      },
      budget: {
        q: "What budget do you have in mind?",
        options: [
          { id: "lt2", label: "Under €2k", hint: "" },
          { id: "2-10", label: "€2k – €10k", hint: "" },
          { id: "10-25", label: "€10k – €25k", hint: "" },
          { id: "25-50", label: "€25k – €50k", hint: "" },
          { id: "50plus", label: "€50k+", hint: "" },
          { id: "unsure", label: "Not sure yet", hint: "" },
        ],
      },
      timeline: {
        q: "When do you need it?",
        options: [
          { id: "asap", label: "As soon as possible", hint: "Within a month" },
          { id: "1-3", label: "1 – 3 months", hint: "" },
          { id: "3-6", label: "3 – 6 months", hint: "" },
          { id: "flex", label: "Flexible", hint: "Quality over speed" },
        ],
      },
      description: {
        q: "Describe it in a few sentences.",
        placeholder: "What should it do, who is it for, and what's the hard part?",
        error: "A little more, please: at least 20 characters.",
      },
      name: { q: "What's your name?", placeholder: "Your name", error: "We'd like to know who we're talking to." },
      email: {
        q: "Where can we reach you?",
        placeholder: "you@company.com",
        error: "That doesn't look like an email address.",
      },
      review: { q: "Does this look right?" },
    },
    labels: {
      type: "Project",
      platforms: "Platforms",
      budget: "Budget",
      timeline: "Timeline",
      description: "Description",
      name: "Name",
      email: "Email",
    },
    selectOne: "Choose one to continue.",
    selectSome: "Choose at least one.",
    success: {
      title: "Got it. Thank you.",
      body: "We'll reply to {email} soon.",
      again: "Send another",
    },
    orEmail: "Prefer email?",
  },
  team: {
    kicker: "04 · Team",
    titleA: "Meet the people",
    titleB: "behind your product.",
    sub: "No account managers in between. The people you talk to are the people who write the code.",
    flipHint: "Hover or tap a card",
    tapHint: "Tap a card to flip it",
    flipBack: "Back to the card",
    bio: "About",
    placeholder: "Placeholder",
    seeAll: "Meet the team",
    // Same order as TEAM in site.ts.
    members: [
      {
        name: "Vlad-Andrei Nistor",
        role: "Tech lead · Product",
        achievement: "Bronze, National Olympiad in Informatics",
        bio: "Tech lead on Feast, from architecture to the core product. Built a LiveKit + OpenAI voice agent that takes real phone calls, and FTC Scorer Pro on Google Play. Founder of Quantum Minds, an AI club for students.",
      },
      {
        name: "David-Ioan Curcă",
        role: "Algorithms & security",
        achievement: "Gold, Junior Balkan Olympiad in Informatics",
        bio: "Gold for Romania at JBOI 2023, gold and silver at the National Olympiad in Informatics, medals at the national AI and cybersecurity olympiads. Built Declarații Bulk for accountants and co-built Feast.",
      },
    ],
  },
  teamPage: {
    kicker: "The team",
    titleA: "Medalists who build",
    titleB: "real products.",
    intro: "Plenty of people can solve a contest problem. Fewer can turn the solution into a product people use every day. We train for the first and ship the second.",
    diff: [
      { title: "Contest-trained", body: "Years of informatics and AI olympiads taught us to find the efficient solution, not just one that works." },
      { title: "Product builders", body: "We run our own products, so we know what happens after launch: support, scale, and the fixes nobody planned for." },
      { title: "Close to the code", body: "No layers of account managers. You talk to the people building your product." },
    ],
    statsTitle: "In numbers",
    stats: { awards: "Combined awards", contests: "Contests", years: "Years of experience" },
    gridTitle: "The people",
    togetherTitle: "How we work together",
    together: [
      { title: "Hard problems get two heads", body: "Anything risky is designed in pairs before it's built." },
      { title: "Every change is reviewed", body: "No code reaches production without a second pair of eyes." },
      { title: "One owner per project", body: "You always know who's responsible, and they answer you directly." },
      { title: "We stay after launch", body: "We measure, fix and scale the system as real users arrive." },
    ],
    cta: "Work with us",
  },
  faq: {
    kicker: "06 · Questions",
    title: "Questions people ask us",
    items: [
      { q: "What does AvaPro do?", a: "AvaPro is a software development company in Craiova, Romania, founded by informatics olympiad medalists. We build presentation websites, SEO and GEO, design, web and mobile apps, AI agents and custom software for clients across Romania." },
      { q: "Do you build simple presentation websites?", a: "Yes. A fast, modern presentation website, in Romanian and English and optimised for Google, is one of our most common projects. Small projects get the same care as our largest builds." },
      { q: "What is GEO and why does it matter?", a: "GEO (Generative Engine Optimisation) means optimising your website so your business shows up in answers from AI assistants such as ChatGPT, Gemini and Perplexity. We structure your content, company details and FAQs so these systems can find and cite you correctly." },
      { q: "Can you check an app I built with AI?", a: "Yes. We audit software built with tools like Cursor, Lovable, Bolt, v0 or ChatGPT: we review the code, test its security, fix the bugs and prepare it to scale, so it's safe to put in front of real users." },
      { q: "How much does a website or an app cost?", a: "It depends on the number of pages, the content and the features. After a short call you get a written estimate, so you know the cost before any work starts." },
      { q: "How long does it take?", a: "A presentation website usually takes from a few days to a few weeks. A web or mobile app, or a larger platform, takes a few months. You get a timeline together with the estimate." },
      { q: "Do you only work with companies in Craiova?", a: "No. We're based in Craiova and work with clients from all over Romania, online or in person, in Romanian or English." },
      { q: "Who actually builds my project?", a: "The founding team: Vlad-Andrei Nistor and David-Ioan Curcă, medalists at national and international informatics olympiads. You talk directly to them, with no account managers in between." },
    ],
  },
  contactTeaser: {
    kicker: "07 · Start a project",
    titleA: "Big product or small website?",
    titleB: "Let's talk.",
    sub: "Tell us what you need. You'll talk directly to the people who would build it, and we reply within 24 hours.",
    cta: "Start a project",
    call: "Call us",
    reply: "Reply within 24h",
  },
  contactPage: {
    kicker: "Contact",
    titleA: "Tell us about",
    titleB: "the hard part.",
    sub: "Answer seven quick questions, or reach us directly. Either way, a person from the team replies.",
    response: "We reply within 24h",
    channelsTitle: "Reach us directly",
    channels: {
      email: { label: "Email", hint: "Best for detailed briefs" },
      phone: { label: "Phone", hint: "Weekdays, office hours" },
    },
    missing: "Add in site.ts",
    locationTitle: "Where we are",
    city: "Craiova, Romania",
    locationNote: "Based in Craiova. Meetings in person or online.",
    faqTitle: "Questions people ask first",
    faq: [
      { q: "How much does a project cost?", a: "It depends on scope. After a short call we send a written estimate, so you know the cost before any work starts." },
      { q: "Do you take on small projects?", a: "Yes. Presentation websites, redesigns, SEO and GEO are a big part of what we do, and they get the same care as our largest builds." },
      { q: "How long does it take?", a: "A presentation website usually takes days to a few weeks, larger platforms months. You get a timeline together with the estimate." },
      { q: "What happens after I submit?", a: "We read your answers, reply within 24 hours, and suggest a short call to understand the problem properly." },
      { q: "Will you sign an NDA?", a: "Yes. We're happy to sign one before you share the details." },
    ],
  },
  mobileCta: "Start a project",
  footer: {
    line: "Software development company in Craiova, Romania, founded by informatics olympiad medalists.",
    top: "Back to top",
    nav: "Sitemap",
    contact: "Contact",
    rights: "All rights reserved.",
    play: "Hover the letters",
    legal: "Legal",
    terms: "Terms of service",
    privacy: "Privacy policy",
    cookies: "Cookie policy",
    sal: "Alternative dispute resolution (ANPC)",
    redress: "EU consumer redress",
    company: "Company details",
  },
  legal: {
    updated: "Last updated",
    other: "Other documents",
    operator: "Operator",
    fields: { name: "Company", cui: "Tax ID (CUI)", regCom: "Trade register no.", address: "Registered office", email: "Email" },
    missing: "add in site.ts › COMPANY",
  },
  cookieNotice: {
    text: "No tracking cookies here. We only remember your language.",
    ok: "Got it",
    more: "Cookie policy",
  },
};

export type Dict = typeof en;

const ro: Dict = {
  meta: {
    title: "AvaPro – Dezvoltare software, site-uri și aplicații | Craiova",
    team: "Echipa – olimpici la informatică | AvaPro",
    contact: "Contact – cere o ofertă pentru site sau aplicație | AvaPro",
    terms: "Termeni și condiții | AvaPro",
    privacy: "Politica de confidențialitate | AvaPro",
    cookies: "Politica de cookies | AvaPro",
  },
  seo: {
    home: "AvaPro este o firmă de dezvoltare software din Craiova, fondată de olimpici la informatică. Site-uri de prezentare, optimizare SEO și GEO, design, aplicații web și mobile, agenți AI, software la comandă, plus verificare, testare de securitate și rezolvare de bug-uri pentru aplicații create cu AI.",
    team: "Echipa AvaPro: Vlad-Andrei Nistor și David-Ioan Curcă, medaliați la olimpiadele naționale și internaționale de informatică, care construiesc software în Craiova.",
    contact: "Cere o ofertă pentru un site, o aplicație sau software la comandă de la AvaPro, Craiova. Telefon 0773 851 782. Răspundem în 24 de ore.",
    terms: "Termenii și condițiile de utilizare ale site-ului avaproeconomics.com, administrat de AvaPro.",
    privacy: "Cum prelucrează AvaPro datele personale, conform GDPR.",
    cookies: "avaproeconomics.com nu folosește cookies. Ce se stochează pe dispozitivul tău și de ce.",
  },
  nav: {
    work: "Proiecte",
    services: "Servicii",
    about: "Despre noi",
    process: "Proces",
    team: "Echipa",
    contact: "Contact",
    home: "Acasă",
    cta: "Începe un proiect",
    menu: "Meniu",
    close: "Închide",
    lang: "Limbă",
    skip: "Sari la conținut",
  },
  hero: {
    titleA: "Găsim",
    titleB: "drumul optim",
    titleC: "de la idee la produs.",
    sub: "Firmă de dezvoltare software din Craiova. Facem site-uri de prezentare, optimizare SEO și GEO, aplicații web și mobile, agenți AI și software la comandă și facem aplicațiile create cu AI sigure și gata de producție. Construite de olimpici la informatică.",
    cta: "Începe un proiect",
    secondary: "Vezi proiectele",
  },
  about: {
    kicker: "03 · De ce noi",
    titleA: "Oamenii care îți construiesc produsul",
    titleB: "au rezolvat deja unele dintre cele mai grele probleme din lume.",
    body: "Problemele de olimpiadă sunt gândite astfel încât aproape nimeni să nu le rezolve. Echipa noastră le rezolvă de ani de zile, la informatică, AI și securitate cibernetică, la nivel național și internațional. Produsul tău primește aceeași gândire: găsim problema reală, alegem soluția optimă și livrăm cod care rezistă.",
    stats: [
      { value: 14, suffix: "", label: "Medalii naționale", sub: "Informatică, AI, securitate" },
      { value: 4, suffix: "", label: "Medalii internaționale", sub: "Informatică" },
      { value: 100, suffix: "+", label: "Concursuri", sub: "Naționale și internaționale" },
      { value: 4, suffix: "", label: "Hackathoane câștigate", sub: "De echipa de bază" },
    ],
    arenasTitle: "Unde am concurat",
    arenas: [
      { code: "CEOI", name: "Olimpiada de Informatică a Europei Centrale" },
      { code: "BOI", name: "Olimpiada Balcanică de Informatică" },
      { code: "JBOI", name: "Olimpiada Balcanică de Informatică pentru Juniori" },
      { code: "ONI", name: "Olimpiada Națională de Informatică" },
      { code: "ONIA", name: "Olimpiada Națională de Inteligență Artificială" },
      { code: "SEC", name: "Olimpiada Națională de Securitate Cibernetică" },
    ],
  },
  work: {
    kicker: "01 · Proiecte",
    titleA: "Câteva dintre",
    titleB: "proiectele noastre.",
    sub: "Fiecare a pornit de la o problemă cu care cineva trăia zilnic. Deschide oricare și vezi cum am rezolvat-o.",
    open: "Deschide proiectul",
    close: "Închide",
    steps: { problem: "Problema", built: "Ce am construit", result: "Rezultatul" },
    stack: "Tehnologii",
    visit: "Vizitează",
    similar: "Începe un proiect ca acesta",
    prev: "Proiectul anterior",
    next: "Proiectul următor",
    scroll: "Derulează",
    projects: [
      {
        id: "feast",
        name: "Feast",
        kind: "Produsul nostru · loialitate și marketing pentru restaurante",
        problem:
          "Restaurantele din România țin loialitatea pe cartonașe cu ștampile și postări răzlețe. Proprietarii nu văd cine revine și nici de ce.",
        built: [
          "Aplicația Feast, unde clienții adună și folosesc recompense",
          "Feast Kiosk, conectat la casă, verifică fiecare tranzacție",
          "Feast Admin, pentru meniuri, promoții și statistici",
          "Feast Business, site-ul prin care restaurantele se alătură platformei",
        ],
        result: "O singură platformă, patru aplicații, live acum.",
        tags: ["React Native", "Nest.js", "TypeScript", "PostgreSQL", "AI APIs"],
        link: { label: "business.feastapp.ro", href: "https://business.feastapp.ro/" },
      },
      {
        id: "bulk",
        name: "Declarații Bulk",
        kind: "Aplicație desktop · pentru contabili",
        problem:
          "Contabilii depun lunar aceleași declarații ANAF pentru multe firme, autentificându-se și încărcându-le pe rând, una câte una.",
        built: [
          "Depunerea în masă a declarațiilor semnate D112, D300, D390, D394 și D406",
          "Verificarea automată a stării, cu indexul recipisei lângă fiecare fișier",
          "Autentificare cu certificat calificat pe token SafeNet / eToken",
          "Mesaje SPV și arhivă de recipise în aceeași fereastră",
        ],
        result: "Un dosar întreg de declarații, depus și urmărit dintr-o singură rulare.",
        tags: ["Java 17", "Desktop", "ANAF SPV", "Semnătură calificată"],
        link: { label: "algoritmus.ro", href: "http://algoritmus.ro/declaratii-bulk" },
      },
      {
        id: "voice",
        name: "Agent vocal",
        kind: "AI · agent conversațional pentru telefon",
        problem:
          "Apelurile telefonice nu scalează. Fiecare apel cere un om la telefon, iar după ce se încheie nimeni nu mai vede ce s-a spus.",
        built: [
          "Un serviciu vocal în Python, pe LiveKit și OpenAI, care poartă apeluri telefonice reale prin Twilio",
          "Un API REST în Nest.js, pe PostgreSQL, pentru utilizatori și contacte, securizat cu JWT și bcrypt",
          "Un dashboard React pentru contacte și monitorizarea apelurilor în timp real",
        ],
        result: "O platformă vocală completă, containerizată cu Docker, gata de lansare și de scalare.",
        tags: ["LiveKit", "Python", "OpenAI", "Twilio", "Nest.js", "PostgreSQL", "Docker", "React"],
        link: null,
      },
      {
        id: "ftc",
        name: "FTC Scorer Pro",
        kind: "Aplicația noastră · competiții de robotică",
        problem:
          "Echipele FIRST Tech Challenge punctează meciurile de mână și își fac strategia după ureche, cu reguli care se schimbă în fiecare sezon.",
        built: [
          "Punctaj live care urmărește meciul în timp real",
          "Simularea completă a meciului, ca să testezi strategia înainte de concurs",
          "Istoric al meciurilor, ca să vezi ce a funcționat cu adevărat",
        ],
        result: "Publicată pe Google Play pentru sezonul Into the Deep.",
        tags: ["React Native", "TypeScript", "Node.js", "PostgreSQL"],
        link: {
          label: "Google Play",
          href: "https://play.google.com/store/apps/details?id=com.SoftHoardersApp&hl=ro",
        },
      },
      {
        id: "erasmus",
        name: "Platforma Erasmus",
        kind: "Proiect pentru client · educație",
        problem:
          "Un colegiu național avea nevoie de un singur loc pentru programul Erasmus+, de la prima candidatură a unui elev până la ultima mobilitate.",
        built: [
          "Un flux de candidatură pe care elevii îl termină dintr-o singură sesiune",
          "Gestionarea mobilităților pentru coordonatorii programului",
          "O bază de date relațională solidă, pe Next.js, Prisma și PostgreSQL",
        ],
        result: "Livrată Colegiului Național „Frații Buzești”.",
        tags: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
        link: null,
      },
    ],
  },
  services: {
    kicker: "02 · Servicii",
    titleA: "Un site sau o platformă.",
    titleB: "Același standard.",
    sub: "Nu orice proiect are nevoie de luni de programare. Multe au nevoie doar de un site de prezentare rapid și arătos, pe care clienții chiar îl găsesc pe Google. Le facem pe amândouă, cu aceeași grijă.",
    groups: [
      {
        title: "Rapid de lansat",
        note: "Bugete mici, livrare rapidă",
        items: [
          { id: "site", title: "Site-uri de prezentare", body: "Un site rapid și modern pentru afacerea ta, în română și engleză, care se încarcă instant pe orice telefon." },
          { id: "design", title: "Design", body: "UI/UX, landing page-uri și identitate vizuală, ca afacerea ta să arate la fel de bine cum lucrezi." },
          { id: "seo", title: "SEO", body: "Optimizare SEO tehnică, viteză și conținut structurat, ca afacerea ta să fie găsită și afișată mai sus în Google." },
          { id: "geo", title: "GEO", body: "Optimizare pentru asistenții AI (Generative Engine Optimisation), ca afacerea ta să apară în răspunsurile ChatGPT, Gemini și Perplexity." },
        ],
      },
      {
        title: "Gândite să crească",
        note: "Produse care îți susțin afacerea",
        items: [
          { id: "apps", title: "Aplicații web și mobile", body: "Platforme, dashboard-uri și aplicații iOS / Android, ca Feast." },
          { id: "ai", title: "Agenți AI și automatizări", body: "Agenți vocali, asistenți și fluxuri care preiau munca repetitivă a echipei tale." },
          { id: "custom", title: "Software la comandă", body: "Instrumente interne și integrări, ca Declarații Bulk pentru contabili." },
          { id: "rescue", title: "Optimizare de performanță", body: "Un site sau o aplicație lentă ori instabilă, făcută din nou rapidă și sigură." },
        ],
      },
      {
        title: "Ai construit cu AI? O facem gata de producție",
        note: "Audit pentru software generat cu AI",
        items: [
          { id: "audit", title: "Verificarea codului scris cu AI", body: "Citim codul scris de Cursor, Lovable, Bolt, v0 sau ChatGPT și îți spunem pe înțelesul tău ce e solid și ce o să cedeze." },
          { id: "security", title: "Testarea securității", body: "Chei expuse, baze de date deschise, autentificare lipsă, injecții: breșele lăsate cel mai des de uneltele AI, găsite și închise înainte să le găsească altcineva." },
          { id: "scale", title: "Scalare", body: "Baza de date, interogările, cache-ul și infrastructura pregătite să țină când vin utilizatorii reali, nu doar în demo." },
          { id: "bugs", title: "Rezolvarea bug-urilor", body: "Bug-urile în jurul cărora AI-ul se învârte în cerc, găsite la rădăcină și rezolvate definitiv, cu teste ca să nu revină." },
        ],
      },
    ],
    cta: "Nu știi exact ce-ți trebuie? Întreabă-ne",
  },
  process: {
    kicker: "05 · Cum lucrăm",
    titleA: "Patru pași.",
    titleB: "Fără improvizații.",
    steps: [
      { title: "Analiză", body: "Înțelegem problema reală, constrângerile ei și contextul în care trebuie să funcționeze soluția." },
      { title: "Arhitectură", body: "Decizii luate pentru următorii cinci ani, nu doar pentru următorul sprint." },
      { title: "Dezvoltare", body: "Livrăm des, ca să vezi progresul. Cod gata de producție încă din prima zi." },
      { title: "Creștere", body: "Rămânem alături și după lansare: măsurăm, îmbunătățim și scalăm pe măsură ce crește numărul de utilizatori." },
    ],
  },
  contact: {
    kicker: "05 · Începe un proiect",
    titleA: "Spune-ne care e",
    titleB: "partea grea.",
    sub: "Șapte întrebări scurte, cam un minut. Citim fiecare răspuns personal.",
    progress: "Pasul",
    back: "Înapoi",
    next: "Continuă",
    submit: "Trimite",
    sending: "Se trimite…",
    edit: "Modifică",
    keysChoice: "Apasă un număr sau dă click",
    keysEnter: "Enter pentru a continua",
    keysTextarea: "Ctrl + Enter pentru a continua",
    pickAll: "Alege tot ce se potrivește",
    steps: {
      type: {
        q: "Ce construim?",
        options: [
          { id: "website", label: "Un site", hint: "Prezentare, redesign, SEO / GEO" },
          { id: "new", label: "Un produs nou", hint: "De la zero la lansare" },
          { id: "improve", label: "Un produs existent", hint: "Îmbunătățire, scalare, bug-uri" },
          { id: "aiaudit", label: "O aplicație făcută cu AI", hint: "Verificare cod, securitate, scalare" },
          { id: "ai", label: "AI sau automatizare", hint: "Modele, agenți, fluxuri" },
          { id: "unsure", label: "Încă nu știu", hint: "Aflăm împreună" },
        ],
      },
      platforms: {
        q: "Unde ar trebui să ruleze?",
        options: [
          { id: "web", label: "Web", hint: "Site-uri, aplicații, dashboard-uri" },
          { id: "mobile", label: "Mobil", hint: "iOS și Android" },
          { id: "ai", label: "AI", hint: "Modele ML și agenți" },
          { id: "automation", label: "Automatizare", hint: "Integrări, back office" },
        ],
      },
      budget: {
        q: "La ce buget te gândești?",
        options: [
          { id: "lt2", label: "Sub 2.000 €", hint: "" },
          { id: "2-10", label: "2.000 – 10.000 €", hint: "" },
          { id: "10-25", label: "10.000 – 25.000 €", hint: "" },
          { id: "25-50", label: "25.000 – 50.000 €", hint: "" },
          { id: "50plus", label: "Peste 50.000 €", hint: "" },
          { id: "unsure", label: "Încă nu știu", hint: "" },
        ],
      },
      timeline: {
        q: "Când ai nevoie de el?",
        options: [
          { id: "asap", label: "Cât mai repede", hint: "În maximum o lună" },
          { id: "1-3", label: "1 – 3 luni", hint: "" },
          { id: "3-6", label: "3 – 6 luni", hint: "" },
          { id: "flex", label: "Flexibil", hint: "Calitatea înaintea vitezei" },
        ],
      },
      description: {
        q: "Descrie-l în câteva propoziții.",
        placeholder: "Ce ar trebui să facă, pentru cine este și care e partea grea?",
        error: "Încă puțin: cel puțin 20 de caractere.",
      },
      name: { q: "Cum te numești?", placeholder: "Numele tău", error: "Ne-ar plăcea să știm cu cine vorbim." },
      email: {
        q: "Unde te putem contacta?",
        placeholder: "tu@companie.ro",
        error: "Nu pare a fi o adresă de email validă.",
      },
      review: { q: "Arată bine?" },
    },
    labels: {
      type: "Proiect",
      platforms: "Platforme",
      budget: "Buget",
      timeline: "Termen",
      description: "Descriere",
      name: "Nume",
      email: "Email",
    },
    selectOne: "Alege o variantă ca să continui.",
    selectSome: "Alege cel puțin o variantă.",
    success: {
      title: "Am primit. Mulțumim.",
      body: "Îți răspundem curând la {email}.",
      again: "Trimite altul",
    },
    orEmail: "Preferi emailul?",
  },
  team: {
    kicker: "04 · Echipa",
    titleA: "Oamenii din spatele",
    titleB: "produsului tău.",
    sub: "Fără intermediari. Oamenii cu care vorbești sunt oamenii care scriu codul.",
    flipHint: "Treci cu mouse-ul sau atinge un card",
    tapHint: "Atinge un card ca să-l întorci",
    flipBack: "Înapoi la card",
    bio: "Despre",
    placeholder: "Exemplu",
    seeAll: "Cunoaște echipa",
    members: [
      {
        name: "Vlad-Andrei Nistor",
        role: "Tech lead · Produs",
        achievement: "Bronz, Olimpiada Națională de Informatică",
        bio: "Tech lead la Feast, de la arhitectură la produsul de bază. A construit un agent vocal pe LiveKit + OpenAI care poartă apeluri telefonice reale și FTC Scorer Pro, publicată pe Google Play. Fondatorul Quantum Minds, un club de AI pentru elevi.",
      },
      {
        name: "David-Ioan Curcă",
        role: "Algoritmi și securitate",
        achievement: "Aur, Olimpiada Balcanică de Informatică pentru Juniori",
        bio: "Aur pentru România la JBOI 2023, aur și argint la Olimpiada Națională de Informatică, medalii la olimpiadele naționale de AI și securitate cibernetică. A construit Declarații Bulk pentru contabili și, împreună cu Vlad, platforma Feast.",
      },
    ],
  },
  teamPage: {
    kicker: "Echipa",
    titleA: "Medaliați care construiesc",
    titleB: "produse reale.",
    intro: "Mulți pot rezolva o problemă de concurs. Mai puțini pot transforma soluția într-un produs folosit zilnic. Ne antrenăm pentru prima și livrăm a doua.",
    diff: [
      { title: "Formați la concursuri", body: "Anii de olimpiade de informatică și AI ne-au învățat să găsim soluția eficientă, nu doar una care merge." },
      { title: "Construim produse", body: "Ne rulăm propriile produse, așa că știm ce urmează după lansare: suport, scalare și reparațiile pe care nu le-a planificat nimeni." },
      { title: "Aproape de cod", body: "Fără straturi de manageri de cont. Vorbești direct cu oamenii care îți construiesc produsul." },
    ],
    statsTitle: "În cifre",
    stats: { awards: "Premii în total", contests: "Concursuri", years: "Ani de experiență" },
    gridTitle: "Oamenii",
    togetherTitle: "Cum lucrăm împreună",
    together: [
      { title: "Problemele grele, în doi", body: "Tot ce e riscant se proiectează în pereche înainte să fie construit." },
      { title: "Fiecare schimbare e verificată", body: "Niciun cod nu ajunge în producție fără o a doua pereche de ochi." },
      { title: "Un responsabil pe proiect", body: "Știi mereu cine răspunde, iar el îți răspunde direct." },
      { title: "Rămânem după lansare", body: "Măsurăm, reparăm și scalăm sistemul pe măsură ce vin utilizatorii reali." },
    ],
    cta: "Lucrează cu noi",
  },
  faq: {
    kicker: "06 · Întrebări",
    title: "Întrebări frecvente",
    items: [
      { q: "Ce face AvaPro?", a: "AvaPro este o firmă de dezvoltare software din Craiova, fondată de olimpici la informatică. Facem site-uri de prezentare, optimizare SEO și GEO, design, aplicații web și mobile, agenți AI și software la comandă, pentru clienți din toată România." },
      { q: "Faceți și site-uri de prezentare simple?", a: "Da. Un site de prezentare rapid și modern, în română și engleză, optimizat pentru Google, este unul dintre cele mai frecvente proiecte ale noastre. Proiectele mici primesc aceeași atenție ca cele mai mari." },
      { q: "Ce este GEO și de ce contează?", a: "GEO (Generative Engine Optimisation) înseamnă optimizarea site-ului astfel încât afacerea ta să apară în răspunsurile asistenților AI, precum ChatGPT, Gemini sau Perplexity. Structurăm conținutul, datele firmei și întrebările frecvente astfel încât aceste sisteme să te găsească și să te citeze corect." },
      { q: "Puteți verifica o aplicație pe care am făcut-o cu AI?", a: "Da. Verificăm software creat cu unelte precum Cursor, Lovable, Bolt, v0 sau ChatGPT: analizăm codul, testăm securitatea, rezolvăm bug-urile și o pregătim să scaleze, ca să o poți pune în fața utilizatorilor reali fără griji." },
      { q: "Cât costă un site sau o aplicație?", a: "Depinde de numărul de pagini, de conținut și de funcționalități. După un apel scurt primești o estimare scrisă, ca să știi costul înainte să înceapă lucrul." },
      { q: "Cât durează realizarea?", a: "Un site de prezentare durează de obicei de la câteva zile la câteva săptămâni. O aplicație web sau mobilă, ori o platformă mai mare, durează câteva luni. Primești un termen împreună cu estimarea." },
      { q: "Lucrați doar cu firme din Craiova?", a: "Nu. Suntem în Craiova și lucrăm cu clienți din toată România, online sau față în față, în română sau în engleză." },
      { q: "Cine lucrează efectiv la proiectul meu?", a: "Echipa fondatoare: Vlad-Andrei Nistor și David-Ioan Curcă, medaliați la olimpiadele naționale și internaționale de informatică. Vorbești direct cu ei, fără intermediari." },
    ],
  },
  contactTeaser: {
    kicker: "07 · Începe un proiect",
    titleA: "Produs mare sau site mic?",
    titleB: "Hai să vorbim.",
    sub: "Spune-ne de ce ai nevoie. Vorbești direct cu oamenii care l-ar construi și îți răspundem în 24 de ore.",
    cta: "Începe un proiect",
    call: "Sună-ne",
    reply: "Răspuns în 24h",
  },
  contactPage: {
    kicker: "Contact",
    titleA: "Spune-ne care e",
    titleB: "partea grea.",
    sub: "Răspunde la șapte întrebări scurte sau scrie-ne direct. Oricum ar fi, îți răspunde cineva din echipă.",
    response: "Răspundem în 24h",
    channelsTitle: "Contactează-ne direct",
    channels: {
      email: { label: "Email", hint: "Cel mai bun pentru detalii" },
      phone: { label: "Telefon", hint: "În zilele lucrătoare, în program" },
    },
    missing: "Completează în site.ts",
    locationTitle: "Unde suntem",
    city: "Craiova, România",
    locationNote: "Suntem în Craiova. Ne întâlnim față în față sau online.",
    faqTitle: "Întrebări frecvente",
    faq: [
      { q: "Cât costă un proiect?", a: "Depinde de complexitate. După un apel scurt îți trimitem o estimare scrisă, ca să știi costul înainte să începem." },
      { q: "Lucrați și la proiecte mici?", a: "Da. Site-urile de prezentare, redesign-urile, SEO și GEO sunt o parte importantă din ce facem și primesc aceeași atenție ca proiectele noastre cele mai mari." },
      { q: "Cât durează?", a: "Un site de prezentare durează de obicei de la câteva zile la câteva săptămâni, platformele mai mari luni de zile. Primești un termen împreună cu estimarea." },
      { q: "Ce se întâmplă după ce trimit?", a: "Citim răspunsurile, îți scriem în 24 de ore și propunem un apel scurt ca să înțelegem bine problema." },
      { q: "Semnați un NDA?", a: "Da. Semnăm cu plăcere un NDA înainte să ne dai detaliile." },
    ],
  },
  mobileCta: "Începe un proiect",
  footer: {
    line: "Firmă de dezvoltare software din Craiova, fondată de olimpici la informatică.",
    top: "Înapoi sus",
    nav: "Navigare",
    contact: "Contact",
    rights: "Toate drepturile rezervate.",
    play: "Trece cursorul peste litere",
    legal: "Legal",
    terms: "Termeni și condiții",
    privacy: "Politica de confidențialitate",
    cookies: "Politica de cookies",
    sal: "Soluționarea alternativă a litigiilor (ANPC)",
    redress: "Soluționarea litigiilor în UE",
    company: "Date de identificare",
  },
  legal: {
    updated: "Ultima actualizare",
    other: "Alte documente",
    operator: "Operator",
    fields: { name: "Denumire", cui: "CUI", regCom: "Nr. Reg. Com.", address: "Sediu", email: "Email" },
    missing: "completează în site.ts › COMPANY",
  },
  cookieNotice: {
    text: "Fără cookies de urmărire. Reținem doar limba aleasă.",
    ok: "Am înțeles",
    more: "Politica de cookies",
  },
};

export const DICTS = { en, ro };
export type Lang = keyof typeof DICTS;


type Ctx = { lang: Lang; t: Dict; setLang: (l: Lang) => void };
const LangContext = createContext<Ctx | null>(null);

const subscribe = () => () => {};

/** Romanian unless the visitor picked English. Matches the pre-rendered HTML, so nothing flips on load. */
function initialLang(): Lang {
  if (typeof window === "undefined") return "ro";
  try {
    const saved = localStorage.getItem("avapro-lang");
    if (saved === "en" || saved === "ro") return saved;
  } catch {
    /* storage blocked */
  }
  return "ro";
}

export function LangProvider({ children, initial }: { children: ReactNode; initial?: Lang }) {
  // The first render must match the pre-rendered (Romanian) HTML; a saved
  // English choice is applied right after.
  const [chosen, setLang] = useState<Lang | null>(initial ?? null);
  const saved = useSyncExternalStore(subscribe, initialLang, () => "ro" as Lang);
  const lang = chosen ?? saved;
  useEffect(() => {
    document.documentElement.lang = lang;
    if (chosen) localStorage.setItem("avapro-lang", chosen);
  }, [lang, chosen]);
  return <LangContext.Provider value={{ lang, t: DICTS[lang], setLang }}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang outside LangProvider");
  return ctx;
}
