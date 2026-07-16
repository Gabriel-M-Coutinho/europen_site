import { Button } from "@/app/_shared/components/ui/Button";
import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden pt-16">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--gold)_0%,_transparent_60%)] opacity-10" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--gold-dark)_0%,_transparent_50%)] opacity-5" />

      <div className="section-container relative z-10 flex flex-col items-center text-center gap-8 py-20">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-xs text-muted">
          <span className="h-2 w-2 rounded-full bg-gold animate-pulse" />
          Mestrado Internacional
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight max-w-4xl">
          <span className="font-serif font-thin text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-tight block mb-2">
            Mestrado Internacional em
          </span>
          <span className="font-serif header-text-animated text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
            Direito Penal Econômico
          </span>
        </h1>

        <p className="text-secondary max-w-2xl text-lg">
          Formando líderes para enfrentar os desafios do Direito Penal Econômico
          em uma comunidade acadêmica internacional.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mt-4">
          <Button variant="primary" size="lg" href="#curricula" icon={<ArrowRight size={18} />}>
            Conheça o Programa
          </Button>
          <Button variant="secondary" size="lg" href="#contato">
            Agende uma conversa
          </Button>
        </div>
      </div>
    </section>
  );
}
