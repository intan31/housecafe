"use client"

import useSWR from "swr"
import { useState } from "react"

const fetcher = (args: any) =>
  fetch("/api/external/proxy", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(args),
  }).then((r) => r.json())

export default function KopiPage() {
  const [active, setActive] = useState<"kopi" | "nonkopi">("kopi")

  const { data, isLoading, mutate } = useSWR(
    { target: active === "kopi" ? "projek5_kopi" : "projek5_nonkopi", method: "GET" },
    fetcher,
  )

  // Form state
  const [form, setForm] = useState({
    id: "",
    name: "",
    description: "",
    category: active === "kopi" ? "kopi" : "nonkopi",
    price: "",
    image: "",
  })

  const onCreate = async () => {
    const payload = {
      name: form.name,
      description: form.description,
      category: active === "kopi" ? "kopi" : "nonkopi",
      price: Number(form.price),
      image: form.image || undefined,
    }
    await fetcher({ target: active === "kopi" ? "projek5_kopi" : "projek5_nonkopi", method: "POST", payload })
    await mutate()
  }

  const onUpdate = async () => {
    if (!form.id) return alert("Masukkan ID untuk update")
    const payload = {
      name: form.name,
      description: form.description,
      category: active === "kopi" ? "kopi" : "nonkopi",
      price: Number(form.price),
      image: form.image || undefined,
    }
    await fetcher({
      target: active === "kopi" ? "projek5_kopi" : "projek5_nonkopi",
      method: "PUT",
      id: form.id,
      payload,
    })
    await mutate()
  }

  const onDelete = async () => {
    if (!form.id) return alert("Masukkan ID untuk delete")
    await fetcher({ target: active === "kopi" ? "projek5_kopi" : "projek5_nonkopi", method: "DELETE", id: form.id })
    await mutate()
  }

  return (
    <div className="space-y-6">
      <div className="flex gap-2">
        <button
          onClick={() => {
            setActive("kopi")
            setForm((f) => ({ ...f, category: "kopi" }))
          }}
          className={`px-3 py-1 rounded ${active === "kopi" ? "bg-blue-600 text-white" : "bg-muted"}`}
        >
          Kopi
        </button>
        <button
          onClick={() => {
            setActive("nonkopi")
            setForm((f) => ({ ...f, category: "nonkopi" }))
          }}
          className={`px-3 py-1 rounded ${active === "nonkopi" ? "bg-blue-600 text-white" : "bg-muted"}`}
        >
          NonKopi
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <section className="space-y-3">
          <h3 className="text-lg font-semibold">Data {active}</h3>
          {isLoading ? (
            <p className="text-sm text-muted-foreground">Loading...</p>
          ) : Array.isArray(data) ? (
            <div className="overflow-auto border rounded">
              <table className="w-full text-sm">
                <thead className="bg-muted/50">
                  <tr>
                    <th className="text-left p-2">ID</th>
                    <th className="text-left p-2">Name</th>
                    <th className="text-left p-2">Category</th>
                    <th className="text-left p-2">Price</th>
                  </tr>
                </thead>
                <tbody>
                  {data.map((it: any, idx: number) => (
                    <tr key={idx} className="border-t">
                      <td className="p-2">{it.id ?? "-"}</td>
                      <td className="p-2">{it.name ?? "-"}</td>
                      <td className="p-2">{it.category ?? "-"}</td>
                      <td className="p-2">{it.price ?? "-"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <pre className="text-xs whitespace-pre-wrap">{JSON.stringify(data, null, 2)}</pre>
          )}
        </section>

        <section className="space-y-3">
          <h3 className="text-lg font-semibold">CRUT {active}</h3>
          <div className="grid grid-cols-1 gap-2">
            <input
              className="border rounded px-3 py-2 text-sm"
              placeholder="ID (untuk Update/Delete)"
              value={form.id}
              onChange={(e) => setForm({ ...form, id: e.target.value })}
            />
            <input
              className="border rounded px-3 py-2 text-sm"
              placeholder="Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <input
              className="border rounded px-3 py-2 text-sm"
              placeholder="Description"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
            <div className="flex gap-2">
              <input
                className="border rounded px-3 py-2 text-sm flex-1"
                placeholder="Price"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
              />
              <input
                className="border rounded px-3 py-2 text-sm flex-1"
                placeholder="Image (optional)"
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
              />
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={onCreate} className="px-3 py-2 rounded bg-green-600 text-white text-sm">
              Create
            </button>
            <button onClick={onUpdate} className="px-3 py-2 rounded bg-amber-600 text-white text-sm">
              Update
            </button>
            <button onClick={onDelete} className="px-3 py-2 rounded bg-red-600 text-white text-sm">
              Delete
            </button>
          </div>
          <p className="text-xs text-muted-foreground">
            Catatan: Endpoint eksternal bisa memiliki skema field berbeda, tabel disini menampilkan field umum.
          </p>
        </section>
      </div>
    </div>
  )
}
