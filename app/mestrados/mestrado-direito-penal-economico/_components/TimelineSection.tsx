import { BookOpen, FileText, GraduationCap } from "lucide-react";

const steps = [
  {
    icon: BookOpen,
    title: "Módulos Teóricos",
    description: "15 módulos abrangendo Teoria Geral do DPE, Crimes Econômicos, Processo Penal e mais.",
  },
  {
    icon: FileText,
    title: "Pesquisa e Dissertação",
    description: "Metodologia da pesquisa científica e elaboração da dissertação de mestrado.",
  },
  {
    icon: GraduationCap,
    title: "Titulação",
    description: "Diploma de Mestrado Internacional com reconhecimento na União Europeia.",
  },
];

export default function TimelineSection() {
  return (
    <section className="py-20 md:py-28 border-t border-border">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold header-text mb-4">
            Estrutura do Programa
          </h2>
          <div className="h-1 w-20 gradient-gold rounded-full mx-auto mt-4" />
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <div key={step.title} className="text-center">
                <div className="inline-flex rounded-full bg-gold/10 p-4 mb-4">
                  <step.icon size={28} className="text-gold" />
                </div>
                <div className="text-gold text-sm font-semibold mb-2">
                  Passo {i + 1}
                </div>
                <h3 className="text-lg font-semibold text-primary mb-2">{step.title}</h3>
                <p className="text-secondary text-sm leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
