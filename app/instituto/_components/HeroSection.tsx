"use client";

import { institute } from "../../../src/data/institute";
import { Button } from "../../_shared/components/ui/Button";
import { useAnchorNavigation } from "../../_shared/hooks/useAnchorNavigation";
import { useParallax } from "../../_shared/hooks/useParallax";

export default function HeroSection() {
  const navigateTo = useAnchorNavigation();
  const parallaxRef = useParallax();

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
    >
      <div
        ref={parallaxRef}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <div
          className="absolute inset-0 bg-[url('/images/backgrounds/fundo_european.webp')] bg-cover bg-center grayscale brightness-[0.8]"
          style={{ height: "120%", top: "-10%" }}
        />
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--gold)_0%,_transparent_60%)] opacity-10" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--gold-dark)_0%,_transparent_50%)] opacity-5" />

      <div className="section-container relative z-10 flex flex-col items-center text-center gap-8 py-20">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-xs text-muted">
          <span className="h-2 w-2 rounded-full bg-gold animate-pulse" />
          Fundado em 2017 · Barcelona
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight max-w-4xl">
          <p className="font-serif font-thin text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-tight max-w-4xl sm:mb-1 md:mb-2">
            Excelência Acadêmica Internacional
          </p>
          <span className="font-serif header-text header-text-animated text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight max-w-4xl">
            {institute.name}
          </span>
        </h1>

        <div className="flex flex-col sm:flex-row gap-4 mt-4">
          <Button
            variant="primary"
            size="lg"
            onClick={() => navigateTo("instituto")}
          >
            Conheça o Instituto
          </Button>
          <Button
            variant="secondary"
            size="lg"
            onClick={() => navigateTo("mestrado")}
          >
            Mestrados Internacionais
          </Button>
        </div>

        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 animate-bounce">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-muted"
          >
            <path d="M7 13l5 5 5-5M7 6l5 5 5-5" />
          </svg>
        </div>
      </div>
    </section>
  );
}
