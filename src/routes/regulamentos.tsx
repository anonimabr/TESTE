import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";

import { PageHero } from "@/components/page-hero";
import { officialRegulationsUrl, regulations } from "@/lib/site";

const TITLE = "Regulamentos de horas complementares e extensão | CAEV UFF";
const DESCRIPTION =
  "Regulamentos de Atividades Complementares e de Extensão do curso de Direito da UFF Niterói, com resumo e link para o documento oficial.";

export const Route = createFileRoute("/regulamentos")({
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
  component: RegulamentosPage,
});

function RegulamentosPage() {
  return (
    <>
      <PageHero
        eyebrow="Regras do curso"
        title="Regulamentos"
        description="Além das disciplinas, a graduação exige horas complementares e de extensão. Aqui estão os regulamentos oficiais da Faculdade de Direito."
      />
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-20">
        <div className="grid gap-6 md:grid-cols-2">
          {regulations.map((item) => (
            <article
              key={item.id}
              className="flex flex-col rounded-lg border border-border bg-card p-7 md:p-9"
            >
              <p className="eyebrow text-accent">{item.reference}</p>
              <h2 className="mt-3 text-3xl font-medium">{item.title}</h2>
              <p className="mt-4 leading-relaxed text-foreground/85">{item.summary}</p>
              <ul className="mt-6 space-y-3">
                {item.highlights.map((point) => (
                  <li key={point} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 text-sm">
                    <Check className="mt-0.5 size-4 text-accent" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <a
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex h-12 w-fit items-center gap-2 rounded-md bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-navy-soft"
              >
                {item.linkLabel}
                <ArrowUpRight className="size-4" />
              </a>
            </article>
          ))}
        </div>

        <div className="mt-10 border-l-2 border-accent bg-secondary px-6 py-5">
          <p className="leading-relaxed">
            Em caso de dúvida, vale sempre o texto oficial. Todos os regulamentos atualizados estão
            na{" "}
            <a
              href={officialRegulationsUrl}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-primary underline underline-offset-4"
            >
              página da Faculdade de Direito
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
