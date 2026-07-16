import { Landmark, Syringe } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface Master {
  slug: string;
  title: string;
  description: string;
  coordinator: string;
  logo: string;
  icon?: string;
  url: string;
  Icon: LucideIcon;
  logoStyle?: Record<string, string>;
}

export const masters: Master[] = [
  {
    slug: "mestrado-direito-penal-economico",
    title: "Mestrado Internacional em Direito Penal Econômico",
    description:
      "Programa avançado que aborda as principais questões do Direito Penal Econômico em perspectiva comparada, com módulos em instituições parceiras na Europa.",
    coordinator: "Prof. Dr. Arthur Pinto de Lemos Junior",
    logo: "/images/logos/logo_eurolaw.webp",
    url: "https://institutoeuropean.com",
    Icon: Landmark,
    logoStyle: {
      transform: "scale(1.5)",
    },
  },
  {
    slug: "mestrado-harmonizacao-orofacial",
    title: "Mestrado Internacional em Harmonização Orofacial",
    description:
      "O curso de Máster de Formación Permanente en Armonización destina-se a todos os Graduados da Área da Saúde: Odontologia, Medicina, Estética, Farmácia, Enfermagem, Biomedicina, Fisioterapia e Ciências Biomédicas.",
    coordinator: "",
    logo: "",
    url: "https://institutoeuropean.com",
    Icon: Syringe,
  },
];

export function getMasterBySlug(slug: string): Master | undefined {
  return masters.find((m) => m.slug === slug);
}
