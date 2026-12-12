import { createFileRoute, Link, linkOptions } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import logo from "@/assets/caev-logo.png.asset.json";

const TITLE = "CAEV — Centro Acadêmico Evaristo da Veiga | Direito UFF Niterói";
const DESCRIPTION =
  "O guia do CAEV para calouros e estudantes de Direito da UFF: fluxograma do curso, regulamentos de horas complementares e extensão, ligas acadêmicas e contato.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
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
  component: Index,
});

const sections = linkOptions([
  {
    to: "/fluxograma",
    numeral: "I",
    label: "Fluxograma do curso",
    text: "Veja as disciplinas de cada período e planeje sua grade.",
  },
  {
    to: "/regulamentos",
    numeral: "II",
    label: "Regulamentos",
    text: "Horas complementares e extensão, explicadas e com o documento oficial.",
  },
  {
    to: "/ligas",
    numeral: "III",
    label: "Ligas acadêmicas",
    text: "Conheça as ligas da faculdade e encontre a sua área.",
  },
  {
    to: "/contato",
    numeral: "IV",
    label: "Contato",
    text: "Entre no grupo do CAEV por WhatsApp ou e-mail.",
  },
]);

function Index() {
  return (
    <>
      <section className="bg-primary text-primary-foreground">
        <div className="bg-columns">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-[1.3fr_1fr] md:py-24">
            <div>
              <p className="eyebrow text-sand">Centro Acadêmico Evaristo da Veiga</p>
              <h1 className="mt-5 text-4xl leading-[1.05] font-medium text-balance sm:text-5xl md:text-6xl">
                O essencial do Direito UFF, reunido em um só lugar.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-primary-foreground/80">
                Um guia feito pelo CAEV para quem está chegando e para quem já está no curso:
                fluxograma, regulamentos, ligas acadêmicas e um caminho direto para falar com a
                gente.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link
                  to="/fluxograma"
                  className="inline-flex h-12 items-center gap-2 rounded-md bg-primary-foreground px-6 text-sm font-semibold text-primary transition-colors hover:bg-sand"
                >
                  Sou calouro, por onde começo?
                  <ArrowRight className="size-4" />
                </Link>
                <Link
                  to="/contato"
                  className="inline-flex h-12 items-center rounded-md border border-primary-foreground/30 px-6 text-sm font-semibold transition-colors hover:border-primary-foreground"
                >
                  Entrar no grupo do CAEV
                </Link>
              </div>
            </div>
            <div className="flex justify-center md:justify-end">
              <img
                src={logo.url}
                alt="Logo do CAEV: fachada com colunas dentro de um círculo branco"
                width={482}
                height={482}
                fetchPriority="high"
                className="aspect-square w-56 rounded-full ring-1 ring-primary-foreground/20 sm:w-72 md:w-full md:max-w-sm"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <p className="eyebrow text-accent">Comece por aqui</p>
        <h2 className="mt-3 max-w-2xl text-3xl font-medium md:text-4xl">
          Quatro caminhos para se localizar no curso
        </h2>
        <div className="mt-10 grid border-t border-l border-border sm:grid-cols-2 lg:grid-cols-4">
          {sections.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="group flex min-h-56 flex-col border-r border-b border-border bg-card p-6 transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              <span className="font-display text-3xl text-accent group-hover:text-sand">
                {item.numeral}
              </span>
              <span className="mt-auto pt-8">
                <span className="flex items-center justify-between gap-2 font-display text-xl font-medium">
                  {item.label}
                  <ArrowUpRight className="size-5 shrink-0" />
                </span>
                <span className="mt-2 block text-sm leading-relaxed text-muted-foreground group-hover:text-primary-foreground/75">
                  {item.text}
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-secondary">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[1fr_1.4fr] md:py-24">
          <div>
            <p className="eyebrow text-accent">Por que este site existe</p>
            <h2 className="mt-3 text-3xl font-medium text-balance md:text-4xl">
              Porque ninguém deveria se perder nas informações básicas do curso.
            </h2>
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-foreground/85">
            <p>
              Quem entra na faculdade ouve falar de fluxograma, horas complementares e extensão já
              na primeira semana, mas nem sempre sabe onde encontrar cada coisa. As respostas
              costumam estar espalhadas entre grupos, documentos e conversas de corredor.
            </p>
            <p>
              Este site foi criado pelo CAEV para facilitar a vida de calouros e de estudantes
              regulares: aqui ficam, em um só endereço, as informações fundamentais do curso de
              Direito da UFF em Niterói.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[1.4fr_1fr] md:py-24">
        <div>
          <p className="eyebrow text-accent">Sobre o CAEV</p>
          <h2 className="mt-3 text-3xl font-medium md:text-4xl">
            A voz dos estudantes de Direito da UFF desde 1924
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-foreground/85">
            O Centro Acadêmico Evaristo da Veiga foi fundado em 12 de maio de 1924 e leva o nome do
            jornalista, poeta e político Evaristo da Veiga. Eleito a cada ano pelos próprios
            estudantes, o CAEV representa o corpo discente na faculdade, recebe os calouros e
            organiza eventos acadêmicos e culturais.
          </p>
        </div>
        <div className="flex flex-col justify-between gap-6 border-l-2 border-accent pl-6">
          <p className="font-display text-2xl leading-snug">
            Tem uma dúvida que não está aqui? Fale direto com a gente.
          </p>
          <Link
            to="/contato"
            className="inline-flex h-12 w-fit items-center gap-2 rounded-md bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-navy-soft"
          >
            Ir para contato
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
