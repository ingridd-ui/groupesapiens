import type { NavItem } from "@/types/content";

export const SITE_CONFIG = {
  name: "Groupe Sapiens International",
  shortName: "Groupe Sapiens",
  mottoLogo: "Autre Vision du monde",
  mottoFooter: "Ensemble relevons le défi !",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://groupesapiens.com",
  location: "Basé au Burkina Faso — Activités dans la sous-région ouest-africaine",
  description:
    "Ingénierie minière, études d'impacts environnementaux et sociaux (EIES/PAR), développement durable, management de la qualité et logistique en Afrique de l'Ouest.",
  contactArchive: {
    address: "01 BP 15 55 OUAGADOUGOU 01, BURKINA FASO (Afrique de l'Ouest)",
    email: "info@groupesapiens.com",
    phones: ["(+226) 72 85 00 03", "(+226) 70 24 77 12"],
    archiveNote:
      "Coordonnées issues des archives de 2015 (groupesapiens.com/contact.php) — à confirmer par la direction avant mise en production.",
  },
} as const;

export const MAIN_NAV: NavItem[] = [
  { label: "Accueil", href: "/" },
  { label: "Le Groupe", href: "/le-groupe" },
  { label: "Domaines d'intervention", href: "/domaines-intervention" },
  { label: "Projets & Réalisations", href: "/projets-et-realisations" },
  { label: "Publications & Ressources", href: "/publications-et-ressources" },
  { label: "Archives", href: "/archives" },
  { label: "Contact", href: "/contact" },
];

export const ABOUT_TEAM_ITEMS: string[] = [
  "Des ingénieurs dans les domaines des mines (environnement et ingénierie minière), des géologues, des géophysiciens, des techniciens et des ingénieurs en génie civil ;",
  "Des sociologues et des ingénieurs du développement rural pétris d'expérience et ayant une parfaite conscience des normes et régulations internationales ;",
  "Des logisticiens ;",
  "Et l'assurance de la qualité et de l'excellence : « QUALITÉ ET EXCELLENCE sont nos préoccupations. Nous donnons le maximum de nous-mêmes pour que notre prestation soit toujours de qualité à la hauteur de vos attentes. »",
];

export const VISION_MISSION = {
  vision:
    "Nous pensons que l'exploitation des ressources naturelles ainsi que les grands projets de développement, nonobstant leurs impacts sur les communautés et l'environnement, peuvent contribuer avec une expertise adéquate à améliorer les conditions de vie des acteurs et accélérer le développement durable.",
  mission:
    "C'est pourquoi nous plaidons pour une consultation des acteurs et une expertise adéquates en matière d'environnement, de social et de développement durable.",
  principle: "Favoriser un environnement gagnant entre les acteurs.",
  modernHuman: {
    intro: "L'homme moderne se distingue :",
    points: [
      "Par la complexité de ses réalisations et relations",
      "Par l'importance de l'apport culturel dans le développement",
    ],
    outro: "Voilà pourquoi nous croyons à lui.",
  },
};
