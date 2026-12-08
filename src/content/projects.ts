import type { ArchiveArticle, ClientReference } from "@/types/content";

export const CLIENT_REFERENCES: ClientReference[] = [
  {
    id: "orezone",
    client: "OREZONE",
    sector: "Industrie minière — Burkina Faso",
    missions: [
      "Suivi de la mise en œuvre de la réinstallation selon les standards de la SFI",
      "Réinstallation physique des populations",
      "Relocalisation des tombes",
      "PEPP (Plan d'Engagement des Parties Prenantes) & PRMS",
    ],
    standards: ["Standards SFI (IFC)"],
    archiveSource: "ilsnousfontconfiance.php",
    archiveDate: "Archive 2022-01-17",
  },
  {
    id: "semafo",
    client: "SEMAFO",
    sector: "Industrie minière — Burkina Faso",
    missions: [
      "EIES et PAR et mise en œuvre du PAR pour plusieurs projets dont FOFINA, SUPERPIT et SIO",
      "Prescription environnementale et PSR du projet des pistes d'aérodrome de Boungou et de Mana",
      "Mise en œuvre des Plans de Suivi et de Réinstallation (PSR)",
    ],
    standards: ["EIES", "PAR / PSR"],
    archiveSource: "ilsnousfontconfiance.php",
    archiveDate: "Archive 2022-01-17",
  },
  {
    id: "windiga-energie",
    client: "WINDIGA ÉNERGIE",
    sector: "Énergies renouvelables — Projet solaire de Mana",
    missions: [
      "Réalisation de l'EIES et du PSR pour le projet solaire de Mana",
      "Mise en œuvre du Plan de Suivi et de Réinstallation (PSR)",
    ],
    standards: ["Standards SFI (IFC)", "Standards BAD"],
    archiveSource: "ilsnousfontconfiance.php",
    archiveDate: "Archive 2022-01-17",
  },
  {
    id: "endeavour-mining",
    client: "ENDEAVOUR MINING",
    sector: "Industrie minière — Mine de Houndé",
    missions: [
      "Suivi environnemental avant-projet de la mine de Houndé",
      "Étude sur l'état initial",
      "EIES du barrage minier et PAR, suivi de la mise en œuvre du PAR",
      "EIES du parc à résidus et PAR, suivi de la mise en œuvre du PAR pour l'extension de la mine",
    ],
    standards: ["EIES", "PAR"],
    archiveSource: "ilsnousfontconfiance.php",
    archiveDate: "Archive 2022-01-17",
  },
  {
    id: "gouvernement-burkina",
    client: "Gouvernement du Burkina Faso",
    sector: "Secteur public & Développement",
    missions: [
      "Référence institutionnelle mentionnée dans la rubrique « Ils nous font confiance » (détails des marchés publics non archivés).",
    ],
    standards: ["Réglementation nationale"],
    archiveSource: "ilsnousfontconfiance.php",
    archiveDate: "Archive 2022-01-17",
  },
];

export const HISTORICAL_PARTNERS_2012 = [
  { name: "Al Rajhi Saudi Group", date: "28-08-2012", source: "Archive Joomla 2013" },
  { name: "SEMAFO Énergie", date: "28-08-2012", source: "Archive Joomla 2013" },
  { name: "PINSAPO GOLD S.A.", date: "25-01-2012", source: "Archive Joomla 2013" },
];

export const ARCHIVE_ARTICLES: ArchiveArticle[] = [
  {
    slug: "kiaka-2012",
    title: "Gisement d'or de Kiaka : Un nouvel espoir pour le Burkina",
    publishedAt: "27 janvier 2012",
    author: "Armel Ilboudo",
    category: "Actualités minières (Archive 2012–2013)",
    excerpt:
      "« Volta Resources Inc », c'est le nom de la société minière située dans la région du Centre-Sud (village de Kiaka, département de Gogo, province du Zoundwéogo). Aperçu des potentialités du gisement et des engagements environnementaux et sociaux.",
    archiveSource: "index.php/9-actualites-minieres/33-gisement-dor-de-kiaka--un-nouvel-espoir-pour-le-burkina (capture du 21 juin 2013)",
    sections: [
      {
        paragraphs: [
          "« Volta Ressources INC », c'est le nom de la nouvelle société minière située dans la région du Centre-Sud. Les responsables de cette société, Guy Franceschi et Raphaël G. Zoungrana, respectivement vice-président à l'exploration et représentant national-gérant, donnent un aperçu du gisement d'or de Kiaka. Un gisement d'or qui pourrait, si son extraction et son exploitation devenaient une réalité, apporter au Burkina en général, et aux habitants de la région concernée en particulier, un plus sur le plan économique et en matière d'offre d'emplois. Selon les prévisions, plus de 3 millions d'onces d'or (plus de 90 tonnes) sont attendues de l'extraction des ressources minières de cette zone.",
          "Les ressources minières au Burkina se révèlent de plus en plus intéressantes et cela est un signe encourageant et prometteur pour notre pays qui pourrait un jour se placer parmi les pays à grande capacité de production, d'exploitation et de commercialisation de ces ressources. Le sous-sol burkinabè regorge de métaux précieux disponibles à teneur appréciable et économiquement rentables : manganèse de Tambao et de Kiéré, or de Pourra, d'Essakane, de Yalgo, d'Arbinda et de Mana, bauxite de Kaya, cuivre du Poni, du Ganzourgou, du Sanmatenga, zinc de Perkoa. C'est le cas du gisement d'or du village de Kiaka, dans le département de Gogo, province du Zoundwéogo.",
        ],
      },
      {
        heading: "Un gisement à potentialités fort appréciables",
        paragraphs: [
          "L'exploration des ressources minières de Kiaka remonte à 2004, conduite à l'époque par Rand Gold, avant d'être rétrocédée à « Volta Resources Inc » en septembre 2009. Plus de 70 000 m de forages ont été exécutés sur un corps unique d'environ 1,5 km de long sur 100 à 200 m de large, dépassant 400 m de profondeur, avec une teneur estimée à un peu plus de 1 g/t (3 018 000 onces mesurées et indiquées et plus de 1 250 000 onces inférées).",
          "Des études d'impact environnemental et social ainsi que de préfaisabilité et faisabilité étaient alors engagées en vue d'un partenariat « gagnant-gagnant » entre l'État burkinabè et Volta Resources Inc.",
        ],
      },
      {
        heading: "Maîtriser l'impact environnemental et promouvoir les compétences locales",
        paragraphs: [
          "Des études ont été menées avec les autorités locales, les populations concernées et un représentant du ministère de l'Environnement et du Développement durable (MEDD) dans le Zoundwéogo, incluant un forage d'eau, une pépinière villageoise et le projet d'un dispensaire.",
          "Raphaël Zoungrana soulignait l'implication des autorités locales (gouverneur, haut-commissaire, préfet, maire de Gogo), le recours au marché local pour les achats et l'emploi d'environ 105 personnes privilégiant les compétences nationales.",
        ],
      },
    ],
  },
];

export const ARCHIVE_HEADLINES_2012 = [
  {
    title: "Mine d'or de Mana : La responsabilité sociale n'est pas un vain mot",
    date: "Archive 2012–2013",
    excerpt: "Mise en activité en 2008, la mine d'or de Mana est la deuxième plus… (article complet non archivé).",
  },
  {
    title: "Bagrépôle : La grand-messe des investisseurs avant le début des travaux",
    date: "Archive 2012–2013",
    excerpt: "Convaincre les acteurs économiques à investir dans le pôle de croissance de Bagré… (article complet non archivé).",
  },
  {
    title: "Sécurité en Afrique de l'Ouest : les sociétés minières interpellées",
    date: "01-02-2012",
    excerpt: "« La sécurité dans la sous-région ouest-africaine ne préoccupe pas que les pouvoirs publics… » (article complet non archivé).",
  },
  {
    title: "Le drame de Konkera, une année révolue",
    date: "27-01-2012",
    excerpt: "Il y a une année que le site d'orpaillage de Konkera a connu un drame sans précédent… (article complet non archivé).",
  },
  {
    title: "Ampella mining gold sarl investit sur le social",
    date: "24-01-2012",
    excerpt: "La Direction provinciale de l'enseignement de base du Noumbiel a abrité le 14 octobre 2011 une cérémonie de remise de fournitures scolaires… (article complet non archivé).",
  },
];
