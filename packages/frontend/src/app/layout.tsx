// app/layout.tsx
import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Xennic – پلتفرم هوشمند محاسبات و مقالات تخصصی',
  description:
    'Xennic پلتفرمی برای محاسبات تخصصی، مقالات علمی و ابزارهای تحلیلی برای مهندسان و متخصصان است.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <body className="min-h-screen bg-background text-foreground transition-colors">
        {children}
      </body>
    </html>
  );
}
