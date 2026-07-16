import Image from "next/image";
import { getCoordenadorCientifico } from "@/src/data/coordenadores";

export default function CoordinationSection() {
  const coordinator = getCoordenadorCientifico("direito");

  if (!coordinator) return null;

  return (
    <section className="py-20 md:py-28 border-t border-border">
      <div className="section-container">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold header-text mb-6">
            Coordenação
          </h2>

          <div className="rounded-2xl border border-border bg-surface p-8">
            <div className="flex items-start gap-6">
              <div className="relative w-24 h-24 rounded-full overflow-hidden shrink-0 border border-border">
                <Image
                  src={coordinator.photo}
                  alt={coordinator.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-primary mb-1">
                  {coordinator.name}
                </h3>
                <p className="text-gold text-sm mb-4">{coordinator.role}</p>
                <p className="text-secondary leading-relaxed text-sm">
                  {coordinator.bio}
                </p>
                {coordinator.areas && (
                  <div className="flex flex-wrap gap-2 mt-4">
                    {coordinator.areas.map((area) => (
                      <span
                        key={area}
                        className="text-xs px-3 py-1 rounded-full border border-border text-muted"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
