import { GraduationCap } from "lucide-react";

export default function ScholarshipsSection() {
  return (
    <section className="py-20 md:py-28 border-t border-border bg-surface/50">
      <div className="section-container">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold header-text mb-6">
            Bolsas de Estudo
          </h2>
          <p className="text-secondary leading-relaxed mb-8">
            O European Institute oferece bolsas de estudo para estudantes
            qualificados. As informações sobre bolsas serão disponibilizadas
            em breve.
          </p>
          <div className="inline-flex rounded-xl border border-border bg-background p-6">
            <GraduationCap size={32} className="text-gold mr-4" />
            <div className="text-left">
              <p className="text-primary font-semibold">Em breve</p>
              <p className="text-secondary text-sm">
                Informações sobre bolsas de estudo disponíveis
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
