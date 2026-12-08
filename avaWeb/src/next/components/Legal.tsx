import { useEffect, useState } from "react";

import { useLang } from "../i18n";
import { LEGAL_LINKS, legalDoc, SITE, type LegalKey } from "../legal";
import { COMPANY, LEGAL_UPDATED, SHOW_PLACEHOLDERS } from "../site";


/* Company identification (Law 365/2002). Empty fields: dashed in dev, hidden in production. */
export function CompanyDetails({ compact = false }: { compact?: boolean }) {
  const { t } = useLang();
  const f = t.legal.fields;
  const rows = [
    { label: f.name, value: COMPANY.legalName },
    { label: f.cui, value: COMPANY.cui },
    { label: f.regCom, value: COMPANY.regCom },
    // The footer leaves out the registered office; the legal pages show it.
    ...(compact ? [] : [{ label: f.address, value: COMPANY.address }, { label: f.email, value: COMPANY.email }]),
  ].filter((r) => r.value || SHOW_PLACEHOLDERS);
  if (!rows.length) return null;

  if (compact)
    return (
      <p className="flex flex-wrap gap-x-4 gap-y-1">
        {rows.map((r) => (
          <span key={r.label} className={r.value ? "" : "rounded border border-dashed border-fog/40 px-1.5 opacity-70"}>
            {r.label}: {r.value || t.legal.missing}
          </span>
        ))}
      </p>
    );

  return (
    <dl className="grid gap-x-8 gap-y-3 rounded-2xl border border-edge p-5 sm:grid-cols-[auto_1fr] md:p-6">
      {rows.map((r) => (
        <div key={r.label} className="contents">
          <dt className="kicker text-[10px] sm:pt-1">{r.label}</dt>
          <dd className={r.value ? "text-bone/90" : "w-fit rounded border border-dashed border-fog/40 px-2 text-fog"}>{r.value || t.legal.missing}</dd>
        </div>
      ))}
    </dl>
  );
}

/* One legal document. Plain, readable, no motion. */
export function LegalPage({ doc }: { doc: LegalKey }) {
  const { t, lang } = useLang();
  const d = legalDoc(doc, lang, { operator: COMPANY.legalName || "AvaPro", email: COMPANY.email, site: SITE });
  const date = new Date(LEGAL_UPDATED).toLocaleDateString(lang === "ro" ? "ro-RO" : "en-GB", { day: "numeric", month: "long", year: "numeric" });

  return (
    <article className="container-x pt-28 pb-16 md:pt-36 md:pb-24" aria-labelledby="legal-title">
      <div className="max-w-3xl">
        <p className="kicker mb-4">{t.footer.legal}</p>
        <h1 id="legal-title" className="text-[clamp(2.25rem,7vw,4rem)] leading-[1.02] font-medium">
          {d.title}
        </h1>
        <p className="mt-4 font-mono text-xs text-fog">
          {t.legal.updated}: {date}
        </p>
        <p className="mt-8 text-lg leading-relaxed text-bone/90">{d.intro}</p>

        {d.sections.map((s) => (
          <section key={s.h} className="mt-10">
            <h2 className="text-xl font-medium tracking-tight md:text-2xl">{s.h}</h2>
            {s.p.map((para) => (
              <p key={para} className="mt-3 leading-relaxed text-fog [overflow-wrap:anywhere]">
                {para}
              </p>
            ))}
          </section>
        ))}

        <section className="mt-12">
          <h2 className="kicker mb-4">{t.legal.operator}</h2>
          <CompanyDetails />
        </section>

        <nav className="mt-12 border-t border-edge pt-6" aria-label={t.legal.other}>
          <p className="kicker mb-2">{t.legal.other}</p>
          <ul className="flex flex-wrap gap-x-6">
            {LEGAL_LINKS.filter((l) => l.key !== doc).map((l) => (
              <li key={l.key}>
                <a href={l.href} className="inline-flex min-h-11 items-center text-bone/85 underline decoration-edge underline-offset-4 hover:decoration-signal">
                  {t.footer[l.key]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </article>
  );
}

/*
  Small notice, not a consent wall: the site sets no cookies, so there is
  nothing to accept. It says so once, links the policy, and remembers that
  it was closed. Sits above the sticky mobile CTA.
*/
const NOTICE_KEY = "avapro-cookie-notice";

export function CookieNotice() {
  const { t } = useLang();
  const [show, setShow] = useState(false);

  useEffect(() => {
    let seen = true;
    try {
      seen = localStorage.getItem(NOTICE_KEY) === "1";
    } catch {
      /* storage blocked: don't nag */
    }
    if (seen) return;
    // Wait until the page has settled, so it never competes with first paint.
    const id = window.setTimeout(() => setShow(true), 1800);
    return () => window.clearTimeout(id);
  }, []);

  if (!show) return null;
  const close = () => {
    try {
      localStorage.setItem(NOTICE_KEY, "1");
    } catch {
      /* ignore */
    }
    setShow(false);
  };

  return (
    <div
      role="region"
      aria-label={t.footer.cookies}
      className="fixed inset-x-3 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] z-[44] mx-auto flex max-w-md animate-[notice-in_.5s_var(--ease-out-expo)_both] items-center gap-3 rounded-2xl border border-edge bg-raise py-2.5 pr-2.5 pl-4 text-xs shadow-[0_20px_60px_-15px_rgb(0_0_0/0.9)] lg:bottom-5 lg:left-5 lg:mx-0 lg:text-sm"
    >
      <p className="flex-1 leading-relaxed text-bone/85">
        {t.cookieNotice.text}{" "}
        <a href="/cookies/" className="text-signal underline underline-offset-2">
          {t.cookieNotice.more}
        </a>
      </p>
      <button type="button" onClick={close} className="h-11 shrink-0 rounded-full bg-bone px-4 text-sm font-medium text-void active:scale-[0.97]">
        {t.cookieNotice.ok}
      </button>
    </div>
  );
}
