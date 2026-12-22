export type HistoriaCategory = "resident" | "business" | "artist" | "project";

export interface HistoriaListItem {
  name: string;
  slug: string;
  category: HistoriaCategory;
  tagline: string;
  featured: boolean;
  heroPhoto: string;
  publishedAt?: string;
}

export interface HistoriaQAPair {
  question: string;
  answer: string;
}

export interface HistoriaDetail extends HistoriaListItem {
  summary: string;
  metadata?: {
    neighborhood?: string;
    profession?: string;
    yearsInCondesa?: number;
  };
  pullQuote: string;
  interview?: HistoriaQAPair[];
  secondaryPhotos?: string[];
}
