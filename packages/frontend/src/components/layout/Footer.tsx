// src/components/layout/Footer.tsx
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="mt-10 border-t bg-muted/40">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-semibold text-foreground">Xennic</p>
          <p className="mt-1">
            پلتفرم محاسبات، مقالات تخصصی و مشاوره برای متخصصان.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <span>تماس: contact@xennic.local</span>
          <Link href="/legal/privacy" className="hover:text-foreground">
            حریم خصوصی
          </Link>
          <Link href="/legal/terms" className="hover:text-foreground">
            قوانین استفاده
          </Link>
        </div>
      </div>
    </footer>
  );
}
