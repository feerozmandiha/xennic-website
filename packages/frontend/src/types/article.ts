// src/types/article.ts
export interface Article {
  id: number;
  title: string;
  slug: string;
  summary: string;
  createdAt: string;
  relatedCalculations?: string[]; // طبق تعریف فاز ۱
}
