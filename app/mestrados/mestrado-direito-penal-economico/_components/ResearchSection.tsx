import { FileText, BookOpen, Users } from "lucide-react";

export default function ResearchSection() {
  return (
    <section className="py-20 md:py-28 border-t border-border bg-surface/50">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold header-text mb-4">
            Produção Científica
          </h2>
          <div className="h-1 w-20 gradient-gold rounded-full mx-auto mt-4" />
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="rounded-2xl border border-border bg-background p-8">
            <div className="inline-flex rounded-xl bg-gold/10 p-3 mb-4">
              <FileText size={24} className="text-gold" />
            </div>
            <h3 className="font-semibold text-primary mb-2">Artigos Científicos</h3>
            <p className="text-secondary text-sm leading-relaxed">
              Publicação de artigos em revistas científicas indexadas, contribuindo
              para o avanço do conhecimento em Direito Penal Econômico.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-background p-8">
            <div className="inline-flex rounded-xl bg-gold/10 p-3 mb-4">
              <BookOpen size={24} className="text-gold" />
            </div>
            <h3 className="font-semibold text-primary mb-2">Dissertação</h3>
            <p className="text-secondary text-sm leading-relaxed">
              Elaboração de dissertação de mestrado com orientação de professores
              de referência internacional.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-background p-8">
            <div className="inline-flex rounded-xl bg-gold/10 p-3 mb-4">
              <Users size={24} className="text-gold" />
            </div>
            <h3 className="font-semibold text-primary mb-2">Conselho Editorial</h3>
            <p className="text-secondary text-sm leading-relaxed">
              Participação em comitês editoriais e revisão de artigos para
              publicações científicas internacionais.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
