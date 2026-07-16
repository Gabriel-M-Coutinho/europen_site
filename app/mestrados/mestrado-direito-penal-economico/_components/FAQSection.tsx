"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Qual a duração do programa?",
    answer: "O programa tem duração de 15 meses, com 3000 horas totais e 120 ECTS.",
  },
  {
    question: "Os módulos presenciais são obrigatórios?",
    answer: "Não. Os módulos presenciais na Europa e no Brasil são opcionais, mas altamente recomendados para a experiência completa.",
  },
  {
    question: "O diploma é reconhecido internacionalmente?",
    answer: "Sim. O programa é creditado com 120 ECTS, reconhecidos em toda a União Europeia.",
  },
  {
    question: "Quem pode se inscrever?",
    answer: "Advogados, promotores, juízes, delegados, professores e profissionais do Direito com interesse em Direito Penal Econômico.",
  },
  {
    question: "Como funciona a dissertação?",
    answer: "A dissertação é orientada por um professor do programa e defendida perante uma banca. O tema deve ser aprovado pela coordenação.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-20 md:py-28 border-t border-border">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold header-text mb-4">
            Perguntas Frequentes
          </h2>
          <div className="h-1 w-20 gradient-gold rounded-full mx-auto mt-4" />
        </div>

        <div className="max-w-2xl mx-auto space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="rounded-xl border border-border bg-surface overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left hover:bg-surface-hover transition-colors"
              >
                <span className="text-primary font-medium text-sm">{faq.question}</span>
                <ChevronDown
                  size={20}
                  className={`text-muted transition-transform duration-200 shrink-0 ml-4 ${
                    openIndex === i ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openIndex === i && (
                <div className="border-t border-border px-5 pb-5">
                  <p className="text-secondary text-sm leading-relaxed pt-4">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
