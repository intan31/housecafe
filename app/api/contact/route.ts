import { type NextRequest, NextResponse } from "next/server"
import type { Contact } from "@/lib/db"
import { getSupabaseServer } from "@/lib/supabase/server"

// GET /api/contact - Get all contact submissions
export async function GET() {
  try {
    if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_ANON_KEY) {
      const supabase = getSupabaseServer()
      const { data, error } = await supabase.from("contact").select("*").order("created_at", { ascending: false })
      if (error) return NextResponse.json({ success: false, error: error.message }, { status: 500 })
      return NextResponse.json({ success: true, data: data || [], count: data?.length || 0 })
    }

    if (process.env.POSTGRES_URL) {
      const { neon } = await import("@neondatabase/serverless")
      const sql = neon(process.env.POSTGRES_URL)
      const result = await sql`SELECT * FROM contact ORDER BY created_at DESC`
      return NextResponse.json({ success: true, data: result, count: result.length })
    }

    return NextResponse.json({ success: false, error: "Database belum terhubung" }, { status: 503 })
  } catch (error) {
    console.error("[v0] Error fetching contacts:", error)
    return NextResponse.json(
      { success: false, error: "Terjadi kesalahan saat mengambil data contact" },
      { status: 500 },
    )
  }
}

// POST /api/contact - Create a new contact submission
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { nama, email, pesan } = body

    if (!nama || !email || !pesan) {
      return NextResponse.json(
        { success: false, error: "Data tidak lengkap. Nama, email, dan pesan wajib diisi." },
        { status: 400 },
      )
    }

    const contactData: Contact = { nama, email, pesan }

    if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_ANON_KEY) {
      const supabase = getSupabaseServer()
      const { data, error } = await supabase.from("contact").insert([contactData]).select()
      if (error) return NextResponse.json({ success: false, error: error.message }, { status: 500 })
      return NextResponse.json({ success: true, message: "Pesan Anda telah terkirim!", data: data?.[0] })
    }

    if (process.env.POSTGRES_URL) {
      const { neon } = await import("@neondatabase/serverless")
      const sql = neon(process.env.POSTGRES_URL)
      const result = await sql`
        INSERT INTO contact (nama, email, pesan)
        VALUES (${contactData.nama}, ${contactData.email}, ${contactData.pesan})
        RETURNING *
      `
      return NextResponse.json({ success: true, message: "Pesan Anda telah terkirim!", data: result[0] })
    }

    return NextResponse.json({ success: false, error: "Database belum terhubung" }, { status: 503 })
  } catch (error) {
    console.error("[v0] Error creating contact:", error)
    return NextResponse.json({ success: false, error: "Terjadi kesalahan saat mengirim pesan" }, { status: 500 })
  }
}

// OPTIONS handler
export function OPTIONS() {
  return NextResponse.json(null, { status: 204 })
}
