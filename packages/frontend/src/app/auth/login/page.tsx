// app/auth/login/page.tsx
'use client';

import { FormEvent, useState } from 'react';
import { api } from '@/services/api';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await api.post<{ token?: string }>(
        '/auth/login',
        { email, password },
        { auth: false },
      );

      // تصمیم امنیتی: پیشنهاد من استفاده از httpOnly cookie سمت بک‌اند است.
      // اگر بک‌اند فعلاً توکن را برمی‌گرداند و از ما می‌خواهد ذخیره کنیم:
      if (res.token) {
        localStorage.setItem('xennic_token', res.token);
      }

      // TODO: ریدایرکت به داشبورد یا صفحه قبلی
      window.location.href = '/';
    } catch (err: any) {
      setError(err.message || 'خطا در ورود');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm rounded-xl border bg-card p-6 shadow-sm"
      >
        <h1 className="text-lg font-semibold">ورود به Xennic</h1>
        <p className="mt-1 text-xs text-muted-foreground">
          لطفاً ایمیل و رمز عبور خود را وارد کنید.
        </p>

        <div className="mt-4 space-y-3">
          <div>
            <label className="block text-xs font-medium">ایمیل</label>
            <input
              type="email"
              className="mt-1 w-full rounded-md border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-xs font-medium">رمز عبور</label>
            <input
              type="password"
              className="mt-1 w-full rounded-md border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
            />
          </div>
        </div>

        {error && (
          <p className="mt-3 text-xs text-red-500">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="mt-5 w-full rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? 'در حال ورود...' : 'ورود'}
        </button>
      </form>
    </div>
  );
}
