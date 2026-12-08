import type { ExpertiseDomain } from "@/types/content";

export const EXPERTISE_DOMAINS: ExpertiseDomain[] = [
  {
    id: "mine",
    title: "Ingénierie Minière & Géosciences",
    category: "ingénierie-minière",
    summary:
      "Avec nos ingénieurs pétris d'expérience, le Groupe Sapiens conduit pour vous les travaux techniques d'exploration, de géophysique, de géochimie et de géotechnique.",
    details: [],
    subSections: [
      {
        title: "La Géophysique",
        items: ["Gravimétrie", "Géomagnétisme", "Sismologie", "Résistivité apparente"],
      },
      {
        title: "La Géochimie",
        items: [
          "Géochimie minière",
          "Géochimie environnementale",
          "Géochimie isotopique",
          "Géochimie dynamique",
        ],
      },
      {
        title: "La Géotechnique",
        items: [
          "Dimensionnement des ouvrages et prévention des risques naturels dans les domaines des carrières, des bâtiments et du génie civil",
        ],
      },
      {
        title: "L'Exploration géologique",
        items: ["Recherche géologique", "Estimation des réserves", "Calculs économiques"],
      },
    ],
    sourceNote: "Source : expertise-et-services.php (archives 2015–2022)",
  },
  {
    id: "grands-projets",
    title: "Grands Projets de Développement",
    category: "environnement-social",
    summary:
      "Études d'impacts environnementaux et socio-économiques (EIES) et plans d'action de réinstallation (PAR/PSR) pour les infrastructures majeures.",
    details: ["Barrages", "Irrigation à grande échelle", "Routes et infrastructures de transport"],
    sourceNote: "Source : expertise-et-services.php (archives 2015–2022)",
  },
  {
    id: "developpement-durable",
    title: "Développement Durable",
    category: "environnement-social",
    summary:
      "Accompagnement stratégique et opérationnel pour concilier performance économique, équité sociale et préservation des écosystèmes.",
    details: [
      "Études environnementales et sociales",
      "Élaboration de plans de développement intégré",
      "Suivi-évaluation de programmes et projets",
      "Recherches appliquées",
    ],
    sourceNote: "Source : expertise-et-services.php (archives 2015–2022)",
  },
  {
    id: "renforcement-capacites",
    title: "Renforcement des Capacités",
    category: "environnement-social",
    summary:
      "Transfert de compétences et accompagnement des équipes opérationnelles comme des communautés riveraines.",
    details: [
      "Formations des employés",
      "Renforcement des capacités communautaires",
    ],
    sourceNote: "Source : expertise-et-services.php (archives 2015–2022)",
  },
  {
    id: "logistique-miniere",
    title: "Logistique Minière",
    category: "logistique-sécurité",
    summary:
      "Solutions logistiques dédiées aux opérations d'exploration et d'exploitation minière en Afrique de l'Ouest.",
    details: [
      "Transport du matériel minier",
      "Location d'engins lourds",
      "Transport du personnel",
    ],
    sourceNote: "Source : expertise-et-services.php (archives 2015–2022)",
  },
  {
    id: "plaidoyer",
    title: "Plaidoyer & Dialogue des Acteurs",
    category: "gouvernance-qualité",
    summary:
      "Assistance stratégique pour faire évoluer les politiques et décisions publiques ou sectorielles dans l'intérêt commun.",
    details: [
      "Accompagnement au niveau local, national et international",
      "Médiation et consultation des parties prenantes",
      "Valorisation de l'apport culturel dans le développement",
    ],
    sourceNote: "Source : expertise-et-services.php (archives 2015–2022)",
  },
  {
    id: "management-qualite",
    title: "Management de la Qualité & Conformité RSE",
    category: "gouvernance-qualité",
    summary:
      "Mise en place de systèmes de management de la qualité, politiques d'entreprise et appropriation des grands référentiels internationaux.",
    details: [
      "ISO 14001 (gestion de l'environnement)",
      "ISO 9000 (management de la qualité)",
      "ISO 26000 (responsabilité sociétale)",
      "Norme OHSAS (santé et sécurité au travail)",
      "Critères de performance SFI (IFC), Principes de l'Équateur, ICMM/AMC, Principes Volontaires, Processus de Kimberley, E3 Plus, Principes de l'OCDE",
    ],
    sourceNote: "Source : expertise-et-services.php (archives 2015–2022)",
  },
  {
    id: "equipements-protection",
    title: "Équipements de Protection & Sécurité",
    category: "logistique-sécurité",
    summary:
      "Fourniture de matériel de sécurité individuelle (EPI) et de sécurité collective adapté aux environnements industriels et miniers.",
    details: [],
    subSections: [
      {
        title: "Équipements de protection individuelle (EPI)",
        items: [
          "Casques",
          "Lunettes de protection",
          "Gants de sécurité",
          "Bouchons d'oreille",
          "Masques à poussière",
          "Gilets réfléchissants",
          "Bottes et chaussures de sécurité",
          "Torches de nuit",
        ],
      },
      {
        title: "Équipements de sécurité collective",
        items: ["Extincteurs", "Absorbants", "Luxmètres"],
      },
    ],
    sourceNote: "Source : expertise-et-services.php (archives 2015–2022)",
  },
];
