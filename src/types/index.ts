export type RoutePath =
  | '/'
  | '/que-hacemos'
  | '/biblioteca'
  | '/proyecto'
  | '/participa'
  | '/recursos'
  | '/guias'
  | '/nutridiversa-te-escucha'
  | '/te-escucha'
  | '/conocenos'
  | '/asociacion'
  | '/contacto'
  | '/transparencia'
  | '/privacidad'
  | '/aviso-legal'
  | '/cookies'
  | '/accesibilidad';

export type TextScale = '100' | '115' | '130';

export type ContactProfileTab = 'ayudar' | 'socio' | 'entidad' | 'general' | 'familia';

export interface BoardMember {
  id: string;
  name: string;
  role: string;
  shortRole: string;
  duty: string;
  education?: string;
  bio: string;
  easyReadingBio?: string;
}

export interface LibraryCategory {
  id: string;
  anchorId: string;
  name: string;
}

export interface LibraryResourceLink {
  label: string;
  url: string;
  isPrimary?: boolean;
}

export interface LibraryResourceCard {
  id: number;
  categoryId: string;
  categoryName: string;
  title: string;
  targetAudience: string; // Para quién
  summary: string; // Resumen de NutriDiversa
  whereToStart: string; // Por dónde empezar
  source: string; // Fuente
  links: LibraryResourceLink[];
  reviewDate?: string; // Fecha de revisión
  internalNote?: string; // Para la persona responsable de la web
  pendingValidation?: boolean;
  isInternalTechnicalRef?: boolean;
  clinicalNotice?: string;
  // Campos retrocompatibles opcionales:
  entity?: string;
  metadata?: string;
  url?: string;
}

export interface GuideArticle {
  id: string;
  title: string;
  slug: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  excerpt: string;
  simpleSummary: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
  sources: string[];
  limitsNote: string;
}

export interface UpcomingGuide {
  id: string;
  title: string;
  statusTag: string;
  description: string;
}

export interface OfficialDocument {
  id: string;
  title: string;
  version: string;
  date: string;
  pages: string;
  fileName: string;
  downloadUrl: string;
  summary: string;
  simpleSummary: string;
}

export interface GuideResource {
  id: string;
  title: string;
  category: string;
  format: string;
  pages: number;
  updatedAt: string;
  summary: string;
  easyReadingSummary: string;
  highlights: string[];
  contentPreview?: string[];
  downloadUrl?: string;
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  excerpt: string;
  easyReadingExcerpt: string;
  content: string[];
  easyReadingContent: string[];
  tags: string[];
}
