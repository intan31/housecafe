import { NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"
import { reservasiUpdateSchema } from "../../../../lib/validation"

export const dynamic = "force-dynamic"

function getSupabaseAdmin() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !key) {
    console.error("[v0] Missing Supabase env vars")
    throw new Error("Server misconfigured: Supabase env vars missing")
  }
  return createClient(url, key, { auth: { persistSession: false } })
}

export async function GET(_request: Request, { params }: { params: { id: string } }) {
  try {
    const supabase = getSupabaseAdmin()
    const { data, error } = await supabase.from("reservasi").select("*").eq("id", Number(params.id)).single()

    if (error) {
      const notFound = error.code === "PGRST116" || error.message.toLowerCase().includes("row not found")
      return NextResponse.json(
        { error: notFound ? "Data tidak ditemukan" : "Gagal mengambil data" },
        { status: notFound ? 404 : 500 },
      )
    }
    return NextResponse.json(data, { status: 200 })
  } catch (err: any) {
    console.error("[v0] GET /reservasi/:id unexpected:", err?.message)
    return NextResponse.json({ error: "Terjadi kesalahan server" }, { status: 500 })
  }
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  try {
    const id = Number(params.id)
    if (Number.isNaN(id)) {
      return NextResponse.json({ error: "ID tidak valid" }, { status: 400 })
    }

    const json = await request.json()
    const parse = reservasiUpdateSchema.safeParse(json)
    if (!parse.success) {
      return NextResponse.json({ error: "Validasi gagal", details: parse.error.flatten() }, { status: 400 })
    }

    const supabase = getSupabaseAdmin()
    const { data, error } = await supabase.from("reservasi").update(parse.data).eq("id", id).select("*").single()

    if (error) {
      const notFound = error.code === "PGRST116" || error.message.toLowerCase().includes("row not found")
      return NextResponse.json(
        { error: notFound ? "Data tidak ditemukan" : "Gagal mengupdate data" },
        { status: notFound ? 404 : 500 },
      )
    }
    return NextResponse.json(data, { status: 200 })
  } catch (err: any) {
    console.error("[v0] PUT /reservasi/:id unexpected:", err?.message)
    return NextResponse.json({ error: "Terjadi kesalahan server" }, { status: 500 })
  }
}

export async function DELETE(_request: Request, { params }: { params: { id: string } }) {
  try {
    const id = Number(params.id)
    if (Number.isNaN(id)) {
      return NextResponse.json({ error: "ID tidak valid" }, { status: 400 })
    }

    const supabase = getSupabaseAdmin()
    const { data, error } = await supabase.from("reservasi").delete().eq("id", id).select("*").single()

    if (error) {
      const notFound = error.code === "PGRST116" || error.message.toLowerCase().includes("row not found")
      return NextResponse.json(
        { error: notFound ? "Data tidak ditemukan" : "Gagal menghapus data" },
        { status: notFound ? 404 : 500 },
      )
    }
    return NextResponse.json(data, { status: 200 })
  } catch (err: any) {
    console.error("[v0] DELETE /reservasi/:id unexpected:", err?.message)
    return NextResponse.json({ error: "Terjadi kesalahan server" }, { status: 500 })
  }
}

export function OPTIONS() {
  return new NextResponse(null, { status: 204 })
}
