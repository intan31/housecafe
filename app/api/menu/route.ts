import { type NextRequest, NextResponse } from "next/server"
import type { MenuItem } from "@/lib/db"
import { getSupabaseServer } from "@/lib/supabase/server"

// GET /api/menu - Get all menu items or filter by category
// Query params: ?kategori=all | ?kategori=makanan | ?kategori=minuman | ?kategori=lainnya (default: all)
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const kategori = searchParams.get("kategori") || "all"

    if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_ANON_KEY) {
      const supabase = getSupabaseServer()

      let query = supabase.from("menu").select("*").order("kategori").order("nama")

      if (kategori !== "all") {
        query = query.eq("kategori", kategori)
      }

      const { data, error } = await query
      if (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 })
      }

      return NextResponse.json({ success: true, data: data || [], count: data?.length || 0 })
    }

    if (process.env.POSTGRES_URL) {
      const { neon } = await import("@neondatabase/serverless")
      const sql = neon(process.env.POSTGRES_URL)

      let result: MenuItem[]
      if (kategori === "all") {
        result = await sql`SELECT * FROM menu ORDER BY kategori, nama`
      } else {
        result = await sql`SELECT * FROM menu WHERE kategori = ${kategori} ORDER BY nama`
      }

      return NextResponse.json({ success: true, data: result, count: result.length })
    }

    return NextResponse.json(
      { success: false, error: "Database belum terhubung. Silakan hubungkan dari Project Settings." },
      { status: 503 },
    )
  } catch (error) {
    console.error("[v0] Error fetching menu items:", error)
    return NextResponse.json({ success: false, error: "Terjadi kesalahan saat mengambil data menu" }, { status: 500 })
  }
}

export function OPTIONS() {
  return NextResponse.json(null, { status: 204 })
}
