export interface CEO {
  name: string;
  role: string;
  photo: string;
  bio: string[];
  achievements: string[];
}

export const ceo: CEO = {
  name: "Rose Magina",
  role: "CEO do European Institute",
  photo: "/images/ceo/rose-magina.webp",
  bio: [
    "Rose Magina é, antes de tudo, uma mulher movida por um propósito maior: formar profissionais de excelência e abrir portas onde muitos veem limites. Empresária, estrategista e CEO do European Institute, ela é o tipo de liderança que não se contenta com o comum, mas busca, todos os dias, elevar o patamar do que parece impossível.",
    "Com uma trajetória marcada pela coragem de empreender e a sensibilidade de transformar sonhos em projetos concretos, Rose assumiu o comando do Instituto em um momento decisivo — e foi essa decisão que mudou para sempre o rumo da instituição.",
    "Rose acredita que educação é um ato de coragem — coragem de inovar, de não se curvar à mesmice e de abrir caminho para que gerações inteiras avancem, com conhecimento, ética e propósito. Sua liderança é guiada pela certeza de que uma visão grande nunca se constrói sozinha, mas com pessoas comprometidas e uma comunidade internacional que compartilha o mesmo ideal.",
    "Hoje, sua trajetória inspira quem chega ao European Institute a não aceitar menos do que a excelência, a acreditar na força do conhecimento e a viver a experiência de se tornar parte de uma instituição que forma líderes, transforma vidas e constrói um legado que atravessa fronteiras.",
  ],
  achievements: [
    "Consolidou parcerias estratégicas com universidades internacionais, garantindo o reconhecimento acadêmico em toda a União Europeia.",
    "Ampliou a presença global do Mestrado em Harmonização Orofacial, hoje referência em mais de 25 países, formando profissionais de alta performance que levam o conhecimento científico além das fronteiras.",
    "Lançou o Mestrado Internacional em Direito Penal Econômico, agregando uma nova dimensão de relevância acadêmica, ética e impacto social à marca do Instituto.",
    "Implantou uma plataforma tecnológica de última geração, oferecendo ensino híbrido de qualidade premium, com a mesma robustez de universidades de ponta.",
    "Criou a Revista Euro News, publicação impressa e digital, com tiragem internacional em 3 idiomas, abordando temas atuais e relevantes das áreas da Saúde e do Direito.",
    "Fundou a Revista Científica Ethica Scientia, um periódico de alto rigor editorial, dedicado à publicação de artigos de relevância na interface entre Saúde, Direito e Ética.",
  ],
};
