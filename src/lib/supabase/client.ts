import { createClient, type SupabaseClient } from "@supabase/supabase-js";

type BrowserGlobal = typeof globalThis & {
  __saturnoSupabaseClient?: SupabaseClient | null;
};

function isValidSupabaseUrl(value: string) {
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:" && parsed.hostname.endsWith(".supabase.co");
  } catch {
    return false;
  }
}

export function getSupabaseClient() {
  const globalRef = globalThis as BrowserGlobal;
  if (globalRef.__saturnoSupabaseClient !== undefined) {
    return globalRef.__saturnoSupabaseClient;
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const publicKey =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!url || !publicKey || !isValidSupabaseUrl(url)) {
    globalRef.__saturnoSupabaseClient = null;
    return null;
  }

  globalRef.__saturnoSupabaseClient = createClient(url, publicKey);
  return globalRef.__saturnoSupabaseClient;
}

/** Cliente server-side con service role key (bypasea RLS). Solo usar en Server Components y Route Handlers. */
export function getSupabaseAdmin() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) return null;
  return createClient(url, serviceKey, { auth: { persistSession: false } });
}
