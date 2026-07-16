import { Globe, GraduationCap, BookOpen, Users } from "lucide-react";

const pillars = [
  {
    icon: Globe,
    title: "Internacionalização",
    description:
      "Programas desenvolvidos em cooperação acadêmica internacional, conectando Brasil e Europa.",
  },
  {
    icon: GraduationCap,
    title: "Excelência Acadêmica",
    description:
      "Corpo docente composto por professores, magistrados, procuradores e pesquisadores reconhecidos internacionalmente.",
  },
  {
    icon: BookOpen,
    title: "Produção Científica",
    description:
      "Revistas científicas, pesquisa, orientação e desenvolvimento acadêmico.",
  },
  {
    icon: Users,
    title: "Networking",
    description:
      "Integração entre profissionais de diferentes países e instituições.",
  },
];

export default function PillarsSection() {
  return (
    <section className="py-20 md:py-28 border-t border-border">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold header-text mb-4">
            Uma instituição construída sobre quatro pilares
          </h2>
          <div className="h-1 w-20 gradient-gold rounded-full mx-auto mt-4" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-2xl border border-border bg-surface p-8 text-center hover:border-gold/30 transition-colors duration-300"
            >
              <div className="inline-flex rounded-xl bg-gold/10 p-4 mb-5">
                <pillar.icon size={28} className="text-gold" />
              </div>
              <h3 className="text-lg font-semibold text-primary mb-3">
                {pillar.title}
              </h3>
              <p className="text-secondary leading-relaxed text-sm">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
