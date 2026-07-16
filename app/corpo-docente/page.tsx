import Image from "next/image";
import Link from "next/link";
import Navbar from "@/app/_shared/components/ui/Navbar";
import WhatsAppButton from "@/app/_shared/components/ui/WhatsAppButton";
import Footer from "@/app/_shared/components/ui/Footer";
import { getProfessors } from "@/src/data/people";

export default function CorpoDocentePage() {
  const professors = getProfessors();
  const direitoProfessors = professors.filter((p) => p.program === "direito");
  const hofProfessors = professors.filter((p) => p.program === "hof");

  return (
    <>
      <Navbar />
      <main className="pt-20">
        <section className="py-20 md:py-28">
          <div className="section-container">
            <div className="text-center mb-16">
              <h1 className="text-3xl md:text-5xl font-bold header-text mb-4">
                Corpo Docente
              </h1>
              <p className="text-secondary max-w-2xl mx-auto">
                Professores de referência internacional em Direito Penal Econômico
                e Harmonização Orofacial.
              </p>
              <div className="h-1 w-20 gradient-gold rounded-full mx-auto mt-4" />
            </div>

            {/* Direito Section */}
            <div id="direito" className="mb-20">
              <h2 className="text-2xl md:text-3xl font-bold header-text mb-8">
                Direito Penal Econômico
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {direitoProfessors.map((prof) => (
                  <Link
                    key={prof.slug}
                    href={`/corpo-docente/${prof.slug}`}
                    className="group rounded-2xl border border-border bg-surface p-5 hover:border-gold/30 transition-all duration-300"
                  >
                    <div className="flex items-center gap-4">
                      {prof.photo ? (
                        <div className="relative w-14 h-14 rounded-full overflow-hidden shrink-0 border border-border">
                          <Image
                            src={prof.photo}
                            alt={prof.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                      ) : (
                        <div className="w-14 h-14 rounded-full bg-background flex items-center justify-center shrink-0 border border-border">
                          <span className="text-lg font-bold text-gold">
                            {prof.name
                              .split(" ")
                              .slice(-1)
                              .join("")
                              .charAt(0)}
                          </span>
                        </div>
                      )}
                      <div className="min-w-0">
                        <h3 className="font-semibold text-primary text-sm group-hover:text-gold transition-colors truncate">
                          {prof.name}
                        </h3>
                        <p className="text-muted text-xs truncate">
                          {prof.role}
                        </p>
                        {prof.university && (
                          <p className="text-muted text-xs truncate mt-1">
                            {prof.university}
                          </p>
                        )}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* HOF Section */}
            <div id="hof">
              <h2 className="text-2xl md:text-3xl font-bold header-text mb-8">
                Harmonização Orofacial
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {hofProfessors.map((prof) => (
                  <Link
                    key={prof.slug}
                    href={`/corpo-docente/${prof.slug}`}
                    className="group rounded-2xl border border-border bg-surface p-5 hover:border-gold/30 transition-all duration-300"
                  >
                    <div className="flex items-center gap-4">
                      {prof.photo ? (
                        <div className="relative w-14 h-14 rounded-full overflow-hidden shrink-0 border border-border">
                          <Image
                            src={prof.photo}
                            alt={prof.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                      ) : (
                        <div className="w-14 h-14 rounded-full bg-background flex items-center justify-center shrink-0 border border-border">
                          <span className="text-lg font-bold text-gold">
                            {prof.name
                              .split(" ")
                              .slice(-1)
                              .join("")
                              .charAt(0)}
                          </span>
                        </div>
                      )}
                      <div className="min-w-0">
                        <h3 className="font-semibold text-primary text-sm group-hover:text-gold transition-colors truncate">
                          {prof.name}
                        </h3>
                        <p className="text-muted text-xs truncate">
                          {prof.role}
                        </p>
                        {prof.university && (
                          <p className="text-muted text-xs truncate mt-1">
                            {prof.university}
                          </p>
                        )}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <WhatsAppButton />
      <Footer />
    </>
  );
}
