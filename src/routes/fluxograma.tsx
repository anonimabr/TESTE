import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import fluxograma from "@/assets/fluxograma-direito-uff.png.asset.json";
import { PageHero } from "@/components/page-hero";

const TITLE = "Fluxograma do curso de Direito | CAEV UFF";
const DESCRIPTION =
  "Fluxograma do curso de Direito da UFF Niterói: as disciplinas de cada período para você planejar sua grade.";

export const Route = createFileRoute("/fluxograma")({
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
  component: FluxogramaPage,
});

const workload = [
  { hours: "3120h", label: "Disciplinas obrigatórias" },
  { hours: "270h", label: "Disciplinas optativas" },
  { hours: "90h", label: "Disciplinas eletivas" },
  { hours: "220h", label: "Atividades complementares" },
  { hours: "370h", label: "Atividades extensionistas" },
];

const tips = [
  {
    title: "Leia período por período",
    text: "Cada coluna do fluxograma mostra as disciplinas recomendadas para um período do curso.",
  },
  {
    title: "Atenção aos pré-requisitos",
    text: "Algumas disciplinas só podem ser cursadas depois de outras. Confira antes de montar a grade.",
  },
  {
    title: "Nem tudo é disciplina",
    text: "Além das matérias, o curso exige horas complementares e de extensão. Veja os regulamentos.",
  },
];

function FluxogramaPage() {
  return (
    <>
      <PageHero
        eyebrow="Para calouros"
        title="Fluxograma do curso"
        description="O mapa do curso de Direito: o que se estuda em cada período e a ordem recomendada das disciplinas."
      />
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-20">
        <a
          href={fluxograma.url}
          target="_blank"
          rel="noreferrer"
          className="block overflow-x-auto rounded-lg border border-border bg-card p-3 md:p-5"
          aria-label="Abrir o fluxograma em tamanho real"
        >
          <img
            src={fluxograma.url}
            alt="Fluxograma do Currículo 7.01.006 do curso de Direito da UFF Niterói, com as disciplinas do 1º ao 10º período"
            width={1491}
            height={1055}
            fetchPriority="high"
            className="h-auto w-full min-w-[820px]"
          />
        </a>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground">
            Currículo 7.01.006, atualizado em 1º/2020. No celular, arraste para os lados ou abra em
            tamanho real.
          </p>
          <a
            href={fluxograma.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-11 items-center gap-2 rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-navy-soft"
          >
            Abrir em tamanho real
            <ArrowUpRight className="size-4" />
          </a>
        </div>

        <h2 className="mt-14 text-3xl font-medium">Carga horária do curso</h2>
        <dl className="mt-6 grid border-t border-l border-border sm:grid-cols-2 lg:grid-cols-5">
          {workload.map((item) => (
            <div key={item.label} className="border-r border-b border-border bg-card p-5">
              <dd className="font-display text-3xl text-primary">{item.hours}</dd>
              <dt className="mt-1 text-sm text-muted-foreground">{item.label}</dt>
            </div>
          ))}
        </dl>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {tips.map((tip, index) => (
            <div key={tip.title} className="border-t-2 border-primary pt-5">
              <p className="font-display text-xl text-accent">0{index + 1}</p>
              <h2 className="mt-2 text-xl font-medium">{tip.title}</h2>
              <p className="mt-2 leading-relaxed text-muted-foreground">{tip.text}</p>
            </div>
          ))}
        </div>

        <Link
          to="/regulamentos"
          className="mt-12 inline-flex h-12 items-center rounded-md bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-navy-soft"
        >
          Ver regulamentos de horas
        </Link>
      </section>
    </>
  );
}
