export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

export interface ExpertiseDomain {
  id: string;
  title: string;
  category: "ingénierie-minière" | "environnement-social" | "gouvernance-qualité" | "logistique-sécurité";
  summary: string;
  details: string[];
  subSections?: {
    title: string;
    items: string[];
  }[];
  sourceNote: string;
}

export interface StandardDocument {
  id: string;
  title: string;
  shortName: string;
  description: string;
  fileUrl: string;
  fileName: string;
  fileSizeLabel: string;
  archiveDate: string;
}

export interface ClientReference {
  id: string;
  client: string;
  sector: string;
  missions: string[];
  standards: string[];
  archiveSource: string;
  archiveDate: string;
}

export interface ArchiveArticle {
  slug: string;
  title: string;
  publishedAt: string;
  author: string;
  category: string;
  excerpt: string;
  sections: {
    heading?: string;
    paragraphs: string[];
  }[];
  archiveSource: string;
}
