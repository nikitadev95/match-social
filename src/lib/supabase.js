import { createClient } from '@supabase/supabase-js'

const url = (import.meta.env.VITE_SUPABASE_URL ?? '').trim()
const key = (import.meta.env.VITE_SUPABASE_ANON_KEY ?? '').trim()

export const supabaseConfigurado =
  url.startsWith('https://') && key.length > 20 && !url.includes('TU-PROYECTO')

export const supabase = supabaseConfigurado
  ? createClient(url, key, { auth: { persistSession: true, autoRefreshToken: true } })
  : null
