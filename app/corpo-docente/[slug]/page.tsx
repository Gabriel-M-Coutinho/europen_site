import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/app/_shared/components/ui/Navbar";
import WhatsAppButton from "@/app/_shared/components/ui/WhatsAppButton";
import Footer from "@/app/_shared/components/ui/Footer";
import { getPersonBySlug, isProfessor } from "@/src/data/people";
import { ArrowLeft, MapPin, BookOpen, Video } from "lucide-react";

export default async function ProfessorProfilePage({
  params,
}: {
  params: { slug: string };
}) {
  const person = getPersonBySlug(params.slug);

  if (!person || !isProfessor(person)) {
    notFound();
  }

  const professor = person;

  return (
    <>
      <Navbar />
      <main className="pt-20">
        <section className="py-20 md:py-28">
          <div className="section-container">
            <Link
              href="/corpo-docente"
              className="inline-flex items-center gap-2 text-secondary hover:text-primary transition-colors mb-12"
            >
              <ArrowLeft size={18} />
              Voltar ao Corpo Docente
            </Link>

            <div className="max-w-4xl mx-auto">
              <div className="grid md:grid-cols-[280px_1fr] gap-10">
                {/* Photo & Quick Info */}
                <div>
                  <div className="relative w-full aspect-square rounded-2xl overflow-hidden border border-border mb-6">
                    {professor.photo ? (
                      <Image
                        src={professor.photo}
                        alt={professor.name}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-surface flex items-center justify-center">
                        <span className="text-6xl font-bold text-gold">
                          {professor.name
                            .split(" ")
                            .slice(-1)
                            .join("")
                            .charAt(0)}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="space-y-3">
                    {(professor.city || professor.country) && (
                      <div className="flex items-center gap-2 text-secondary text-sm">
                        <MapPin size={16} className="text-gold shrink-0" />
                        <span>
                          {[professor.city, professor.country]
                            .filter(Boolean)
                            .join(", ")}
                        </span>
                      </div>
                    )}

                    {professor.university && (
                      <div className="flex items-center gap-2 text-secondary text-sm">
                        <BookOpen size={16} className="text-gold shrink-0" />
                        <span>{professor.university}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Details */}
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold text-primary mb-2">
                    {professor.name}
                  </h1>
                  <p className="text-gold text-lg mb-6">{professor.role}</p>

                  {/* Areas */}
                  {professor.areas.length > 0 && (
                    <div className="mb-8">
                      <h2 className="text-lg font-semibold text-primary mb-3">
                        Áreas de Atuação
                      </h2>
                      <div className="flex flex-wrap gap-2">
                        {professor.areas.map((area) => (
                          <span
                            key={area}
                            className="text-xs px-3 py-1.5 rounded-full border border-border text-secondary bg-surface"
                          >
                            {area}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* CV */}
                  {professor.curriculum && (
                    <div className="mb-8">
                      <h2 className="text-lg font-semibold text-primary mb-3">
                        Currículo
                      </h2>
                      <p className="text-secondary leading-relaxed text-sm whitespace-pre-line">
                        {professor.curriculum}
                      </p>
                    </div>
                  )}

                  {/* Description */}
                  {professor.description && (
                    <div className="mb-8">
                      <h2 className="text-lg font-semibold text-primary mb-3">
                        Sobre
                      </h2>
                      <p className="text-secondary leading-relaxed text-sm">
                        {professor.description}
                      </p>
                    </div>
                  )}

                  {/* Modules (if applicable) */}
                  {professor.modules && professor.modules.length > 0 && (
                    <div className="mb-8">
                      <h2 className="text-lg font-semibold text-primary mb-3">
                        Módulos que Ministra
                      </h2>
                      <div className="flex flex-wrap gap-2">
                        {professor.modules.map((mod) => (
                          <span
                            key={mod}
                            className="text-xs px-3 py-1.5 rounded-full bg-gold/10 text-gold border border-gold/20"
                          >
                            Módulo {mod}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Video Placeholder */}
                  <div className="rounded-2xl border border-border bg-surface p-8 text-center">
                    <Video size={32} className="text-gold mx-auto mb-3" />
                    <p className="text-secondary text-sm">
                      Vídeo de apresentação em breve
                    </p>
                  </div>
                </div>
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
