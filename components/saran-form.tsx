"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { createSaran } from "@/lib/actions"
import { Loader2 } from "lucide-react"

export function SaranForm() {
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
      pesan: formData.get("pesan") as string,
    }

    const result = await createSaran(data)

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
      </div>

      <div className="space-y-2">
        <Label htmlFor="pesan">
          Saran & Masukan <span className="text-destructive">*</span>
        </Label>
        <Textarea
          id="pesan"
          name="pesan"
          placeholder="Bagikan saran, kritik, atau ide Anda untuk membantu kami menjadi lebih baik..."
          rows={6}
          required
        />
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
          "Kirim Saran"
        )}
      </Button>
    </form>
  )
}
