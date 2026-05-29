'use client';

import Link from 'next/link';
import { useTheme } from '@/hooks/useTheme';
import { useEffect, useState } from 'react';

const navItems = [
  { href: '/articles', label: 'مقالات' },
  { href: '/calculations', label: 'محاسبات' },
  { href: '/consulting', label: 'مشاوره' },
  { href: '/shop', label: 'فروشگاه' },
];

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // جلوگیری از خطای Hydration در Next.js برای تم
  useEffect(() => setMounted(true), []);

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 h-16">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl font-black tracking-tighter text-primary">XENNIC</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden gap-8 text-sm font-semibold md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-muted-foreground transition-colors hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button
            onClick={toggleTheme}
            className="flex h-9 w-9 items-center justify-center rounded-lg border bg-card transition-colors hover:bg-muted"
            aria-label="تغییر تم"
          >
            {!mounted ? '...' : theme === 'light' ? '🌙' : '🌞'}
          </button>
          
          <Link
            href="/auth/login"
            className="hidden rounded-full bg-primary px-5 py-2 text-xs font-bold text-primary-foreground transition-transform hover:scale-105 active:scale-95 md:inline-block"
          >
            ورود به پنل
          </Link>
        </div>
      </div>
    </header>
  );
}
