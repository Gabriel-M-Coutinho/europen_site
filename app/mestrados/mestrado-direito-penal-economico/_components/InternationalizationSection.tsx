import { Globe, MapPin } from "lucide-react";

export default function InternationalizationSection() {
  return (
    <section className="py-20 md:py-28 border-t border-border">
      <div className="section-container">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold header-text mb-6">
            Internacionalização
          </h2>
          <p className="text-secondary leading-relaxed mb-8">
            O programa é desenvolvido em cooperação acadêmica internacional,
            conectando profissionais do Brasil e da Europa. Os módulos presenciais
            oferecem experiências imersivas em diferentes países.
          </p>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="flex items-center gap-3 rounded-xl border border-border bg-surface p-4">
              <MapPin size={20} className="text-gold shrink-0" />
              <span className="text-secondary text-sm">Módulo presencial na Europa</span>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-border bg-surface p-4">
              <MapPin size={20} className="text-gold shrink-0" />
              <span className="text-secondary text-sm">2 Módulos presenciais em São Paulo</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
