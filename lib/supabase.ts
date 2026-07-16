import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Client for use in the browser / client components.
// Safe to call even before env vars are set — throws only when actually used.
export function getSupabaseClient() {
  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error(
      "Supabase env vars are not set. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local."
    );
  }
  return createClient(supabaseUrl, supabaseAnonKey);
}

// Server-only client using the service role key, for trusted server actions
// (e.g. API routes writing contact/wholesale submissions).
export function getSupabaseServiceClient() {
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !serviceKey) {
    throw new Error(
      "Supabase service credentials are not set. Add SUPABASE_SERVICE_ROLE_KEY to .env.local."
    );
  }
  return createClient(supabaseUrl, serviceKey, {
    auth: { persistSession: false },
  });
}

/*
Suggested Supabase schema (run in the SQL editor):

create table contact_submissions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  type text not null check (type in ('general', 'wholesale')),
  name text not null,
  email text not null,
  business_name text,
  message text not null
);
*/
