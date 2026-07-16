import Image from "next/image";
import Link from "next/link";
import { getProfessorsByProgram } from "@/src/data/people";

export default function FacultySection() {
  const professors = getProfessorsByProgram("direito");

  return (
    <section className="py-20 md:py-28 border-t border-border bg-surface/50">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold header-text mb-4">
            Corpo Docente
          </h2>
          <p className="text-secondary max-w-2xl mx-auto">
            Professores de referência internacional em Direito Penal Econômico.
          </p>
          <div className="h-1 w-20 gradient-gold rounded-full mx-auto mt-4" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {professors.map((prof) => (
            <Link
              key={prof.slug}
              href={`/corpo-docente/${prof.slug}`}
              className="group rounded-2xl border border-border bg-background p-4 hover:border-gold/30 transition-all duration-300"
            >
              <div className="flex items-center gap-3">
                {prof.photo ? (
                  <div className="relative w-12 h-12 rounded-full overflow-hidden shrink-0 border border-border">
                    <Image src={prof.photo} alt={prof.name} fill className="object-cover" />
                  </div>
                ) : (
                  <div className="w-12 h-12 rounded-full bg-surface flex items-center justify-center shrink-0 border border-border">
                    <span className="text-sm font-bold text-gold">
                      {prof.name.split(" ").slice(-1).join("").charAt(0)}
                    </span>
                  </div>
                )}
                <div className="min-w-0">
                  <h3 className="font-medium text-primary text-sm group-hover:text-gold transition-colors truncate">
                    {prof.name}
                  </h3>
                  <p className="text-muted text-xs truncate">{prof.role}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
