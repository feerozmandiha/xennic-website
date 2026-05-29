// src/components/home/LatestArticles.tsx
import Link from 'next/link';
import { api } from '@/services/api';
import type { Article } from '@/types/article';

async function fetchLatestArticles(): Promise<Article[]> {
  const data = await api.get<{ items: Article[] }>('/articles?limit=3');
  return data.items;
}

export async function LatestArticles() {
  let articles: Article[] = [];

  try {
    articles = await fetchLatestArticles();
  } catch {
    // در صفحه Home فقط سایلنت fail و نمایش پیام دوستانه
  }

  if (!articles.length) {
    return null;
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-lg font-semibold sm:text-xl">
          آخرین مقالات Xennic
        </h2>
        <Link
          href="/articles"
          className="text-xs font-medium text-primary hover:text-primary/80"
        >
          مشاهده همه
        </Link>
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-3">
        {articles.map((article) => (
          <article
            key={article.id}
            className="flex flex-col rounded-xl border bg-card p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <h3 className="line-clamp-2 text-sm font-semibold">
              <Link href={`/articles/${article.slug}`}>{article.title}</Link>
            </h3>
            <p className="mt-2 line-clamp-3 text-xs text-muted-foreground">
              {article.summary}
            </p>
            <div className="mt-3 flex items-center justify-between text-[11px] text-muted-foreground">
              <time>
                {new Date(article.createdAt).toLocaleDateString('fa-IR')}
              </time>
              <Link
                href={`/articles/${article.slug}`}
                className="font-medium text-primary hover:text-primary/80"
              >
                ادامه
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
