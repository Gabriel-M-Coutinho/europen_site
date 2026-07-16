import { Button } from "@/app/_shared/components/ui/Button";
import { ArrowRight } from "lucide-react";

export default function CTASection() {
  return (
    <section id="contato" className="py-20 md:py-28 border-t border-border bg-surface/50">
      <div className="section-container text-center">
        <h2 className="text-3xl md:text-4xl font-bold header-text mb-6">
          Sua trajetória pode ultrapassar fronteiras.
        </h2>
        <p className="text-secondary max-w-2xl mx-auto text-lg mb-4">
          Inicie agora o seu processo de admissão.
        </p>
        <p className="text-secondary max-w-2xl mx-auto mb-8">
          Entre em contato para mais informações sobre o programa.
        </p>
        <Button
          variant="primary"
          size="lg"
          href="https://institutoeuropean.com"
          external
          icon={<ArrowRight size={18} />}
        >
          Iniciar Processo de Admissão
        </Button>
      </div>
    </section>
  );
}
