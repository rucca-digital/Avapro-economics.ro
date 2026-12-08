/*
  Facts about AvaPro that aren't translated: contact channels, team photos
  and links, stats. Fill in the empty strings / nulls with real values.
  Anything left empty is shown as a dashed "to fill in" slot in `npm run dev`
  and left out of the production build, so nothing broken ever ships.
*/

export const SHOW_PLACEHOLDERS = import.meta.env.DEV;

export const CONTACT = {
  email: "hello@feastapp.ro",
  /** International format for display, e.g. "+40 712 345 678". */
  phone: "+40 773 851 782",
  city: "Craiova",
  /** For the globe pin. */
  coords: { lat: 44.3302, lon: 23.7949 },
};

/** tel: link from a display number. */
export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

export type Member = {
  id: string;
  /** Put photos in /public/people/ and reference them as "/people/name.jpg" (square, at least 600×600). */
  photo: string | null;
  linkedin: string | null;
  github: string | null;
  codeforces: string | null;
  /** True until a real person replaces the slot. Shows a "placeholder" tag. */
  placeholder: boolean;
};

// One entry per person. Text (name, role, achievement, bio) lives in i18n.tsx › team.members, same order.
export const TEAM: Member[] = [
  { id: "vlad", photo: null, linkedin: null, github: "https://github.com/Nistor-VladAndrei", codeforces: null, placeholder: false },
  { id: "david", photo: null, linkedin: null, github: null, codeforces: "https://codeforces.com/profile/divad", placeholder: false },
];

export const TEAM_STATS = {
  awards: 18, // 14 national + 4 international medals
  contests: 100, // "100+"
  /** Combined years of experience. Leave null to hide the counter. */
  years: null as number | null,
};

/*
  Legal identification of the business that runs the site. Required by
  Romanian law (Legea 365/2002, art. 5) on every commercial website and used
  in the Terms, Privacy and Cookie pages. Empty fields show as dashed slots
  in dev and are hidden in production — fill them in before going live.
*/
export const COMPANY = {
  /** e.g. "AVAPRO SOFTWARE S.R.L." */
  legalName: "AVAPRO ECONOMICS S.R.L.",
  /** CUI / CIF, e.g. "RO12345678" */
  cui: "46977420",
  /** Trade register number, e.g. "J16/1234/2026" */
  regCom: "J2022002801168 (J16/2801/2022)",
  /** Registered office */
  address: "",
  /** Contact address for privacy requests */
  email: CONTACT.email,
};

/** Date shown on the legal pages as "last updated". */
export const LEGAL_UPDATED = "2026-12-08";
