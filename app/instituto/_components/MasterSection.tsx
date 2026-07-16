import { masters } from "../../../src/data/masters";
import { institute } from "../../../src/data/institute";
import { GraduationCap, ExternalLink } from "lucide-react";
import { Button } from "../../_shared/components/ui/Button";
import AboutCard from "../../_shared/components/ui/AboutCards";

export default function MasterSection() {
  return (
    <section id="mestrado" className="py-20 md:py-28 border-t border-border">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold header-text mb-4">
            Mestrados Internacionais
          </h2>
          <p className="text-secondary max-w-2xl mx-auto">
            Conheça os programas de Mestrado Internacional oferecidos pelo
            European Institute.
          </p>
          <div className="h-1 w-20 gradient-gold rounded-full mx-auto mt-4" />
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-10">
          {masters.map((master) => (
            <AboutCard
              key={master.slug}
              type="about"
              icon={<master.Icon />}
              title={master.title}
              description={master.description}
            />
          ))}
        </div>

        <div className="text-center">
          <Button
            variant="secondary"
            href={institute.link}
            external
            icon={<ExternalLink size={16} />}
          >
            Saiba mais no site do European Institute
          </Button>
        </div>
      </div>
    </section>
  );
}
