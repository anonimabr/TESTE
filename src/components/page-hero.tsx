type PageHeroProps = { eyebrow: string; title: string; description: string };

export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="bg-columns">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <p className="eyebrow text-sand">{eyebrow}</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-medium text-balance md:text-5xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-primary-foreground/80">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
