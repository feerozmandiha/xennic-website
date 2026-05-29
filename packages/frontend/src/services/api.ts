const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://backend:3000';

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

interface RequestOptions extends RequestInit {
  auth?: boolean;
}

async function request<T>(
  path: string,
  method: HttpMethod = 'GET',
  options: RequestOptions = {},
): Promise<T | null> { // تغییر به T | null برای مدیریت خطا
  const url = `${BASE_URL}${path}`;
  const headers = new Headers(options.headers);
  
  if (!headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  if (options.auth && typeof window !== 'undefined') {
    const token = localStorage.getItem('xennic_token');
    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }
  }

  try {
    const res = await fetch(url, {
      ...options,
      method,
      headers,
    });

    if (!res.ok) {
      console.warn(`Fetch error: ${res.status} on ${path}`);
      return null; 
    }

    return (await res.json()) as T;
  } catch (error) {
    console.error(`Network error on ${path}:`, error);
    return null; // برگرداندن نال در صورت قطع بودن بک‌اِند
  }
}

export const api = {
  get: <T>(path: string, options?: RequestOptions) => request<T>(path, 'GET', options),
  post: <T>(path: string, body?: unknown, options?: RequestOptions) =>
    request<T>(path, 'POST', { ...options, body: body ? JSON.stringify(body) : undefined }),
  // ... بقیه متدها مشابه هستند
};
