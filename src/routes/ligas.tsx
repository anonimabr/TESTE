import { createFileRoute, Link } from "@tanstack/react-router";
import { Landmark } from "lucide-react";

import { PageHero } from "@/components/page-hero";
import { ligas } from "@/lib/site";

const TITLE = "Ligas acadêmicas do Direito UFF | CAEV";
const DESCRIPTION =
  "Conheça as ligas acadêmicas da Faculdade de Direito da UFF Niterói e encontre a sua área de interesse.";

export const Route = createFileRoute("/ligas")({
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
  component: LigasPage,
});

const PENDING_TILES = ["a", "b", "c", "d", "e", "f"];

function LigasPage() {
  return (
    <>
      <PageHero
        eyebrow="Vida acadêmica"
        title="Ligas acadêmicas"
        description="As ligas são grupos de estudantes que se aprofundam em uma área do Direito com estudos, eventos e projetos. É um dos melhores jeitos de descobrir do que você gosta."
      />
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-20">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ligas.map((liga) => (
            <article
              key={liga.name}
              className="overflow-hidden rounded-lg border border-border bg-card"
            >
              <div className="flex aspect-square items-center justify-center bg-secondary">
                {liga.imageUrl ? (
                  <img
                    src={liga.imageUrl}
                    alt={`Logo da ${liga.name}`}
                    loading="lazy"
                    className="size-full object-cover"
                  />
                ) : (
                  <Landmark className="size-12 text-primary/40" />
                )}
              </div>
              <div className="p-5">
                <h2 className="text-xl font-medium">{liga.name}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{liga.area}</p>
              </div>
            </article>
          ))}
          {ligas.length === 0
            ? PENDING_TILES.map((key) => (
                <div
                  key={key}
                  className="flex aspect-square flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed border-border bg-card text-center"
                >
                  <Landmark className="size-10 text-primary/35" />
                  <p className="font-display text-lg text-muted-foreground">Liga em breve</p>
                </div>
              ))
            : null}
        </div>

        <div className="mt-10 border-l-2 border-accent bg-secondary px-6 py-5">
          <p className="leading-relaxed">
            Esta página está sendo completada aos poucos. Faz parte de uma liga que ainda não
            aparece aqui?{" "}
            <Link to="/contato" className="font-semibold text-primary underline underline-offset-4">
              Fale com o CAEV
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
