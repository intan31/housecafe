import { type NextRequest, NextResponse } from "next/server"
import type { Saran } from "@/lib/db"
import { getSupabaseServer } from "@/lib/supabase/server"

// GET /api/saran - Get all suggestions
export async function GET() {
  try {
    if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_ANON_KEY) {
      const supabase = getSupabaseServer()
      const { data, error } = await supabase.from("saran").select("*").order("created_at", { ascending: false })
      if (error) return NextResponse.json({ success: false, error: error.message }, { status: 500 })
      return NextResponse.json({ success: true, data: data || [], count: data?.length || 0 })
    }

    if (process.env.POSTGRES_URL) {
      const { neon } = await import("@neondatabase/serverless")
      const sql = neon(process.env.POSTGRES_URL)
      const result = await sql`SELECT * FROM saran ORDER BY created_at DESC`
      return NextResponse.json({ success: true, data: result, count: result.length })
    }

    return NextResponse.json({ success: false, error: "Database belum terhubung" }, { status: 503 })
  } catch (error) {
    console.error("[v0] Error fetching suggestions:", error)
    return NextResponse.json({ success: false, error: "Terjadi kesalahan saat mengambil data saran" }, { status: 500 })
  }
}

// POST /api/saran - Create a new suggestion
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

    const saranData: Saran = { nama, email, pesan }

    if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_ANON_KEY) {
      const supabase = getSupabaseServer()
      const { data, error } = await supabase.from("saran").insert([saranData]).select()
      if (error) return NextResponse.json({ success: false, error: error.message }, { status: 500 })
      return NextResponse.json({ success: true, message: "Terima kasih atas saran Anda!", data: data?.[0] })
    }

    if (process.env.POSTGRES_URL) {
      const { neon } = await import("@neondatabase/serverless")
      const sql = neon(process.env.POSTGRES_URL)
      const result = await sql`
        INSERT INTO saran (nama, email, pesan)
        VALUES (${saranData.nama}, ${saranData.email}, ${saranData.pesan})
        RETURNING *
      `
      return NextResponse.json({ success: true, message: "Terima kasih atas saran Anda!", data: result[0] })
    }

    return NextResponse.json({ success: false, error: "Database belum terhubung" }, { status: 503 })
  } catch (error) {
    console.error("[v0] Error creating suggestion:", error)
    return NextResponse.json({ success: false, error: "Terjadi kesalahan saat mengirim saran" }, { status: 500 })
  }
}

// OPTIONS /api/saran - Handle CORS preflight requests
export function OPTIONS() {
  return NextResponse.json(null, { status: 204 })
}
