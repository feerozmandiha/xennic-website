// app/page.tsx
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/home/Hero';
import { LatestArticles } from '@/components/home/LatestArticles';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Xennic – خانه',
  description:
    'صفحه اصلی پلتفرم Xennic؛ دسترسی سریع به محاسبات تخصصی، مقالات و مشاوره حرفه‌ای.',
};

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        {/* وقتی API آماده شد، این بخش آخرین مقالات را نشان می‌دهد */}
        <LatestArticles />
      </main>
      <Footer />
    </div>
  );
}
