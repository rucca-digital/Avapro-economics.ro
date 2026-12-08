import type { Lang } from "./i18n";

/*
  Legal pages: Terms, Privacy, Cookies, in Romanian and English.
  Written for what this site actually does today:
  - no cookies, no analytics, no ads, no third-party scripts or fonts;
  - localStorage keeps two things: the language choice and the cookie-notice dismissal;
  - the contact form / email are the only ways personal data reaches us.
  If any of that changes (analytics, a CRM, a form backend), update these texts.
  Have them reviewed by a lawyer before relying on them.
*/

export type LegalKey = "terms" | "privacy" | "cookies";
export type LegalDoc = { title: string; intro: string; sections: { h: string; p: string[] }[] };
type Ctx = { operator: string; email: string; site: string };

export const SITE = "avaproeconomics.com";
export const LEGAL_LINKS: { key: LegalKey; href: string }[] = [
  { key: "terms", href: "/terms/" },
  { key: "privacy", href: "/privacy/" },
  { key: "cookies", href: "/cookies/" },
];

export const SAL = "https://anpc.ro/sal";
export const REDRESS = "https://consumer-redress.ec.europa.eu/dispute-resolution-bodies";

export function legalDoc(key: LegalKey, lang: Lang, c: Ctx): LegalDoc {
  return (lang === "ro" ? RO : EN)[key](c);
}

const EN: Record<LegalKey, (c: Ctx) => LegalDoc> = {
  terms: ({ operator, email, site }) => ({
    title: "Terms of service",
    intro: `These terms govern your use of ${site} (the "Site"), run by ${operator} ("we", "us"). By using the Site you accept them. If you don't, please don't use the Site.`,
    sections: [
      {
        h: "1. Who we are",
        p: [`The Site is operated by ${operator}. Our identification details (registered office, trade register number, tax ID) are listed at the bottom of this page and in the footer of every page. You can reach us at ${email}.`],
      },
      {
        h: "2. What the Site is for",
        p: [
          "The Site presents our software development services and our own products. It is informational. No contract is concluded and nothing is sold through the Site.",
          "Any project we take on is governed by a separate written agreement that sets out scope, price, timeline and responsibilities. Sending the contact form or an email is an inquiry, not an order, and does not oblige either side.",
        ],
      },
      {
        h: "3. Intellectual property",
        p: [
          "The Site's content (text, design, code, graphics, the AvaPro name and logo) belongs to us or is used with permission, and is protected by Romanian and EU copyright and trademark law (including Law no. 8/1996). You may view it and share links to it. You may not copy, republish or use it commercially without our written consent.",
          "Product names, screenshots and marks of third parties (for example Google Play, ANAF or our clients' products) belong to their owners and appear only to describe work we have done.",
        ],
      },
      {
        h: "4. Acceptable use",
        p: ["Don't use the Site in a way that breaks the law, harms other users, or tries to gain unauthorised access to the Site or the systems behind it, including automated scraping or load testing without our consent."],
      },
      {
        h: "5. Accuracy and liability",
        p: [
          "We keep the Site accurate and up to date, but its content is provided \"as is\" and may change without notice. Descriptions of projects and results are informative and are not an offer or a guarantee of a specific outcome for your project.",
          "To the extent the law allows, we are not liable for indirect losses resulting from the use of the Site or from temporary unavailability. Nothing in these terms limits liability that cannot be limited by law, or your statutory rights as a consumer.",
        ],
      },
      {
        h: "6. Links to other sites",
        p: ["The Site links to external sites (for example live products, app stores, GitHub). We don't control them and aren't responsible for their content or privacy practices."],
      },
      {
        h: "7. Personal data and cookies",
        p: ["How we handle personal data is described in the Privacy policy. The Site does not use cookies; details are in the Cookie policy."],
      },
      {
        h: "8. Complaints and disputes",
        p: [
          `If something goes wrong, write to us first at ${email}. We reply within 24 hours on working days and try to settle any issue amicably.`,
          `Consumers may also contact the National Authority for Consumer Protection (ANPC) and use alternative dispute resolution (SAL): ${SAL}. The EU's online dispute resolution platform closed on 20 July 2025; the list of dispute resolution bodies in the EU is available at ${REDRESS}.`,
          "These terms are governed by Romanian law. Disputes that cannot be settled amicably go to the competent courts in Romania, without affecting any mandatory rights consumers have under the law of their country of residence.",
        ],
      },
      {
        h: "9. Changes",
        p: ["We may update these terms. The date at the top shows the latest version, which applies from the moment it is published on the Site."],
      },
    ],
  }),

  privacy: ({ operator, email, site }) => ({
    title: "Privacy policy",
    intro: `This policy explains what personal data ${operator} ("we") collects through ${site}, why, and what rights you have under the EU General Data Protection Regulation (GDPR, Regulation (EU) 2016/679) and Romanian law.`,
    sections: [
      {
        h: "1. Controller",
        p: [`The data controller is ${operator}, identified at the bottom of this page. For anything related to your data, write to ${email}.`],
      },
      {
        h: "2. What we collect",
        p: [
          "Contact form: the type of project, platforms, budget range, timeline and description you choose to give us, plus your name and email address.",
          "Emails and calls: whatever you include when you contact us directly (name, email or phone number, message).",
          "Technical data: like any website, our hosting provider processes your IP address and basic browser information in server logs, to deliver the pages and keep them secure. We don't use these logs to identify or profile you.",
          "We don't use analytics, advertising, tracking pixels or social media plugins, and we don't buy or sell personal data.",
        ],
      },
      {
        h: "3. Why, and on what legal basis",
        p: [
          "To answer your inquiry and prepare an offer at your request: Art. 6(1)(b) GDPR (steps prior to entering into a contract).",
          "To answer general questions, keep a record of our correspondence and keep the Site secure: Art. 6(1)(f) GDPR (our legitimate interest).",
          "To meet legal obligations (for example accounting records, if we end up working together): Art. 6(1)(c) GDPR.",
        ],
      },
      {
        h: "4. How long we keep it",
        p: [
          "Inquiries that don't lead to a project are deleted within 12 months of our last exchange.",
          "If we work together, project correspondence is kept for the duration of the contract and afterwards for as long as the law requires (for example, financial and accounting documents under Law no. 82/1991).",
          "Server logs are kept by the hosting provider for a short period, as needed for security.",
        ],
      },
      {
        h: "5. Who sees it",
        p: [
          "Only the AvaPro team members who handle your request. We use service providers for hosting and email, who process data on our behalf under data processing agreements.",
          "We don't intentionally transfer your data outside the European Economic Area. Where a provider does, the transfer relies on safeguards recognised by the GDPR, such as an adequacy decision or the European Commission's Standard Contractual Clauses.",
          "We disclose data to authorities only when the law requires it.",
        ],
      },
      {
        h: "6. Your rights",
        p: [
          "You have the right to access your data, to have it corrected or deleted, to restrict or object to its processing, and to data portability (Art. 15–21 GDPR). Where processing is based on consent, you can withdraw it at any time.",
          `To exercise these rights, email ${email}. We answer within one month.`,
          "You also have the right to lodge a complaint with the Romanian data protection authority, ANSPDCP (www.dataprotection.ro), B-dul G-ral. Gheorghe Magheru 28-30, Bucharest.",
        ],
      },
      {
        h: "7. Security",
        p: ["The Site is served over HTTPS. Access to inquiries is limited to the people who need it, using accounts protected by strong authentication."],
      },
      {
        h: "8. Children",
        p: ["The Site is aimed at businesses and adults. We don't knowingly collect data from children under 16."],
      },
      {
        h: "9. Changes",
        p: ["We'll update this policy if what we collect or how we use it changes. The date at the top shows the current version."],
      },
    ],
  }),

  cookies: ({ operator, site }) => ({
    title: "Cookie policy",
    intro: `${site} does not use cookies. This page explains the little it does store on your device, and why no consent banner is needed for it.`,
    sections: [
      {
        h: "1. Cookies",
        p: [`${operator} does not set any cookies: no analytics, no advertising, no social media or tracking cookies. The Site loads no third-party scripts, fonts or embeds, so third parties don't set cookies through it either.`],
      },
      {
        h: "2. What we store on your device",
        p: [
          "The Site uses your browser's local storage for two strictly functional items, which never leave your device and aren't used to identify you:",
          "• avapro-lang: the language you chose (English or Romanian), so the Site opens in it next time.",
          "• avapro-cookie-notice: that you have closed the notice about this policy, so it doesn't appear again.",
          "These are necessary to provide a feature you asked for, so under Art. 4(5) of Law no. 506/2004 (the ePrivacy rules) they don't require consent.",
        ],
      },
      {
        h: "3. How to remove it",
        p: ["You can delete this data at any time by clearing the site data for this website in your browser's settings. The Site will keep working; it will simply open in the default language."],
      },
      {
        h: "4. External sites",
        p: ["Links to other sites (live products, app stores, GitHub) take you to pages with their own cookie policies, which we don't control."],
      },
      {
        h: "5. Changes",
        p: ["If we ever add cookies or analytics, we'll update this policy and ask for your consent before setting anything that isn't strictly necessary."],
      },
    ],
  }),
};

const RO: Record<LegalKey, (c: Ctx) => LegalDoc> = {
  terms: ({ operator, email, site }) => ({
    title: "Termeni și condiții",
    intro: `Acești termeni reglementează utilizarea site-ului ${site} („Site-ul”), administrat de ${operator} („noi”). Folosind Site-ul, îi accepți. Dacă nu ești de acord, te rugăm să nu folosești Site-ul.`,
    sections: [
      {
        h: "1. Cine suntem",
        p: [`Site-ul este administrat de ${operator}. Datele noastre de identificare (sediu, număr de înregistrare la Registrul Comerțului, CUI) sunt afișate la finalul acestei pagini și în subsolul fiecărei pagini. Ne poți scrie la ${email}.`],
      },
      {
        h: "2. Scopul Site-ului",
        p: [
          "Site-ul prezintă serviciile noastre de dezvoltare software și produsele proprii. Are caracter informativ. Prin Site nu se încheie contracte și nu se vând produse sau servicii.",
          "Orice proiect este reglementat printr-un contract scris separat, care stabilește obiectul, prețul, termenele și responsabilitățile. Trimiterea formularului de contact sau a unui email reprezintă o solicitare de informații, nu o comandă, și nu obligă nicio parte.",
        ],
      },
      {
        h: "3. Proprietate intelectuală",
        p: [
          "Conținutul Site-ului (texte, design, cod, grafică, denumirea și logo-ul AvaPro) ne aparține sau este folosit cu acord și este protejat de legislația română și europeană privind dreptul de autor și mărcile (inclusiv Legea nr. 8/1996). Îl poți vizualiza și poți distribui link-uri către el. Nu îl poți copia, republica sau folosi în scop comercial fără acordul nostru scris.",
          "Denumirile, capturile de ecran și mărcile terților (de exemplu Google Play, ANAF sau produsele clienților noștri) aparțin titularilor lor și apar doar pentru a descrie lucrările realizate de noi.",
        ],
      },
      {
        h: "4. Utilizare permisă",
        p: ["Nu folosi Site-ul într-un mod care încalcă legea, afectează alți utilizatori sau încearcă să obțină acces neautorizat la Site ori la sistemele din spatele lui, inclusiv prin extragere automată de date sau teste de încărcare fără acordul nostru."],
      },
      {
        h: "5. Acuratețe și răspundere",
        p: [
          "Ne străduim ca informațiile de pe Site să fie corecte și actuale, însă conținutul este oferit „ca atare” și se poate modifica fără notificare. Descrierile proiectelor și ale rezultatelor au caracter informativ și nu reprezintă o ofertă sau o garanție a unui anumit rezultat pentru proiectul tău.",
          "În limitele permise de lege, nu răspundem pentru prejudicii indirecte cauzate de utilizarea Site-ului sau de indisponibilitatea temporară a acestuia. Nimic din acești termeni nu limitează răspunderea care nu poate fi limitată prin lege și nici drepturile tale legale de consumator.",
        ],
      },
      {
        h: "6. Link-uri către alte site-uri",
        p: ["Site-ul conține link-uri către site-uri externe (de exemplu produse live, magazine de aplicații, GitHub). Nu le controlăm și nu răspundem pentru conținutul sau practicile lor de confidențialitate."],
      },
      {
        h: "7. Date personale și cookies",
        p: ["Modul în care prelucrăm datele personale este descris în Politica de confidențialitate. Site-ul nu folosește cookies; detaliile sunt în Politica de cookies."],
      },
      {
        h: "8. Reclamații și litigii",
        p: [
          `Dacă ceva nu este în regulă, scrie-ne mai întâi la ${email}. Răspundem în 24 de ore în zilele lucrătoare și încercăm să rezolvăm orice problemă pe cale amiabilă.`,
          `Consumatorii se pot adresa și Autorității Naționale pentru Protecția Consumatorilor (ANPC) și pot folosi procedura de soluționare alternativă a litigiilor (SAL): ${SAL}. Platforma europeană de soluționare online a litigiilor (SOL) a fost închisă la 20 iulie 2025; lista organismelor de soluționare a litigiilor din UE este disponibilă la ${REDRESS}.`,
          "Acești termeni sunt guvernați de legea română. Litigiile care nu pot fi soluționate amiabil sunt de competența instanțelor din România, fără a afecta drepturile imperative ale consumatorilor conferite de legea statului lor de reședință.",
        ],
      },
      {
        h: "9. Modificări",
        p: ["Putem actualiza acești termeni. Data din partea de sus arată versiunea în vigoare, aplicabilă din momentul publicării pe Site."],
      },
    ],
  }),

  privacy: ({ operator, email, site }) => ({
    title: "Politica de confidențialitate",
    intro: `Această politică explică ce date personale colectează ${operator} („noi”) prin ${site}, de ce, și ce drepturi ai conform Regulamentului general privind protecția datelor (GDPR, Regulamentul (UE) 2016/679) și legislației române.`,
    sections: [
      {
        h: "1. Operatorul",
        p: [`Operatorul de date este ${operator}, identificat la finalul acestei pagini. Pentru orice întrebare legată de datele tale, scrie-ne la ${email}.`],
      },
      {
        h: "2. Ce date colectăm",
        p: [
          "Formularul de contact: tipul proiectului, platformele, intervalul de buget, termenul și descrierea pe care alegi să ni le dai, plus numele și adresa de email.",
          "Email și telefon: informațiile pe care le incluzi când ne contactezi direct (nume, email sau număr de telefon, mesaj).",
          "Date tehnice: ca orice site, furnizorul nostru de găzduire prelucrează adresa IP și informații de bază despre browser în jurnalele serverului, pentru a livra paginile și a le păstra în siguranță. Nu folosim aceste jurnale pentru a te identifica sau a-ți crea un profil.",
          "Nu folosim instrumente de analiză, publicitate, pixeli de urmărire sau plugin-uri de social media și nu cumpărăm sau vindem date personale.",
        ],
      },
      {
        h: "3. Scopuri și temei legal",
        p: [
          "Pentru a răspunde solicitării tale și a pregăti o ofertă la cererea ta: art. 6 alin. (1) lit. b) GDPR (demersuri înainte de încheierea unui contract).",
          "Pentru a răspunde întrebărilor generale, a păstra evidența corespondenței și a asigura securitatea Site-ului: art. 6 alin. (1) lit. f) GDPR (interesul nostru legitim).",
          "Pentru îndeplinirea obligațiilor legale (de exemplu evidențe contabile, dacă ajungem să colaborăm): art. 6 alin. (1) lit. c) GDPR.",
        ],
      },
      {
        h: "4. Cât timp le păstrăm",
        p: [
          "Solicitările care nu duc la un proiect sunt șterse în cel mult 12 luni de la ultimul nostru schimb de mesaje.",
          "Dacă lucrăm împreună, corespondența proiectului se păstrează pe durata contractului și ulterior cât timp o cere legea (de exemplu documentele financiar-contabile, conform Legii nr. 82/1991).",
          "Jurnalele serverului sunt păstrate de furnizorul de găzduire o perioadă scurtă, cât este necesar pentru securitate.",
        ],
      },
      {
        h: "5. Cine are acces",
        p: [
          "Doar membrii echipei AvaPro care se ocupă de solicitarea ta. Folosim furnizori de servicii pentru găzduire și email, care prelucrează date în numele nostru, pe baza unor acorduri de prelucrare a datelor.",
          "Nu transferăm intenționat datele tale în afara Spațiului Economic European. Acolo unde un furnizor face acest lucru, transferul se bazează pe garanțiile recunoscute de GDPR, precum o decizie de adecvare sau clauzele contractuale standard ale Comisiei Europene.",
          "Divulgăm date autorităților doar când legea ne obligă.",
        ],
      },
      {
        h: "6. Drepturile tale",
        p: [
          "Ai dreptul de acces la date, de rectificare sau ștergere, de restricționare a prelucrării, de opoziție și dreptul la portabilitatea datelor (art. 15–21 GDPR). Acolo unde prelucrarea se bazează pe consimțământ, îl poți retrage oricând.",
          `Pentru a-ți exercita aceste drepturi, scrie-ne la ${email}. Răspundem în cel mult o lună.`,
          "Ai și dreptul de a depune o plângere la Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal (ANSPDCP, www.dataprotection.ro), B-dul G-ral. Gheorghe Magheru 28-30, București.",
        ],
      },
      {
        h: "7. Securitate",
        p: ["Site-ul este servit prin HTTPS. Accesul la solicitări este limitat la persoanele care au nevoie de ele, prin conturi protejate cu autentificare puternică."],
      },
      {
        h: "8. Minori",
        p: ["Site-ul se adresează companiilor și persoanelor adulte. Nu colectăm în mod intenționat date de la copii sub 16 ani."],
      },
      {
        h: "9. Modificări",
        p: ["Vom actualiza această politică dacă se schimbă ce date colectăm sau cum le folosim. Data din partea de sus arată versiunea în vigoare."],
      },
    ],
  }),

  cookies: ({ operator, site }) => ({
    title: "Politica de cookies",
    intro: `${site} nu folosește cookies. Această pagină explică puținul pe care îl stocăm pe dispozitivul tău și de ce nu este necesar consimțământul pentru asta.`,
    sections: [
      {
        h: "1. Cookies",
        p: [`${operator} nu plasează niciun cookie: fără cookies de analiză, publicitate, social media sau urmărire. Site-ul nu încarcă scripturi, fonturi sau conținut de la terți, deci nici terții nu plasează cookies prin intermediul lui.`],
      },
      {
        h: "2. Ce stocăm pe dispozitivul tău",
        p: [
          "Site-ul folosește spațiul de stocare local (localStorage) al browserului pentru două elemente strict funcționale, care nu părăsesc dispozitivul tău și nu sunt folosite pentru a te identifica:",
          "• avapro-lang: limba aleasă (română sau engleză), ca Site-ul să se deschidă în ea data viitoare.",
          "• avapro-cookie-notice: faptul că ai închis notificarea despre această politică, ca să nu mai apară.",
          "Acestea sunt necesare pentru a furniza o funcție pe care ai cerut-o, deci, conform art. 4 alin. (5) din Legea nr. 506/2004, nu necesită consimțământ.",
        ],
      },
      {
        h: "3. Cum le ștergi",
        p: ["Poți șterge oricând aceste date din setările browserului, eliminând datele salvate pentru acest site. Site-ul va funcționa în continuare; se va deschide doar în limba implicită."],
      },
      {
        h: "4. Site-uri externe",
        p: ["Link-urile către alte site-uri (produse live, magazine de aplicații, GitHub) te duc pe pagini cu propriile politici de cookies, pe care nu le controlăm."],
      },
      {
        h: "5. Modificări",
        p: ["Dacă vom adăuga vreodată cookies sau instrumente de analiză, vom actualiza această politică și îți vom cere consimțământul înainte de a plasa orice nu este strict necesar."],
      },
    ],
  }),
};
