import { MapPin, Calendar } from "lucide-react";

const events = [
  { name: "Fórum - Florença", date: "30/09 a 04/10/2026", location: "Florença, Itália" },
  { name: "Fórum - Rio de Janeiro", date: "21 e 22 de Outubro de 2026", location: "Rio de Janeiro, Brasil" },
  { name: "Fórum - Barcelona", date: "2027", location: "Barcelona, Espanha" },
];

export default function NextEventsSection() {
  return (
    <section className="py-20 md:py-28 border-t border-border">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold header-text mb-4">
            Próximos Eventos
          </h2>
          <div className="h-1 w-20 gradient-gold rounded-full mx-auto mt-4" />
        </div>

        <div className="grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {events.map((event) => (
            <div
              key={event.name}
              className="rounded-2xl border border-border bg-surface p-6 text-center hover:border-gold/30 transition-colors duration-300"
            >
              <div className="inline-flex rounded-xl bg-gold/10 p-3 mb-4">
                <Calendar size={20} className="text-gold" />
              </div>
              <h3 className="font-semibold text-primary mb-2">{event.name}</h3>
              <div className="flex items-center justify-center gap-2 text-secondary text-sm mb-1">
                <MapPin size={14} className="text-gold" />
                <span>{event.location}</span>
              </div>
              <p className="text-muted text-sm">{event.date}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
