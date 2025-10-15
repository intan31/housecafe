"use client"

import useSWR from "swr"
import { useState } from "react"

const proxy = (args: any) =>
  fetch("/api/external/proxy", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(args),
  }).then((r) => r.json())

export default function KrusitMinumanPage() {
  const { data, isLoading, mutate, error } = useSWR({ target: "krusit_minuman", method: "GET" }, proxy)

  const [form, setForm] = useState({
    id: "",
    name: "",
    description: "",
    price: "",
    category: "minuman",
    image: "",
  })

  const createItem = async () => {
    await proxy({
      target: "krusit_minuman",
      method: "POST",
      payload: {
        name: form.name,
        description: form.description,
        category: "minuman",
        price: form.price,
        image: form.image || undefined,
      },
    })
    await mutate()
  }

  const updateItem = async () => {
    if (!form.id) return alert("Masukkan ID")
    await proxy({
      target: "krusit_minuman",
      method: "PUT",
      id: form.id,
      payload: {
        name: form.name,
        description: form.description,
        category: "minuman",
        price: form.price,
      },
    })
    await mutate()
  }

  const deleteItem = async () => {
    if (!form.id) return alert("Masukkan ID")
    await proxy({ target: "krusit_minuman", method: "DELETE", id: form.id })
    await mutate()
  }

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">Krusit Minuman (with Token)</h3>
      {error && <p className="text-sm text-red-600">Error: {String(error)}</p>}
      <section className="space-y-3">
        {isLoading ? (
          <p className="text-sm text-muted-foreground">Loading...</p>
        ) : Array.isArray(data) ? (
          <div className="overflow-auto border rounded">
            <table className="w-full text-sm">
              <thead className="bg-muted/50">
                <tr>
                  <th className="p-2 text-left">ID</th>
                  <th className="p-2 text-left">Name</th>
                  <th className="p-2 text-left">Category</th>
                  <th className="p-2 text-left">Price</th>
                </tr>
              </thead>
              <tbody>
                {data.map((it: any, i: number) => (
                  <tr key={i} className="border-t">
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

      <section className="space-y-2">
        <h4 className="font-medium">CRUT Minuman</h4>
        <div className="grid gap-2 md:grid-cols-2">
          <input
            className="border rounded px-3 py-2 text-sm"
            placeholder="ID (for update/delete)"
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
          <input
            className="border rounded px-3 py-2 text-sm"
            placeholder="Price"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
          />
          <input
            className="border rounded px-3 py-2 text-sm"
            placeholder="Image (optional)"
            value={form.image}
            onChange={(e) => setForm({ ...form, image: e.target.value })}
          />
        </div>
        <div className="flex gap-2">
          <button onClick={createItem} className="px-3 py-2 rounded bg-green-600 text-white text-sm">
            Create
          </button>
          <button onClick={updateItem} className="px-3 py-2 rounded bg-amber-600 text-white text-sm">
            Update
          </button>
          <button onClick={deleteItem} className="px-3 py-2 rounded bg-red-600 text-white text-sm">
            Delete
          </button>
        </div>
        <p className="text-xs text-muted-foreground">
          Jika anda belum login, buka menu Krusit Login terlebih dahulu untuk mendapatkan token.
        </p>
      </section>
    </div>
  )
}
