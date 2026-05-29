// src/components/home/Hero.tsx
import Link from 'next/link';

export function Hero() {
  return (
    <section className="border-b bg-gradient-to-b from-background to-muted/40">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-4 py-16 text-center md:flex-row md:text-right">
        <div className="flex-1 space-y-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Xennic Platform
          </p>
          <h1 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            پلتفرم هوشمند{' '}
            <span className="text-primary">محاسبات و دانش تخصصی</span>
          </h1>
          <p className="max-w-xl text-sm text-muted-foreground sm:text-base">
            Xennic ترکیبی از ابزارهای محاسباتی، مقالات تخصصی و مشاوره حرفه‌ای
            برای مهندسان و پژوهشگران است؛ یک هاب متمرکز برای تصمیم‌گیری دقیق‌تر.
          </p>

          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/calculations"
              className="rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow hover:bg-primary/90"
            >
              شروع محاسبات
            </Link>
            <Link
              href="/articles"
              className="rounded-md border px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-muted"
            >
              مرور مقالات
            </Link>
          </div>
        </div>

        <div className="flex-1">
          {/* Placeholder برای گراف/تصویر */}
          <div className="mx-auto h-48 w-72 rounded-2xl border bg-gradient-to-br from-primary/15 via-primary/5 to-transparent shadow-md sm:h-64 sm:w-80 lg:h-72 lg:w-96" />
        </div>
      </div>
    </section>
  );
}
