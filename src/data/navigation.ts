export interface NavAnchor {
  label: string;
  href: string;
}

export interface NavSubItem {
  label: string;
  anchors?: NavAnchor[];
}

export interface NavItem {
  label: string;
  href: string;
  /** Anchor links shown directly in the mega-menu for this page */
  anchors?: NavAnchor[];
  /** Sub-sections within the mega-menu (e.g., individual masters, event series) */
  children?: NavSubItem[];
}

export const navigation: NavItem[] = [
  {
    label: "Instituto",
    href: "/",
    anchors: [
      { label: "Sobre o Instituto", href: "#instituto" },
      { label: "Mestrados Internacionais", href: "#mestrado" },
      { label: "Pilares e Metodologia", href: "#pilares" },
      { label: "Corpo Docente", href: "#docentes" },
      { label: "Fórum de Excelência", href: "#forum" },
      { label: "Próximos Eventos", href: "#eventos" },
      { label: "Depoimentos", href: "#depoimentos" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  {
    label: "Mestrados",
    href: "/mestrados",
    children: [
      {
        label: "Mestrado Direito Penal Econômico",
        anchors: [{ label: "Ver página", href: "/mestrados/mestrado-direito-penal-economico" }],
      },
      {
        label: "Mestrado Harmonização Orofacial",
        anchors: [{ label: "Ver página", href: "/mestrados/mestrado-harmonizacao-orofacial" }],
      },
    ],
  },
  {
    label: "Corpo Docente",
    href: "/corpo-docente",
    anchors: [
      { label: "Professores Direito Penal Econômico", href: "/corpo-docente#direito" },
      { label: "Professores Harmonização Orofacial", href: "/corpo-docente#hof" },
    ],
  },
  {
    label: "Eventos",
    href: "/eventos",
  },
  {
    label: "Revistas",
    href: "/revistas",
  },
  {
    label: "Contato",
    href: "/contato",
    anchors: [
      { label: "Perguntas Frequentes", href: "#faq" },
      { label: "Fale Conosco", href: "#contato" },
    ],
  },
];
