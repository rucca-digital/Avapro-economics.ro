import * as React from "react";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS } from "@/lib/site-data";
import { ButtonLink, Container, Logo } from "./ui";

export function Header() {
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper">
      <Container className="flex h-18 items-center justify-between gap-4">
        <a href="#top" aria-label="AvaPro, back to top" onClick={() => setOpen(false)}>
          <Logo />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} className="rounded-full px-4 py-2 text-sm font-medium transition-colors hover:bg-line">
              {item.label}
            </a>
          ))}
        </nav>

        <ButtonLink href="#contact" className="hidden min-h-10 px-5 text-sm md:inline-flex">
          Start a project
        </ButtonLink>

        <button
          type="button"
          className="grid size-11 place-items-center rounded-full border-2 border-ink md:hidden"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </Container>

      {open && (
        <nav aria-label="Mobile" className="border-t border-line md:hidden">
          <Container className="flex flex-col py-3">
            {[...NAV_ITEMS, { label: "Start a project", href: "#contact" }].map((item) => (
              <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="py-3 text-lg font-semibold">
                {item.label}
              </a>
            ))}
          </Container>
        </nav>
      )}
    </header>
  );
}
