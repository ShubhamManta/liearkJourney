import { createClient, SupabaseClient } from "@supabase/supabase-js";

let cachedClient: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient {
  if (cachedClient) return cachedClient;

  const rawSupabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
  // Strip "/rest/v1" if present so storage endpoints resolve against the project root
  const supabaseUrl = rawSupabaseUrl
    .trim()
    .replace(/\/rest\/v1\/?$/i, "")
    .replace(/\/+$/, "");
  const supabaseKey = (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "").trim();

  if (!supabaseUrl || !supabaseKey) {
    throw new Error(
      "Supabase is not configured. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to your .env file."
    );
  }

  cachedClient = createClient(supabaseUrl, supabaseKey);
  return cachedClient;
}
