import { Monitor, Users, BookOpen, Globe, FileText, Award, Lightbulb, Video } from "lucide-react";

const methods = [
  { icon: Monitor, title: "Aulas ao Vivo", description: "Aulas ministradas por professores de referência internacional" },
  { icon: Video, title: "Aulas Grabadas", description: "Conteúdo disponível para revisão a qualquer momento" },
  { icon: Users, title: "Tutorias", description: "Acompanhamento individualizado do progresso acadêmico" },
  { icon: BookOpen, title: "Material Didático", description: "Bibliografia e materiais de apoio de alto nível" },
  { icon: FileText, title: "Trabalhos Práticos", description: "Estudos de caso e análises de jurisprudência" },
  { icon: Globe, title: "Experiências Presenciais", description: "Módulos imersivos na Europa e no Brasil" },
  { icon: Award, title: "Certificação", description: "Diploma com reconhecimento europeu (ECTS)" },
  { icon: Lightbulb, title: "Networking", description: "Contato direto com professores e colegas internacionais" },
];

export default function MethodologySection() {
  return (
    <section className="py-20 md:py-28 border-t border-border bg-surface/50">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold header-text mb-4">
            Metodologia
          </h2>
          <p className="text-secondary max-w-2xl mx-auto">
            Uma abordagem pedagógica que combina teoria, prática e experiência
            internacional.
          </p>
          <div className="h-1 w-20 gradient-gold rounded-full mx-auto mt-4" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {methods.map((method) => (
            <div
              key={method.title}
              className="rounded-2xl border border-border bg-background p-6 hover:border-gold/30 transition-colors duration-300"
            >
              <div className="inline-flex rounded-xl bg-gold/10 p-3 mb-4">
                <method.icon size={22} className="text-gold" />
              </div>
              <h3 className="font-semibold text-primary mb-2">{method.title}</h3>
              <p className="text-secondary text-sm leading-relaxed">{method.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
