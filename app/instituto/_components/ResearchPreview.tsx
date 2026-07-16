import { journals } from "../../../src/data/journals";
import { BookOpen } from "lucide-react";

export default function ResearchPreview() {
  return (
    <section className="py-20 md:py-28 border-t border-border bg-surface/50">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold header-text mb-4">
            Pesquisa Científica
          </h2>
          <p className="text-secondary max-w-2xl mx-auto">
            Revistas científicas, artigos e publicações que contribuem para o
            avanço do conhecimento.
          </p>
          <div className="h-1 w-20 gradient-gold rounded-full mx-auto mt-4" />
        </div>

        <div className="grid sm:grid-cols-2 gap-6 mb-10">
          {journals.map((journal) => (
            <div
              key={journal.slug}
              className="rounded-2xl border border-border bg-background p-8 hover:border-gold/30 transition-colors duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="inline-flex rounded-xl bg-gold/10 p-3 shrink-0">
                  <BookOpen size={24} className="text-gold" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-primary mb-2">
                    {journal.name}
                  </h3>
                  <p className="text-secondary text-sm leading-relaxed">
                    {journal.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
