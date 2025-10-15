// Database utility functions
// Note: Connect Supabase or Neon from Project Settings to use these functions

export interface MenuItem {
  id: number
  nama: string
  kategori: string
  harga: number
  deskripsi: string
  gambar: string
  created_at?: string
}

export interface Reservasi {
  id?: number
  nama: string
  email: string
  telepon: string
  tanggal: string
  jam: string
  jumlah_orang: number
  catatan?: string
  created_at?: string
}

export interface Saran {
  id?: number
  nama: string
  email: string
  pesan: string
  created_at?: string
}

export interface Contact {
  id?: number
  nama: string
  email: string
  pesan: string
  created_at?: string
}

// Helper function to get database client
// This will work once you connect Supabase or Neon
export async function getDbClient() {
  // For Supabase
  if (process.env.NEXT_PUBLIC_SUPABASE_URL) {
    const { createClient } = await import("@supabase/supabase-js")
    return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!)
  }

  // For Neon
  if (process.env.DATABASE_URL) {
    const { neon } = await import("@neondatabase/serverless")
    return neon(process.env.DATABASE_URL)
  }

  throw new Error("No database configured. Please connect Supabase or Neon from Project Settings.")
}
