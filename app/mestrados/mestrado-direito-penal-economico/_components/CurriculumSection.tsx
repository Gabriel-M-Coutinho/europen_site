"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { direitoCurriculum } from "@/src/data/curriculum";

export default function CurriculumSection() {
  const [openModule, setOpenModule] = useState<number | null>(null);

  return (
    <section id="curricula" className="py-20 md:py-28 border-t border-border">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold header-text mb-4">
            Matriz Curricular
          </h2>
          <p className="text-secondary max-w-2xl mx-auto">
            {direitoCurriculum.totalHours} horas | {direitoCurriculum.totalEcts} ECTS |
            {direitoCurriculum.modules.length} módulos
          </p>
          <div className="h-1 w-20 gradient-gold rounded-full mx-auto mt-4" />
        </div>

        <div className="max-w-3xl mx-auto space-y-3">
          {direitoCurriculum.modules.map((mod) => (
            <div
              key={mod.number}
              className="rounded-xl border border-border bg-surface overflow-hidden"
            >
              <button
                onClick={() => setOpenModule(openModule === mod.number ? null : mod.number)}
                className="w-full flex items-center justify-between p-5 text-left hover:bg-surface-hover transition-colors"
              >
                <div>
                  <span className="text-gold text-sm font-semibold">
                    Módulo {mod.number}
                  </span>
                  {mod.category && (
                    <span className="text-muted text-xs ml-2">
                      · {mod.category}
                    </span>
                  )}
                  <h3 className="text-primary font-medium mt-1">{mod.title}</h3>
                </div>
                <ChevronDown
                  size={20}
                  className={`text-muted transition-transform duration-200 shrink-0 ml-4 ${
                    openModule === mod.number ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openModule === mod.number && (
                <div className="border-t border-border px-5 pb-5">
                  <div className="pt-4 space-y-3">
                    {mod.subjects.map((subject) => (
                      <div
                        key={subject.name}
                        className="flex items-center justify-between text-sm"
                      >
                        <span className="text-secondary">{subject.name}</span>
                        <div className="flex items-center gap-4 text-muted shrink-0 ml-4">
                          <span>{subject.hours}h</span>
                          <span>{subject.ects} ECTS</span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center justify-between text-sm font-semibold text-primary mt-4 pt-3 border-t border-border">
                    <span>Total do Módulo</span>
                    <div className="flex items-center gap-4 shrink-0 ml-4">
                      <span>{mod.totalHours}h</span>
                      <span>{mod.totalEcts} ECTS</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
