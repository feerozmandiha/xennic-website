// app/articles/[slug]/page.tsx
import type { Metadata, ResolvingMetadata } from 'next';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { api } from '@/services/api';
import type { ArticleDetail } from '@/types/article-detail';

interface Props {
  params: { slug: string };
}

async function fetchArticle(slug: string): Promise<ArticleDetail> {
  return api.get<ArticleDetail>(`/articles/${slug}`);
}

export async function generateMetadata(
  { params }: Props,
  _parent: ResolvingMetadata,
): Promise<Metadata> {
  try {
    const article = await fetchArticle(params.slug);
    return {
      title: `${article.title} – مقالات Xennic`,
      description: article.summary?.slice(0, 150),
    };
  } catch {
    return {
      title: 'مقاله یافت نشد – Xennic',
      description: 'مقاله درخواست شده در دسترس نیست.',
    };
  }
}

export default async function ArticlePage({ params }: Props) {
  const article = await fetchArticle(params.slug);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-4 py-8">
        <article>
          <h1 className="text-xl font-bold sm:text-2xl">{article.title}</h1>
          <div className="mt-2 flex items-center gap-2 text-[11px] text-muted-foreground">
            <time>
              {new Date(article.createdAt).toLocaleDateString('fa-IR')}
            </time>
            {article.relatedCalculations?.length ? (
              <span>• {article.relatedCalculations.length} ابزار محاسباتی مرتبط</span>
            ) : null}
          </div>

          {/* TODO: نوع محتوا را با دستیار ۴ هماهنگ می‌کنیم (HTML / Markdown) */}
          <div className="prose prose-sm mt-6 max-w-none prose-headings:scroll-mt-20 prose-invert:dark">
            {/* موقت: اگر content را HTML دریافت می‌کنیم */}
            <div
              dangerouslySetInnerHTML={{ __html: article.content }}
            />
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
