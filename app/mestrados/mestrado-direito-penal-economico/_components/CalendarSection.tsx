import { Calendar } from "lucide-react";

export default function CalendarSection() {
  return (
    <section className="py-20 md:py-28 border-t border-border">
      <div className="section-container">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold header-text mb-6">
            Calendário Acadêmico
          </h2>
          <p className="text-secondary leading-relaxed mb-8">
            O calendário acadêmico será disponibilizado em breve. Fique atento
            às próximas atualizações.
          </p>
          <div className="inline-flex rounded-xl border border-border bg-surface p-6">
            <Calendar size={32} className="text-gold mr-4" />
            <div className="text-left">
              <p className="text-primary font-semibold">Em breve</p>
              <p className="text-secondary text-sm">
                Calendário completo com datas dos módulos
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
