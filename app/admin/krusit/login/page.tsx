"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

export default function KrusitLoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [msg, setMsg] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const onLogin = async () => {
    setLoading(true)
    setMsg(null)
    const res = await fetch("/api/external/proxy", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        target: "krusit_login",
        method: "POST",
        payload: { email, password },
      }),
    })
    const data = await res.json().catch(() => ({}))
    setLoading(false)
    if (res.ok) {
      setMsg("Login success. Token saved. Redirecting...")
      setTimeout(() => router.push("/admin/krusit/minuman"), 800)
    } else {
      setMsg(typeof data === "string" ? data : (data?.error ?? "Login failed"))
    }
  }

  return (
    <div className="max-w-md space-y-4">
      <h3 className="text-lg font-semibold">Krusit Login (Token Required)</h3>
      <p className="text-sm text-muted-foreground">
        Masukkan kredensial untuk mendapatkan token. Token akan disimpan sebagai cookie HttpOnly.
      </p>
      <div className="grid gap-2">
        <input
          className="border rounded px-3 py-2 text-sm"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          className="border rounded px-3 py-2 text-sm"
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      <div className="flex items-center gap-3">
        <button onClick={onLogin} disabled={loading} className="px-3 py-2 rounded bg-blue-600 text-white text-sm">
          {loading ? "Logging in..." : "Login"}
        </button>
        {msg && <span className="text-sm">{msg}</span>}
      </div>
      <div className="text-xs text-muted-foreground">
        Tips: Gunakan kredensial dari API Anda. Contoh di Postman collection menunjukkan endpoint Railway.
      </div>
    </div>
  )
}
