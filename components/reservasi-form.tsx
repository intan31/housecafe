"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { createReservasi } from "@/lib/actions"
import { Loader2 } from "lucide-react"

export function ReservasiForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsSubmitting(true)
    setMessage(null)

    const formData = new FormData(e.currentTarget)
    const data = {
      nama: formData.get("nama") as string,
      email: formData.get("email") as string,
      telepon: formData.get("telepon") as string,
      tanggal: formData.get("tanggal") as string,
      jam: formData.get("jam") as string,
      jumlah_orang: Number.parseInt(formData.get("jumlah_orang") as string),
      catatan: formData.get("catatan") as string,
    }

    const result = await createReservasi(data)

    setIsSubmitting(false)
    setMessage({
      type: result.success ? "success" : "error",
      text: result.message,
    })

    if (result.success) {
      ;(e.target as HTMLFormElement).reset()
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="nama">
            Nama Lengkap <span className="text-destructive">*</span>
          </Label>
          <Input id="nama" name="nama" placeholder="Masukkan nama lengkap" required />
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">
            Email <span className="text-destructive">*</span>
          </Label>
          <Input id="email" name="email" type="email" placeholder="nama@email.com" required />
        </div>

        <div className="space-y-2">
          <Label htmlFor="telepon">
            Nomor Telepon <span className="text-destructive">*</span>
          </Label>
          <Input id="telepon" name="telepon" type="tel" placeholder="+62 812-3456-7890" required />
        </div>

        <div className="space-y-2">
          <Label htmlFor="jumlah_orang">
            Jumlah Orang <span className="text-destructive">*</span>
          </Label>
          <Input id="jumlah_orang" name="jumlah_orang" type="number" min="1" max="50" placeholder="2" required />
        </div>

        <div className="space-y-2">
          <Label htmlFor="tanggal">
            Tanggal <span className="text-destructive">*</span>
          </Label>
          <Input id="tanggal" name="tanggal" type="date" min={new Date().toISOString().split("T")[0]} required />
        </div>

        <div className="space-y-2">
          <Label htmlFor="jam">
            Jam <span className="text-destructive">*</span>
          </Label>
          <Input id="jam" name="jam" type="time" min="08:00" max="22:00" required />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="catatan">Catatan Tambahan</Label>
        <Textarea id="catatan" name="catatan" placeholder="Permintaan khusus atau informasi tambahan..." rows={4} />
      </div>

      {message && (
        <div
          className={`p-4 rounded-lg ${
            message.type === "success" ? "bg-primary/10 text-primary" : "bg-destructive/10 text-destructive"
          }`}
        >
          {message.text}
        </div>
      )}

      <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Mengirim...
          </>
        ) : (
          "Buat Reservasi"
        )}
      </Button>
    </form>
  )
}
