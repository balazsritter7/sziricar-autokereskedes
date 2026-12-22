export function isSupabaseConfigured() {
  if (process.env.NEXT_PUBLIC_DEMO_STATIC === "1") return false;
  return Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
}
