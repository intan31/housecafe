"use server"

import type { MenuItem, Reservasi, Saran, Contact } from "./db"

// Menu Actions
export async function getMenuItems(kategori = "all"): Promise<MenuItem[]> {
  try {
    // Check for Supabase
    if (process.env.NEXT_PUBLIC_SUPABASE_URL) {
      const { createClient } = await import("@supabase/supabase-js")
      const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!)

      let query = supabase.from("menu").select("*").order("kategori").order("nama")

      if (kategori !== "all") {
        query = query.eq("kategori", kategori)
      }

      const { data, error } = await query

      if (error) throw error
      return data || []
    }

    // Check for Neon
    if (process.env.DATABASE_URL) {
      const { neon } = await import("@neondatabase/serverless")
      const sql = neon(process.env.DATABASE_URL)

      if (kategori === "all") {
        const result = await sql`SELECT * FROM menu ORDER BY kategori, nama`
        return result as MenuItem[]
      } else {
        const result = await sql`SELECT * FROM menu WHERE kategori = ${kategori} ORDER BY nama`
        return result as MenuItem[]
      }
    }

    return []
  } catch (error) {
    console.error("[v0] Error fetching menu items:", error)
    return []
  }
}

// Reservation Actions
export async function createReservasi(data: Reservasi): Promise<{ success: boolean; message: string }> {
  try {
    // Check for Supabase
    if (process.env.NEXT_PUBLIC_SUPABASE_URL) {
      const { createClient } = await import("@supabase/supabase-js")
      const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!)

      const { error } = await supabase.from("reservasi").insert([data])

      if (error) throw error
      return { success: true, message: "Reservasi berhasil dibuat!" }
    }

    // Check for Neon
    if (process.env.DATABASE_URL) {
      const { neon } = await import("@neondatabase/serverless")
      const sql = neon(process.env.DATABASE_URL)

      await sql`
        INSERT INTO reservasi (nama, email, telepon, tanggal, jam, jumlah_orang, catatan)
        VALUES (${data.nama}, ${data.email}, ${data.telepon}, ${data.tanggal}, ${data.jam}, ${data.jumlah_orang}, ${data.catatan || null})
      `

      return { success: true, message: "Reservasi berhasil dibuat!" }
    }

    return { success: false, message: "Database belum terhubung. Silakan hubungkan dari Project Settings." }
  } catch (error) {
    console.error("[v0] Error creating reservation:", error)
    return { success: false, message: "Terjadi kesalahan. Silakan coba lagi." }
  }
}

// Suggestion Actions
export async function createSaran(data: Saran): Promise<{ success: boolean; message: string }> {
  try {
    // Check for Supabase
    if (process.env.NEXT_PUBLIC_SUPABASE_URL) {
      const { createClient } = await import("@supabase/supabase-js")
      const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!)

      const { error } = await supabase.from("saran").insert([data])

      if (error) throw error
      return { success: true, message: "Terima kasih atas saran Anda!" }
    }

    // Check for Neon
    if (process.env.DATABASE_URL) {
      const { neon } = await import("@neondatabase/serverless")
      const sql = neon(process.env.DATABASE_URL)

      await sql`
        INSERT INTO saran (nama, email, pesan)
        VALUES (${data.nama}, ${data.email}, ${data.pesan})
      `

      return { success: true, message: "Terima kasih atas saran Anda!" }
    }

    return { success: false, message: "Database belum terhubung. Silakan hubungkan dari Project Settings." }
  } catch (error) {
    console.error("[v0] Error creating suggestion:", error)
    return { success: false, message: "Terjadi kesalahan. Silakan coba lagi." }
  }
}

// Contact Actions
export async function createContact(data: Contact): Promise<{ success: boolean; message: string }> {
  try {
    // Check for Supabase
    if (process.env.NEXT_PUBLIC_SUPABASE_URL) {
      const { createClient } = await import("@supabase/supabase-js")
      const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!)

      const { error } = await supabase.from("contact").insert([data])

      if (error) throw error
      return { success: true, message: "Pesan Anda telah terkirim!" }
    }

    // Check for Neon
    if (process.env.DATABASE_URL) {
      const { neon } = await import("@neondatabase/serverless")
      const sql = neon(process.env.DATABASE_URL)

      await sql`
        INSERT INTO contact (nama, email, pesan)
        VALUES (${data.nama}, ${data.email}, ${data.pesan})
      `

      return { success: true, message: "Pesan Anda telah terkirim!" }
    }

    return { success: false, message: "Database belum terhubung. Silakan hubungkan dari Project Settings." }
  } catch (error) {
    console.error("[v0] Error creating contact:", error)
    return { success: false, message: "Terjadi kesalahan. Silakan coba lagi." }
  }
}
