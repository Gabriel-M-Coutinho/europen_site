import Image from "next/image";
import Link from "next/link";
import { getProfessors } from "../../../src/data/people";

export default function FacultyPreview() {
  const allProfessors = getProfessors();
  const previewProfessors = allProfessors.slice(0, 6);

  return (
    <section className="py-20 md:py-28 border-t border-border bg-surface/50">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold header-text mb-4">
            Corpo Docente
          </h2>
          <p className="text-secondary max-w-2xl mx-auto">
            Conheça nossos professores, magistrados, procuradores e pesquisadores
            de referência internacional.
          </p>
          <div className="h-1 w-20 gradient-gold rounded-full mx-auto mt-4" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {previewProfessors.map((prof) => (
            <Link
              key={prof.slug}
              href={`/corpo-docente/${prof.slug}`}
              className="group rounded-2xl border border-border bg-background p-6 hover:border-gold/30 transition-all duration-300"
            >
              <div className="flex items-center gap-4">
                {prof.photo ? (
                  <div className="relative w-16 h-16 rounded-full overflow-hidden shrink-0 border border-border">
                    <Image
                      src={prof.photo}
                      alt={prof.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div className="w-16 h-16 rounded-full bg-surface flex items-center justify-center shrink-0 border border-border">
                    <span className="text-xl font-bold text-gold">
                      {prof.name
                        .split(" ")
                        .slice(-1)
                        .join(" ")
                        .charAt(0)}
                    </span>
                  </div>
                )}
                <div className="min-w-0">
                  <h3 className="font-semibold text-primary group-hover:text-gold transition-colors truncate">
                    {prof.name}
                  </h3>
                  <p className="text-secondary text-sm truncate">{prof.role}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/corpo-docente"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-border text-secondary hover:bg-surface-hover hover:text-primary transition-all duration-200"
          >
            Ver todos os professores
          </Link>
        </div>
      </div>
    </section>
  );
}
