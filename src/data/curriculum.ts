export interface CurriculumSubject {
  name: string;
  hours: number;
  ects: number;
}

export interface CurriculumModule {
  number: number;
  title: string;
  category?: string;
  subjects: CurriculumSubject[];
  totalHours: number;
  totalEcts: number;
}

export interface Curriculum {
  slug: string;
  title: string;
  totalHours: number;
  totalEcts: number;
  modules: CurriculumModule[];
}

export const direitoCurriculum: Curriculum = {
  slug: "mestrado-direito-penal-economico",
  title: "Mestrado Internacional em Direito Penal Econômico",
  totalHours: 3000,
  totalEcts: 120,
  modules: [
    {
      number: 1,
      title: "Teoria Geral do DPE, Criminologia e Tutela Penal",
      category: "Direito Penal Econômico",
      subjects: [
        { name: "Teoria Geral do Direito Penal Econômico", hours: 100, ects: 4 },
        { name: "Criminologia Econômica e Empresarial", hours: 100, ects: 4 },
        { name: "Tutela Penal da Ordem Econômica e Bens Jurídicos Coletivos", hours: 100, ects: 4 },
      ],
      totalHours: 300,
      totalEcts: 12,
    },
    {
      number: 2,
      title: "Responsabilidade Penal da Pessoa Jurídica e Dirigentes",
      category: "Direito Penal Econômico",
      subjects: [
        { name: "Responsabilidade Penal da Pessoa Jurídica", hours: 100, ects: 4 },
        { name: "Crime Omissivo Impróprio do Dirigente de Empresa", hours: 100, ects: 4 },
        { name: "Responsabilidade Penal de Dirigentes e Administradores", hours: 100, ects: 4 },
      ],
      totalHours: 300,
      totalEcts: 12,
    },
    {
      number: 3,
      title: "Teoria do Delito, Compliance e Psicologia",
      category: "Direito Penal Econômico",
      subjects: [
        { name: "Teoria do Delito Aplicada ao Direito Penal Econômico", hours: 100, ects: 4 },
        { name: "Compliance e Programas de Integridade", hours: 100, ects: 4 },
        { name: "Psicologia do Crime Econômico", hours: 50, ects: 2 },
      ],
      totalHours: 250,
      totalEcts: 10,
    },
    {
      number: 4,
      title: "Recuperação de Ativos e Direito Penal Internacional",
      category: "Direito Penal Econômico",
      subjects: [
        { name: "Recuperação de Ativos", hours: 100, ects: 4 },
        { name: "Direito Penal Internacional Econômico", hours: 100, ects: 4 },
      ],
      totalHours: 200,
      totalEcts: 8,
    },
    {
      number: 5,
      title: "Crimes contra a Ordem Tributária",
      category: "Crimes Econômicos em Espécie",
      subjects: [
        { name: "Crimes contra a Ordem Tributária", hours: 100, ects: 4 },
      ],
      totalHours: 100,
      totalEcts: 4,
    },
    {
      number: 6,
      title: "Lavagem de Dinheiro, Crime Econômico e Organizações Criminosas",
      category: "Crimes Econômicos em Espécie",
      subjects: [
        { name: "Crimes de Lavagem de Dinheiro", hours: 100, ects: 4 },
        { name: "Crimes contra a Ordem Econômica", hours: 100, ects: 4 },
        { name: "Organizações Criminosas", hours: 100, ects: 4 },
      ],
      totalHours: 300,
      totalEcts: 12,
    },
    {
      number: 7,
      title: "Crimes contra o Mercado de Capitais e Falimentares",
      category: "Crimes Econômicos em Espécie",
      subjects: [
        { name: "Crimes contra o Mercado de Capitais", hours: 100, ects: 4 },
        { name: "Crimes Falimentares", hours: 100, ects: 4 },
      ],
      totalHours: 200,
      totalEcts: 8,
    },
    {
      number: 8,
      title: "Crimes contra a Administração Pública, Improbidade e Ambientais",
      category: "Crimes Econômicos em Espécie",
      subjects: [
        { name: "Crimes contra a Administração Pública", hours: 100, ects: 4 },
        { name: "A Improbidade Administrativa Vistos em Casos Reais", hours: 100, ects: 4 },
        { name: "Crimes Ambientais", hours: 100, ects: 4 },
      ],
      totalHours: 300,
      totalEcts: 12,
    },
    {
      number: 9,
      title: "Crimes Licitatórios e Cibernéticos",
      category: "Crimes Econômicos em Espécie",
      subjects: [
        { name: "Crimes Licitatórios", hours: 100, ects: 4 },
        { name: "Crimes Cibernéticos com Impacto Econômico", hours: 100, ects: 4 },
      ],
      totalHours: 200,
      totalEcts: 8,
    },
    {
      number: 10,
      title: "Crimes Previdenciários",
      category: "Crimes Econômicos em Espécie",
      subjects: [
        { name: "Crimes Previdenciários", hours: 100, ects: 4 },
      ],
      totalHours: 100,
      totalEcts: 4,
    },
    {
      number: 11,
      title: "Processo Penal Econômico e Colaboração Premiada",
      category: "Processo Penal Econômico",
      subjects: [
        { name: "Aspectos Processuais Penais Específicos. Meios", hours: 100, ects: 4 },
        { name: "Justiça Penal Negocial e Colaboração Premiada", hours: 100, ects: 4 },
      ],
      totalHours: 200,
      totalEcts: 8,
    },
    {
      number: 12,
      title: "Direito Criminal e Inteligência Artificial",
      category: "Direito Criminal e IA",
      subjects: [
        { name: "Teoria Geral do Direito Criminal", hours: 100, ects: 4 },
        { name: "Direito e Inteligência Artificial: Impactos Jurídicos na Área", hours: 100, ects: 4 },
      ],
      totalHours: 200,
      totalEcts: 8,
    },
    {
      number: 13,
      title: "Governança Jurídica e Responsabilidade Corporativa",
      category: "Governança Jurídica",
      subjects: [
        { name: "Governança Jurídica e Responsabilidade Estrutural Corporativa", hours: 100, ects: 4 },
        { name: "Ética, Transparência e Sustentabilidade na Governança Pública e Privada", hours: 100, ects: 4 },
      ],
      totalHours: 200,
      totalEcts: 8,
    },
    {
      number: 14,
      title: "Metodologia da Pesquisa Jurídica",
      category: "Metodologia da Pesquisa",
      subjects: [
        { name: "Fundamentos Metodológicos da Pesquisa Científica", hours: 50, ects: 2 },
        { name: "Técnicas de Elaboração de Projeto de Dissertação", hours: 50, ects: 2 },
      ],
      totalHours: 100,
      totalEcts: 4,
    },
    {
      number: 15,
      title: "Dissertação",
      category: "Dissertação",
      subjects: [
        { name: "Dissertação do Mestrado", hours: 50, ects: 2 },
      ],
      totalHours: 50,
      totalEcts: 2,
    },
  ],
};

export const hofCurriculum: Curriculum = {
  slug: "mestrado-harmonizacao-orofacial",
  title: "Mestrado Internacional em Harmonização Orofacial",
  totalHours: 2900,
  totalEcts: 120,
  modules: [
    {
      number: 1,
      title: "Introdução à HOF e Anatomia Aplicada",
      subjects: [
        { name: "Introdução à Harmonização Orofacial associada ao Planejamento em Harmonização Orofacial", hours: 75, ects: 3 },
        { name: "Anatomia Aplicada à Harmonização Orofacial", hours: 150, ects: 6 },
      ],
      totalHours: 225,
      totalEcts: 9,
    },
    {
      number: 2,
      title: "Fisiologia, Neurofisiologia e Peeling",
      subjects: [
        { name: "Fisiologia Aplicada à Harmonização Orofacial", hours: 75, ects: 3 },
        { name: "Neurofisiologia Aplicada à Harmonização Orofacial", hours: 50, ects: 2 },
        { name: "Peeling Físico e Químico Aplicado à Harmonização Orofacial", hours: 75, ects: 3 },
      ],
      totalHours: 200,
      totalEcts: 8,
    },
    {
      number: 3,
      title: "Ética, Medicina Forense e Toxina Botulínica",
      subjects: [
        { name: "Ética e Deontologia Profissional", hours: 50, ects: 2 },
        { name: "Medicina Forense", hours: 50, ects: 2 },
        { name: "Toxina Botulínica Estética e Funcional", hours: 150, ects: 6 },
      ],
      totalHours: 250,
      totalEcts: 10,
    },
    {
      number: 4,
      title: "Biossegurança e Bioestimuladores",
      subjects: [
        { name: "Biossegurança em Harmonização Orofacial", hours: 75, ects: 3 },
        { name: "Bioestimuladores Sintéticos e Autólogos", hours: 100, ects: 4 },
      ],
      totalHours: 175,
      totalEcts: 7,
    },
    {
      number: 5,
      title: "Anestesia, Farmacologia, Emergências e Metodologia I",
      subjects: [
        { name: "Técnicas Anestésicas em Harmonização Orofacial", hours: 50, ects: 2 },
        { name: "Farmacologia e Terapia Medicinal Aplicada à Harmonização Orofacial", hours: 50, ects: 2 },
        { name: "Emergências e Urgências Médicas", hours: 50, ects: 2 },
        { name: "Metodologia de Trabalho Científico I", hours: 100, ects: 4 },
      ],
      totalHours: 250,
      totalEcts: 10,
    },
    {
      number: 6,
      title: "Prática de Consolidação Clínica em Laboratório I",
      subjects: [
        { name: "Prática de Consolidação Clínica em Laboratório", hours: 200, ects: 8 },
      ],
      totalHours: 200,
      totalEcts: 8,
    },
    {
      number: 7,
      title: "Preenchimentos Faciais e Ultrassom com Endolaser",
      subjects: [
        { name: "Preenchimentos Faciais", hours: 200, ects: 8 },
        { name: "Ultrassom com Endolaser", hours: 150, ects: 6 },
      ],
      totalHours: 350,
      totalEcts: 14,
    },
    {
      number: 8,
      title: "Dermocosméticos e Marketing",
      subjects: [
        { name: "Dermocosméticos Aplicados à Harmonização Orofacial", hours: 100, ects: 4 },
        { name: "Marketing Aplicado à Harmonização Orofacial", hours: 100, ects: 4 },
      ],
      totalHours: 200,
      totalEcts: 8,
    },
    {
      number: 9,
      title: "Fios Lisos e Tensores Absorvíveis",
      subjects: [
        { name: "Fios Lisos e Tensores Absorvíveis em Harmonização Orofacial", hours: 200, ects: 8 },
      ],
      totalHours: 200,
      totalEcts: 8,
    },
    {
      number: 10,
      title: "Fios Não Absorvíveis",
      subjects: [
        { name: "Fios Não Absorvíveis", hours: 200, ects: 8 },
      ],
      totalHours: 200,
      totalEcts: 8,
    },
    {
      number: 11,
      title: "Lipoplastia Química e Cirúrgica Facial e de Pescoço",
      subjects: [
        { name: "Lipoplastia Química Facial e de Pescoço", hours: 100, ects: 4 },
        { name: "Lipoplastia Cirúrgica Facial e de Pescoço", hours: 100, ects: 4 },
      ],
      totalHours: 200,
      totalEcts: 8,
    },
    {
      number: 12,
      title: "Prática de Consolidação Clínica em Laboratório II",
      subjects: [
        { name: "Prática de Consolidação Clínica em Laboratório", hours: 200, ects: 8 },
      ],
      totalHours: 200,
      totalEcts: 8,
    },
    {
      number: 13,
      title: "Ultrassom Microfocalizado",
      subjects: [
        { name: "Ultrassom Microfocalizado", hours: 100, ects: 4 },
      ],
      totalHours: 100,
      totalEcts: 4,
    },
    {
      number: 14,
      title: "Metodologia de Trabalho Científico II e Dissertação",
      subjects: [
        { name: "Metodologia de Trabalho Científico II", hours: 100, ects: 4 },
        { name: "Dissertação em Formato de Artigo Científico", hours: 150, ects: 6 },
      ],
      totalHours: 250,
      totalEcts: 10,
    },
  ],
};

export const allCurricula: Curriculum[] = [direitoCurriculum, hofCurriculum];

export function getCurriculumBySlug(slug: string): Curriculum | undefined {
  return allCurricula.find((c) => c.slug === slug);
}
