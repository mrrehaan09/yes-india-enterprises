export interface Service {
  id: string;
  title: string;
  description: string;
  bullets: string[];
  number: string;
  ctaText: string;
}

export type BlogCategory = 'All' | 'Maintenance' | 'Buying Guides' | 'Rental Tips';

export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  readTime: string;
  publishedAt: string;
  content: string[]; // Paragraphs
  subheadings?: { title: string; paragraphs: string[] }[];
  quote?: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export interface ServiceArea {
  name: string;
  status: 'Active' | 'High Demand' | 'Operational';
}

export interface Industry {
  id: string;
  name: string;
  useCase: string;
}

export interface Metric {
  value: string;
  label: string;
}
