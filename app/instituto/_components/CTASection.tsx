import { Button } from "../../_shared/components/ui/Button";
import { ArrowRight } from "lucide-react";

export default function CTASection() {
  return (
    <section className="py-20 md:py-28 border-t border-border bg-surface/50">
      <div className="section-container text-center">
        <h2 className="text-3xl md:text-4xl font-bold header-text mb-6">
          Sua trajetória acadêmica pode ultrapassar fronteiras.
        </h2>
        <p className="text-secondary max-w-2xl mx-auto text-lg mb-4">
          O próximo passo da sua carreira pode começar aqui.
        </p>
        <p className="text-secondary max-w-2xl mx-auto mb-8">
          Conheça o Programa Internacional de Mestrado em Direito Penal
          Econômico.
        </p>
        <Button
          variant="primary"
          size="lg"
          href="/mestrados/mestrado-direito-penal-economico"
          icon={<ArrowRight size={18} />}
        >
          Conhecer o Programa
        </Button>
      </div>
    </section>
  );
}
