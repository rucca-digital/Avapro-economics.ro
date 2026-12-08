# AvaPro: "The Optimal Path"

| Page | URL | Entry |
| --- | --- | --- |
| Home | `/` | `index.html` → `main.tsx` → `pages/Home.tsx` |
| Team | `/team/` | `team/index.html` → `team.tsx` → `pages/TeamPage.tsx` |
| Contact | `/contact/` | `contact/index.html` → `contact.tsx` → `pages/ContactPage.tsx` |
| Terms / Privacy / Cookies | `/terms/`, `/privacy/`, `/cookies/` | `<page>/index.html` → `<page>.tsx` → `pages/LegalPages.tsx`; texts in `legal.ts` |
| Previous site | `/old.html` | `old.html` → `src/main.tsx` |

`npm run dev`, then open http://localhost:5173/. `npm run build` builds every page into `dist/`, then pre-renders each one to Romanian HTML (`src/next/prerender.tsx` + `scripts/prerender.mjs`): title, description, canonical, Open Graph, schema.org JSON-LD (company, team, FAQ, projects), plus `llms.txt` and `sitemap.xml`. That is what Google and AI assistants read, so keep copy changes in `i18n.tsx` and rebuild. `npm run deploy` publishes `dist/` with gh-pages.

## Where to change things

| What | Where |
| --- | --- |
| All copy, EN + RO | `i18n.tsx` (RO must match EN's shape; TypeScript enforces it). Romanian is the default language. |
| Page titles and search descriptions | `meta` and `seo` in `i18n.tsx` |
| Home FAQ (also published as FAQPage data) | `faq` in `i18n.tsx` |
| Crawler rules | `public/robots.txt` (AI crawlers allowed; `old.html` excluded) |
| Email, phone, WhatsApp, Calendly, city | `CONTACT` in `site.ts` (a phone number also adds "Call us" buttons) |
| Company legal details (name, CUI, Reg. Com., address) | `COMPANY` in `site.ts`, shown in the footer and on the legal pages. **Required before launch.** |
| Team photos, LinkedIn, GitHub | `TEAM` in `site.ts` |
| Team names, roles, achievements, bios | `team.members` in `i18n.tsx` (same order as `TEAM`) |
| Team stats (awards, contests, years) | `TEAM_STATS` in `site.ts` (`years: null` hides that counter) |
| Form submission | `submitLead()` at the top of `components/ContactForm.tsx` |
| Services (websites, design, SEO, GEO, apps, AI…) | `services` in `i18n.tsx`, icons in `components/Services.tsx` |
| Projects (copy, stack, links) | `work.projects` in `i18n.tsx`: add an entry and the gallery, carousel and dialog pick it up |
| Project images and drawn mocks | `CardFront` in `components/ProjectVisuals.tsx` (one `case` per project id) |
| Hero graph (shortest-path animation) | `lib/hero-scene.ts` (2D canvas, no WebGL) |
| Custom cursor | `Cursor` in `components/ui.tsx` (rendered once in `Shell.tsx`) |
| Contact globe | `lib/globe-scene.ts` (2D canvas) |
| ANPC SAL pictogram | `public/legal/anpc-sal.png` (official file from anpc.ro/sal) |

Empty values in `site.ts` show as dashed "to fill in" slots in `npm run dev` and are left out of production builds.

## Swapping in real assets

- **Team photos:** put square photos (at least 600×600) in `public/people/`, then set `photo: "/people/name.jpg"` in `TEAM`, and set `placeholder: false` once the slot is a real person.
- **Erasmus / Voice Agent screenshots:** 1200×750 (16:10), to replace `ErasmusMock` / `VoiceMock` in `ProjectVisuals.tsx`.
- **Declarații Bulk:** the card uses the screenshot from algoritmus.ro/declaratii-bulk (`assets/work/declaratii-bulk.png`).
- **FTC Scorer Pro screenshot:** 16:10. The current image is a Play Store strip, so it's letterboxed.
- **Testimonials / client logos:** add them to `components/Work.tsx` or the closing CTA; there is no separate proof section any more.
- **Social preview:** an OG image (1200×630) and `og:*` tags in each page's HTML.

## Motion rules

One signature animation per section. Nothing moves behind text, and nothing loops faster than 6s. Section headers get a single CSS-3D entrance. No WebGL: the hero graph and the contact globe are drawn on a 2D canvas, lazy-loaded, paused off-screen, 30fps on phones and dpr 1 on low-end devices. Phones use native scrolling (Lenis only on desktop); grain and backdrop blur are desktop-only. Scroll entrances are CSS transitions (`useReveal` + `[data-reveal]`), scrubbed motion uses `scrub: true` (no extra lag), the mobile carousel turn is a CSS scroll-driven animation, and phone scrolling never runs JS per frame. Section spacing is `py-12 md:py-24`, and there are no "scroll to next section" buttons.
