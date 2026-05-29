// src/types/article-detail.ts
import type { Article } from './article';

export interface ArticleDetail extends Article {
  content: string; // می‌تواند Markdown یا HTML باشد؛ بعداً با دستیار ۴ هماهنگ می‌کنیم
}
