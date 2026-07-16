export interface Coordenador {
  name: string;
  role: string;
  program: "direito" | "hof";
  type: "cientifico" | "orientacao";
  photo: string;
  bio: string;
  areas?: string[];
}

export const coordenadores: Coordenador[] = [
  {
    name: "Prof. Dr. Arthur Pinto de Lemos Junior",
    role: "Coordenador Científico do Mestrado Internacional em Direito Penal Econômico",
    program: "direito",
    type: "cientifico",
    photo: "/images/mestres/arthur.webp",
    bio: "Graduado em Direito pela PUC Campinas (1989). Mestre em Ciências Jurídico-Criminais pela Universidade de Coimbra (2005). Especialista em Direito Penal Econômico e Direito Médico pela FD da Universidade de Coimbra (2002-2003). Professor da Escola Superior do Ministério Público de São Paulo. Professor do Programa Nacional de Capacitação no Combate à Lavagem de Dinheiro (PNLD). Ex-Secretário Especial de Políticas Criminais e Coordenador do Centro de Apoio Operacional Criminal. Atual Secretário do Conselho Superior do Ministério Público de São Paulo. Diretor de Acompanhamento Legislativo da Associação Paulista do Ministério Público. Autor de diversos livros e artigos jurídicos.",
    areas: ["Direito Penal Econômico", "Lavagem de Dinheiro", "Segurança Pública"],
  },
  {
    name: "Prof. Dr. Paulo Moraes",
    role: "Coordenador Científico do Mestrado em Harmonização Orofacial",
    program: "hof",
    type: "cientifico",
    photo: "/images/mestres/paulo-moraes.webp",
    bio: "Doutor em Cirurgia Maxilofacial (UNICAMP). Mestre em Cirurgia Maxilofacial (Universidade de Porto). Mestre em Cirurgia Maxilofacial (UNICAMP). Especialista em Cirurgia Maxilofacial (CFO). Pós Doutorado em Engenharia Mecânica (Universidade do Porto). Engenheiro de Software (IFRN).",
    areas: ["Cirurgia Maxilofacial", "Harmonização Orofacial"],
  },
  {
    name: "Marcela Patera",
    role: "Orientadora do Mestrado em HOF",
    program: "hof",
    type: "orientacao",
    photo: "/images/mestres/marcela-patera.webp",
    bio: "Graduada em enfermagem (COREN-SP 748088). Pós graduada em enfermagem estética. Registro de especialista COREN-SP 125868. Bacharel em direito. Mestre em HOF pelo European Institute. Docente de cursos livres no Instituto Via Estética, São Paulo. Docente de pós graduação em HOF na Nove Educação – Natal, RN. Primeira Brasileira certificada pela técnica Full Face Touché Clinic em Dubai. Pós-graduada em gestão comercial pela FGV. Graduanda em Medicina.",
    areas: ["Enfermagem Estética", "Harmonização Orofacial"],
  },
  {
    name: "Adriana Manzoli",
    role: "Coordenadora de Orientação Acadêmica do Mestrado em HOF",
    program: "hof",
    type: "orientacao",
    photo: "/images/mestres/adriana-manzoli.webp",
    bio: "Doutoranda em Ciências Biomédicas (IUNIR/Argentina). Mestre em Harmonização Orofacial (European Face & Body Institute | UEMC). Especialista em Ortodontia (FUNORTE). Especialista em Didática do Ensino Superior (UNL). Graduado em Odontologia (UNOESTE).",
    areas: ["Ortodontia", "Harmonização Orofacial", "Didática"],
  },
  {
    name: "Andrea Françoso",
    role: "Coordenadora de Orientação Acadêmica do Mestrado em HOF",
    program: "hof",
    type: "orientacao",
    photo: "/images/mestres/andrea-francosso.webp",
    bio: "Fisioterapeuta, com 28 anos de experiência. Pós-graduação em Cardiologia e Pneumologia. Pós-graduação em Acupuntura. Pós-graduação em Estética. Pós-graduação em Cosmetologia e Injetáveis. Pós-graduação em Psicanálise. Pós-graduação em Dermatofuncional. Residência em Harmonização Orofacial em Harvard. Mestra em Harmonização Orofacial pelo Instituto European.",
    areas: ["Fisioterapia", "Harmonização Orofacial", "Dermatofuncional"],
  },
  {
    name: "Ana Picolini",
    role: "Coordenadora de Orientação Acadêmica",
    program: "hof",
    type: "orientacao",
    photo: "/images/mestres/ana-picolini.webp",
    bio: "MBA Gestão Feminina (SONATA, Porto Alegre/RS). Doutoranda em Ciências Biomédicas (IUNIR, Rosario – Argentina). Especializanda em Biortomolecular e Longevidade Saudável (ISEEC, Porto Alegre/RS). Graduação em Biomedicina Estética (UNYLEYA, Rio de Janeiro). Graduação em Biomedicina (UNIFRA, Santa Maria/RS). Habilitada em Biomedicina Estética e Patologia Clínica.",
    areas: ["Biomedicina Estética", "Ciências Biomédicas"],
  },
];

export function getCoordenadoresByProgram(program: "direito" | "hof"): Coordenador[] {
  return coordenadores.filter((c) => c.program === program);
}

export function getCoordenadorCientifico(program: "direito" | "hof"): Coordenador | undefined {
  return coordenadores.find((c) => c.program === program && c.type === "cientifico");
}
