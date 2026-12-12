import { Link, linkOptions } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import logo from "@/assets/caev-logo.png.asset.json";

export const navLinks = linkOptions([
  { to: "/fluxograma", label: "Fluxograma" },
  { to: "/regulamentos", label: "Regulamentos" },
  { to: "/ligas", label: "Ligas acadêmicas" },
  { to: "/contato", label: "Contato" },
]);

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-primary-foreground/10 bg-primary text-primary-foreground">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <Link to="/" className="flex min-w-0 items-center gap-3" onClick={() => setOpen(false)}>
          <img
            src={logo.url}
            alt="Logo do CAEV"
            width={40}
            height={40}
            className="size-10 shrink-0 rounded-full"
          />
          <span className="min-w-0">
            <span className="block font-display text-lg leading-none font-semibold">CAEV</span>
            <span className="block truncate text-xs text-primary-foreground/70">
              Direito UFF · Niterói
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Principal">
          {navLinks.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-md px-3 py-2 text-sm font-medium text-primary-foreground/80 transition-colors hover:text-primary-foreground"
              activeProps={{
                className: "text-primary-foreground underline underline-offset-8 decoration-sand",
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="inline-flex size-10 items-center justify-center rounded-md md:hidden"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open ? (
        <nav
          className="border-t border-primary-foreground/10 px-5 py-3 md:hidden"
          aria-label="Menu"
        >
          {navLinks.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setOpen(false)}
              className="block py-3 text-base font-medium text-primary-foreground/85"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
