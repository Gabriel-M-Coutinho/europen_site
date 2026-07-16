import { MapPin, Calendar } from "lucide-react";

const editions = [
  {
    edition: "1ª Edição",
    location: "Porto, Portugal",
    date: "Julho de 2026",
  },
  {
    edition: "2ª Edição",
    location: "Florença, Itália",
    date: "30/09 a 04/10/2026",
  },
  {
    edition: "3ª Edição",
    location: "Rio de Janeiro, Brasil",
    date: "21 e 22 de Outubro de 2026",
  },
  {
    edition: "4ª Edição",
    location: "Barcelona, Espanha",
    date: "2027",
  },
];

export default function ForumPreview() {
  return (
    <section className="py-20 md:py-28 border-t border-border">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold header-text mb-4">
            Fórum Internacional
          </h2>
          <p className="text-secondary max-w-2xl mx-auto mb-4">
            O conhecimento também acontece fora da sala de aula.
          </p>
          <p className="text-secondary max-w-3xl mx-auto">
            O Fórum Internacional de Direito Penal Econômico reúne professores,
            pesquisadores e profissionais do Direito para debater os principais
            desafios contemporâneos da criminalidade econômica em um ambiente de
            alto nível acadêmico e networking internacional.
          </p>
          <div className="h-1 w-20 gradient-gold rounded-full mx-auto mt-4" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {editions.map((edition) => (
            <div
              key={edition.edition}
              className="rounded-2xl border border-border bg-surface p-6 hover:border-gold/30 transition-colors duration-300"
            >
              <div className="inline-flex rounded-xl bg-gold/10 p-3 mb-4">
                <Calendar size={20} className="text-gold" />
              </div>
              <h3 className="font-semibold text-primary mb-2">
                {edition.edition}
              </h3>
              <div className="flex items-center gap-2 text-secondary text-sm mb-1">
                <MapPin size={14} className="text-gold shrink-0" />
                <span>{edition.location}</span>
              </div>
              <p className="text-muted text-sm">{edition.date}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
