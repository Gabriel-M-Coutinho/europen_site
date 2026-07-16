import { Check } from "lucide-react";

const skills = [
  "Análise crítica de casos complexos de criminalidade econômica",
  "Elaboração de estratégias de defesa em DPE",
  "Compreensão doDireito Penal Econômico comparado (Brasil-Europa)",
  "Gestão de compliance e programas de integridade",
  "Recuperação de ativos e confisco de vantagens criminosas",
  "Cooperação judicial internacional em matéria penal",
  "Pesquisa científica e elaboração de dissertação",
  "Atuação em Organizações Criminosas e Lavagem de Dinheiro",
];

export default function SkillsSection() {
  return (
    <section className="py-20 md:py-28 border-t border-border bg-surface/50">
      <div className="section-container">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold header-text mb-6">
            O que você vai desenvolver
          </h2>
          <p className="text-secondary leading-relaxed mb-8">
            Competências essenciais para atuação em Direito Penal Econômico
            contemporâneo.
          </p>

          <div className="grid sm:grid-cols-2 gap-3">
            {skills.map((skill) => (
              <div
                key={skill}
                className="flex items-start gap-3 rounded-xl border border-border bg-background p-4"
              >
                <Check size={18} className="text-gold shrink-0 mt-0.5" />
                <span className="text-secondary text-sm">{skill}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
