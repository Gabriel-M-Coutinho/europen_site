import { Award, Globe, FileCheck } from "lucide-react";

export default function TitulationSection() {
  return (
    <section className="py-20 md:py-28 border-t border-border bg-surface/50">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold header-text mb-4">
            Titulação
          </h2>
          <div className="h-1 w-20 gradient-gold rounded-full mx-auto mt-4" />
        </div>

        <div className="max-w-3xl mx-auto grid sm:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="inline-flex rounded-full bg-gold/10 p-4 mb-4">
              <Award size={28} className="text-gold" />
            </div>
            <h3 className="font-semibold text-primary mb-2">Diploma</h3>
            <p className="text-secondary text-sm">Mestrado Internacional</p>
          </div>
          <div className="text-center">
            <div className="inline-flex rounded-full bg-gold/10 p-4 mb-4">
              <Globe size={28} className="text-gold" />
            </div>
            <h3 className="font-semibold text-primary mb-2">Reconhecimento</h3>
            <p className="text-secondary text-sm">União Europeia (ECTS)</p>
          </div>
          <div className="text-center">
            <div className="inline-flex rounded-full bg-gold/10 p-4 mb-4">
              <FileCheck size={28} className="text-gold" />
            </div>
            <h3 className="font-semibold text-primary mb-2">120 ECTS</h3>
            <p className="text-secondary text-sm">Créditos europeus</p>
          </div>
        </div>
      </div>
    </section>
  );
}
