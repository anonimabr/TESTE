import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Instagram, Mail, MessageCircle } from "lucide-react";

import { PageHero } from "@/components/page-hero";
import { contact, mailtoUrl } from "@/lib/site";

const TITLE = "Contato e grupo do CAEV | Direito UFF";
const DESCRIPTION =
  "Entre no grupo do Centro Acadêmico Evaristo da Veiga: fale com o CAEV por WhatsApp, e-mail ou Instagram.";

export const Route = createFileRoute("/contato")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContatoPage,
});

const cardClass =
  "group flex min-h-64 flex-col rounded-lg border border-border bg-card p-7 transition-colors";
const liveCardClass = `${cardClass} hover:border-primary hover:bg-primary hover:text-primary-foreground`;

function ContatoPage() {
  return (
    <>
      <PageHero
        eyebrow="Fale com a gente"
        title="Entre no grupo do CAEV"
        description="Escolha o caminho mais fácil para você. Um clique abre a conversa, e a gente coloca você no grupo do centro acadêmico."
      />
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-20">
        <div className="grid gap-5 md:grid-cols-3">
          {contact.adminWhatsappUrl ? (
            <a
              href={contact.adminWhatsappUrl}
              target="_blank"
              rel="noreferrer"
              className={liveCardClass}
            >
              <MessageCircle className="size-8 text-accent group-hover:text-sand" />
              <h2 className="mt-auto pt-8 text-2xl font-medium">WhatsApp</h2>
              <p className="mt-2 text-sm text-muted-foreground group-hover:text-primary-foreground/75">
                Fale com o administrador e peça para entrar no grupo.
              </p>
              <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold">
                Abrir conversa <ArrowUpRight className="size-4" />
              </span>
            </a>
          ) : (
            <div className={`${cardClass} border-dashed`}>
              <MessageCircle className="size-8 text-accent" />
              <h2 className="mt-auto pt-8 text-2xl font-medium">WhatsApp</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                O contato do administrador do grupo será publicado aqui em breve. Enquanto isso,
                fale com a gente pelo Instagram.
              </p>
            </div>
          )}

          {contact.email ? (
            <a href={mailtoUrl} className={liveCardClass}>
              <Mail className="size-8 text-accent group-hover:text-sand" />
              <h2 className="mt-auto pt-8 text-2xl font-medium">E-mail</h2>
              <p className="mt-2 text-sm break-all text-muted-foreground group-hover:text-primary-foreground/75">
                {contact.email}
              </p>
              <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold">
                Enviar e-mail <ArrowUpRight className="size-4" />
              </span>
            </a>
          ) : (
            <div className={`${cardClass} border-dashed`}>
              <Mail className="size-8 text-accent" />
              <h2 className="mt-auto pt-8 text-2xl font-medium">E-mail</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                O e-mail do CAEV será publicado aqui em breve.
              </p>
            </div>
          )}

          <a href={contact.instagramUrl} target="_blank" rel="noreferrer" className={liveCardClass}>
            <Instagram className="size-8 text-accent group-hover:text-sand" />
            <h2 className="mt-auto pt-8 text-2xl font-medium">Instagram</h2>
            <p className="mt-2 text-sm text-muted-foreground group-hover:text-primary-foreground/75">
              {contact.instagramHandle}
            </p>
            <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold">
              Abrir perfil <ArrowUpRight className="size-4" />
            </span>
          </a>
        </div>

        <p className="mt-8 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Ao escrever, conte seu nome e período. Assim fica mais rápido colocar você no grupo certo.
        </p>
      </section>
    </>
  );
}
