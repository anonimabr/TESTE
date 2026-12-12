import { Link } from "@tanstack/react-router";

import { contact } from "@/lib/site";
import { navLinks } from "./site-header";

export function SiteFooter() {
  return (
    <footer className="bg-navy-deep text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <p className="font-display text-2xl font-medium">Centro Acadêmico Evaristo da Veiga</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-primary-foreground/70">
            Representação estudantil da Faculdade de Direito da Universidade Federal Fluminense, em
            Niterói, desde 1924.
          </p>
        </div>
        <div>
          <p className="eyebrow text-sand">Navegue</p>
          <ul className="mt-4 space-y-2 text-sm">
            {navLinks.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="text-primary-foreground/80 hover:text-primary-foreground"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow text-sand">Fale com o CAEV</p>
          <ul className="mt-4 space-y-2 text-sm">
            {contact.email ? (
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="break-all text-primary-foreground/80 hover:text-primary-foreground"
                >
                  {contact.email}
                </a>
              </li>
            ) : null}
            <li>
              <a
                href={contact.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="text-primary-foreground/80 hover:text-primary-foreground"
              >
                {contact.instagramHandle}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10">
        <p className="mx-auto max-w-6xl px-5 py-5 text-xs text-primary-foreground/60">
          Feito pelo CAEV para estudantes de Direito da UFF.
        </p>
      </div>
    </footer>
  );
}
