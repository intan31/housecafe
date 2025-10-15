import { createServerClient } from "@supabase/ssr"
import { cookies } from "next/headers"

let _supabase: ReturnType<typeof createServerClient> | null = null

export function getSupabaseServer() {
  // Reuse client across calls in same request lifecycle
  if (_supabase) return _supabase

  const cookieStore = cookies()
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseKey = process.env.SUPABASE_ANON_KEY

  if (!supabaseUrl || !supabaseKey) {
    throw new Error("Supabase env vars missing: NEXT_PUBLIC_SUPABASE_URL or SUPABASE_ANON_KEY")
  }

  _supabase = createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      get: (name: string) => cookieStore.get(name)?.value,
      // In Route Handlers, set/remove typically no-ops unless you need auth flows
      set() {},
      remove() {},
    },
  })

  return _supabase
}
