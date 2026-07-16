import { Euro } from "lucide-react";

export default function InvestmentSection() {
  return (
    <section className="py-20 md:py-28 border-t border-border">
      <div className="section-container">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold header-text mb-6">
            Investimento
          </h2>
          <p className="text-secondary leading-relaxed mb-8">
            O valor do investimento e as condições de pagamento serão
            disponibilizados em breve. Entre em contato para mais informações.
          </p>
          <div className="inline-flex rounded-xl border border-border bg-surface p-6">
            <Euro size={32} className="text-gold mr-4" />
            <div className="text-left">
              <p className="text-primary font-semibold">Em breve</p>
              <p className="text-secondary text-sm">
                Informações sobre valores e condições de pagamento
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
