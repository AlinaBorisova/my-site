import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.49.8';

const corsHeaders: Record<string, string> = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const DEFAULT_EXPIRES = 600;

function sanitizePath(p: string): string | null {
  const t = p.trim();
  if (!t || t.includes('..') || t.startsWith('/')) return null;
  return t;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }

  const supabaseUrl = Deno.env.get('SUPABASE_URL');
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (!supabaseUrl || !serviceKey) {
    return new Response(JSON.stringify({ error: 'Server misconfigured' }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }

  let body: { bucket?: string; paths?: string[]; expiresIn?: number };
  try {
    body = await req.json();
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid JSON' }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }

  const bucket = typeof body.bucket === 'string' ? body.bucket.trim() : '';
  const pathsIn = Array.isArray(body.paths) ? body.paths : [];
  const expiresIn =
    typeof body.expiresIn === 'number' && body.expiresIn >= 60 && body.expiresIn <= 3600
      ? body.expiresIn
      : DEFAULT_EXPIRES;

  if (!bucket || pathsIn.length === 0 || pathsIn.length > 8) {
    return new Response(JSON.stringify({ error: 'Invalid bucket or paths' }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }

  const paths: string[] = [];
  for (const p of pathsIn) {
    if (typeof p !== 'string') {
      return new Response(JSON.stringify({ error: 'Invalid path' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }
    const s = sanitizePath(p);
    if (!s) {
      return new Response(JSON.stringify({ error: 'Invalid path' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }
    paths.push(s);
  }

  const supabase = createClient(supabaseUrl, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const urls: string[] = [];
  for (const path of paths) {
    const { data, error } = await supabase.storage.from(bucket).createSignedUrl(path, expiresIn);
    if (error || !data?.signedUrl) {
      return new Response(
        JSON.stringify({ error: error?.message ?? 'Failed to sign URL' }),
        { status: 502, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
      );
    }
    urls.push(data.signedUrl);
  }

  return new Response(JSON.stringify({ urls, expiresIn }), {
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });
});
