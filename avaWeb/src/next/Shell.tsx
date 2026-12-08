/* eslint-disable react-refresh/only-export-components -- page entry helper, not hot-reloaded */
import { StrictMode, useEffect, type ComponentType, type ReactNode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";

import "./styles.css";
import { Footer } from "./components/Footer";
import { MobileCTA, Nav } from "./components/Nav";
import { CookieNotice } from "./components/Legal";
import { Cursor } from "./components/ui";
import { LangProvider, useLang, type Dict } from "./i18n";
import { refreshScroll, startSmoothScroll, useHashScroll } from "./lib/motion";

/* Everything every page shares: smooth scroll, nav, footer, sticky mobile CTA. */
export function Shell({ children, title }: { children: ReactNode; title: (t: Dict) => string }) {
  const { lang, t } = useLang();

  useEffect(() => startSmoothScroll(), []);
  useHashScroll();

  useEffect(() => {
    document.title = title(t);
    // Copy length changes with the language: re-measure pins and triggers.
    const id = requestAnimationFrame(refreshScroll);
    return () => cancelAnimationFrame(id);
  }, [lang, t, title]);

  useEffect(() => {
    void document.fonts?.ready.then(refreshScroll);
  }, []);

  return (
    <>
      <a
        href="#main"
        className="fixed top-3 left-3 z-[90] -translate-y-24 rounded-full bg-signal px-4 py-3 text-sm font-medium text-void focus:translate-y-0"
      >
        {t.nav.skip}
      </a>
      <Nav />
      <main id="main">{children}</main>
      <Footer />
      <MobileCTA />
      <div className="grain" aria-hidden />
      <CookieNotice />
      <Cursor />
    </>
  );
}

export function mount(Page: ComponentType, title: (t: Dict) => string) {
  const root = document.getElementById("root")!;
  const app = (
    <StrictMode>
      <LangProvider>
        <Shell title={title}>
          <Page />
        </Shell>
      </LangProvider>
    </StrictMode>
  );
  // Production pages arrive pre-rendered: take over that HTML instead of
  // redrawing it. The dev server sends an empty root, so it renders from scratch.
  if (root.firstElementChild) hydrateRoot(root, app);
  else createRoot(root).render(app);
}
