import { CheckCircle } from "lucide-react";

const profiles = [
  "Advogados criminalistas e especialistas em Direito Penal",
  "Promotores de Justiça e Procuradores",
  "Juízes e Magistrados",
  "Delegados de Polícia",
  "Professores e pesquisadores da área jurídica",
  "Profissionais que desejam atuar em Direito Penal Econômico Internacional",
];

export default function WhoForSection() {
  return (
    <section className="py-20 md:py-28 border-t border-border">
      <div className="section-container">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold header-text mb-6">
            Para quem é este programa?
          </h2>
          <p className="text-secondary leading-relaxed mb-8">
            O Mestrado é destinado a profissionais do Direito que buscam
            especialização de alto nível em Direito Penal Econômico com
            perspectiva internacional.
          </p>

          <div className="grid sm:grid-cols-2 gap-4">
            {profiles.map((profile) => (
              <div
                key={profile}
                className="flex items-start gap-3 rounded-xl border border-border bg-surface p-4"
              >
                <CheckCircle size={20} className="text-gold shrink-0 mt-0.5" />
                <span className="text-secondary text-sm">{profile}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
