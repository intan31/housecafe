import { type NextRequest, NextResponse } from "next/server"
import type { Reservasi } from "@/lib/db"
import { getSupabaseServer } from "@/lib/supabase/server"

// GET /api/reservasi - Get all reservations
export async function GET() {
  try {
    if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_ANON_KEY) {
      const supabase = getSupabaseServer()
      const { data, error } = await supabase.from("reservasi").select("*").order("created_at", { ascending: false })
      if (error) return NextResponse.json({ success: false, error: error.message }, { status: 500 })
      return NextResponse.json({ success: true, data: data || [], count: data?.length || 0 })
    }

    if (process.env.POSTGRES_URL) {
      const { neon } = await import("@neondatabase/serverless")
      const sql = neon(process.env.POSTGRES_URL)
      const result = await sql`SELECT * FROM reservasi ORDER BY created_at DESC`
      return NextResponse.json({ success: true, data: result, count: result.length })
    }

    return NextResponse.json({ success: false, error: "Database belum terhubung" }, { status: 503 })
  } catch (error) {
    console.error("[v0] Error fetching reservations:", error)
    return NextResponse.json(
      { success: false, error: "Terjadi kesalahan saat mengambil data reservasi" },
      { status: 500 },
    )
  }
}

// POST /api/reservasi - Create a new reservation
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { nama, email, telepon, tanggal, jam, jumlah_orang, catatan } = body

    if (!nama || !email || !telepon || !tanggal || !jam || !jumlah_orang) {
      return NextResponse.json(
        {
          success: false,
          error: "Data tidak lengkap. Nama, email, telepon, tanggal, jam, dan jumlah_orang wajib diisi.",
        },
        { status: 400 },
      )
    }

    const reservasiData: Reservasi = {
      nama,
      email,
      telepon,
      tanggal,
      jam,
      jumlah_orang: Number(jumlah_orang),
      catatan: catatan || null,
    }

    if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_ANON_KEY) {
      const supabase = getSupabaseServer()
      const { data, error } = await supabase.from("reservasi").insert([reservasiData]).select()
      if (error) return NextResponse.json({ success: false, error: error.message }, { status: 500 })
      return NextResponse.json({ success: true, message: "Reservasi berhasil dibuat!", data: data?.[0] })
    }

    if (process.env.POSTGRES_URL) {
      const { neon } = await import("@neondatabase/serverless")
      const sql = neon(process.env.POSTGRES_URL)
      const result = await sql`
        INSERT INTO reservasi (nama, email, telepon, tanggal, jam, jumlah_orang, catatan)
        VALUES (${reservasiData.nama}, ${reservasiData.email}, ${reservasiData.telepon},
                ${reservasiData.tanggal}, ${reservasiData.jam}, ${reservasiData.jumlah_orang},
                ${reservasiData.catatan})
        RETURNING *
      `
      return NextResponse.json({ success: true, message: "Reservasi berhasil dibuat!", data: result[0] })
    }

    return NextResponse.json({ success: false, error: "Database belum terhubung" }, { status: 503 })
  } catch (error) {
    console.error("[v0] Error creating reservation:", error)
    return NextResponse.json({ success: false, error: "Terjadi kesalahan saat membuat reservasi" }, { status: 500 })
  }
}

// OPTIONS /api/reservasi - Handle CORS preflight requests
export function OPTIONS() {
  return NextResponse.json(null, { status: 204 })
}
