import { FileText, Send, UserCheck, Award, CheckCircle } from "lucide-react";

const steps = [
  { icon: FileText, title: "Documentação", description: "Envie seus documentos acadêmicos e profissionais" },
  { icon: Send, title: "Inscrição", description: "Preencha o formulário de inscrição online" },
  { icon: UserCheck, title: "Entrevista", description: "Participe de entrevista com o comitê acadêmico" },
  { icon: Award, title: "Aprovação", description: "Receba sua carta de admissão ao programa" },
  { icon: CheckCircle, title: "Matrícula", description: "Confirme sua matrícula e inicie o programa" },
];

export default function AdmissionSection() {
  return (
    <section className="py-20 md:py-28 border-t border-border bg-surface/50">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold header-text mb-4">
            Processo Seletivo
          </h2>
          <div className="h-1 w-20 gradient-gold rounded-full mx-auto mt-4" />
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {steps.map((step, i) => (
              <div key={step.title} className="text-center">
                <div className="inline-flex rounded-full bg-gold/10 p-4 mb-4">
                  <step.icon size={24} className="text-gold" />
                </div>
                <div className="text-gold text-xs font-semibold mb-1">Passo {i + 1}</div>
                <h3 className="font-semibold text-primary text-sm mb-1">{step.title}</h3>
                <p className="text-muted text-xs leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
