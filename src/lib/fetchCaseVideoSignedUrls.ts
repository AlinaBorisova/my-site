/**
 * Запрашивает у Edge Function подписанные URL для объектов в приватном Storage.
 * Нужны VITE_SUPABASE_URL и VITE_SUPABASE_ANON_KEY (публичные, в .env).
 */
export async function fetchCaseVideoSignedUrls(
  bucket: string,
  paths: string[],
): Promise<string[]> {
  const baseUrl = import.meta.env.VITE_SUPABASE_URL?.replace(/\/$/, '');
  const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
  if (!baseUrl || !anonKey) {
    throw new Error(
      'Задайте VITE_SUPABASE_URL и VITE_SUPABASE_ANON_KEY в .env для подписанных видео.',
    );
  }

  const res = await fetch(`${baseUrl}/functions/v1/sign-case-video`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${anonKey}`,
      apikey: anonKey,
    },
    body: JSON.stringify({ bucket, paths }),
  });

  if (!res.ok) {
    let detail = '';
    try {
      const j = (await res.json()) as { error?: string };
      detail = j.error ?? '';
    } catch {
      detail = await res.text();
    }
    throw new Error(detail || `Ошибка ${res.status}`);
  }

  const data = (await res.json()) as { urls: string[] };
  if (!Array.isArray(data.urls) || data.urls.length !== paths.length) {
    throw new Error('Некорректный ответ функции подписи');
  }
  return data.urls;
}
