export type CategoryId =
  | 'all'
  | 'dan-cu'
  | 'nong-lam-thuy'
  | 'cong-nghiep'
  | 'dich-vu'
  | 'vung-kinh-te'
  | 'bien-dao-lien-ket';

export interface CategoryMeta {
  id: CategoryId;
  label: string;
  shortLabel: string;
}

export interface KnowledgePoint {
  label: string;
  detail: string;
}

export interface QuizQuestion {
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface FlashCard {
  id: string; // "01" .. "30"
  category: Exclude<CategoryId, 'all'>;
  topic: string;
  title: string;
  region: string;
  shortDesc: string;
  keyTakeaway: string;
  image: string;
  videoUrl: string;
  knowledge: [KnowledgePoint, KnowledgePoint, KnowledgePoint, KnowledgePoint];
  quiz: QuizQuestion[];
}

export interface CardOverride {
  title?: string;
  region?: string;
  shortDesc?: string;
  keyTakeaway?: string;
  image?: string;
  videoUrl?: string;
  knowledge?: [KnowledgePoint, KnowledgePoint, KnowledgePoint, KnowledgePoint];
}

export type OverridesMap = Record<string, CardOverride>;
