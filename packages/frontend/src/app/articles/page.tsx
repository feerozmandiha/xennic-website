import type { Metadata } from 'next';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { api } from '@/services/api';
import type { Article } from '@/types/article';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'مقالات – Xennic',
  description: 'آرشیو مقالات تخصصی Xennic در حوزه محاسبات، مهندسی و تحلیل داده.',
};

export default async function ArticlesPage() {
  // مدیریت هوشمندانه دریافت داده: ابتدا فرض می‌کنیم آرایه خالی است
  const response = await api.get<any>('/articles');
  
  // بررسی اینکه آیا پاسخ به صورت {items: []} است یا مستقیم []
  const articles: Article[] = response?.items || (Array.isArray(response) ? response : []);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground" dir="rtl">
      <Header />
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-8">
        <h1 className="text-2xl font-bold sm:text-3xl">مقالات تخصصی Xennic</h1>
        <p className="mt-2 text-sm text-muted-foreground sm:text-base">
          مجموعه‌ای از مقالات کاربردی برای مهندسان و پژوهشگران.
        </p>

        {articles.length === 0 ? (
          <div className="mt-12 flex flex-col items-center justify-center rounded-2xl border-2 border-dashed p-12 text-center">
            <div className="text-4xl">📚</div>
            <h3 className="mt-4 text-lg font-medium">مقاله‌ای یافت نشد</h3>
            <p className="text-sm text-muted-foreground">بخش مقالات توسط تیم محتوا در حال به‌روزرسانی است.</p>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <article key={article.id} className="group relative flex flex-col rounded-xl border bg-card p-5 shadow-sm transition-all hover:shadow-md">
                <h2 className="text-lg font-bold group-hover:text-primary transition-colors">
                  <Link href={`/articles/${article.slug}`}>{article.title}</Link>
                </h2>
                <p className="mt-3 line-clamp-3 text-sm text-muted-foreground leading-relaxed">
                  {article.summary}
                </p>
                <div className="mt-auto pt-5 flex items-center justify-between text-xs text-muted-foreground border-t">
                  <span>{new Date(article.createdAt).toLocaleDateString('fa-IR')}</span>
                  <Link href={`/articles/${article.slug}`} className="font-bold text-primary hover:underline">
                    ادامه مطلب ←
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
