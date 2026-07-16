const stats = [
  { value: "25+", label: "Países" },
  { value: "3.000h", label: "Carga Horária" },
  { value: "120", label: "ECTS" },
  { value: "15", label: "Módulos" },
  { value: "15", label: "Meses de duração" },
  { value: "+50", label: "Professores convidados" },
];

export default function StatsSection() {
  return (
    <section className="py-20 md:py-28 border-t border-border bg-surface/50">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold header-text mb-4">
            Os números do Instituto
          </h2>
          <div className="h-1 w-20 gradient-gold rounded-full mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl md:text-4xl font-bold header-text-animated mb-2">
                {stat.value}
              </div>
              <div className="text-secondary text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
