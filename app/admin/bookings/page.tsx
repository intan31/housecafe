"use client"

import useSWR from "swr"
import { useState } from "react"

const proxy = (args: any) =>
  fetch("/api/external/proxy", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(args),
  }).then((r) => r.json())

export default function BookingsPage() {
  const { data, isLoading, mutate } = useSWR(
    { target: "tripnesia_bookings", method: "GET", query: { action: "list" } },
    proxy,
  )

  const [form, setForm] = useState({
    id: "",
    name: "",
    type: "flight",
    destination: "",
    date: "",
  })

  const createBooking = async () => {
    await proxy({
      target: "tripnesia_bookings",
      method: "POST",
      query: { action: "create" },
      payload: {
        name: form.name,
        type: form.type,
        destination: form.destination,
        date: form.date,
      },
    })
    await mutate()
  }

  const updateBooking = async () => {
    if (!form.id) return alert("Masukkan ID")
    await proxy({
      target: "tripnesia_bookings",
      method: "PUT",
      query: { action: "update", id: form.id },
      payload: {
        id: Number(form.id),
        name: form.name,
        type: form.type,
        destination: form.destination,
        date: form.date,
      },
    })
    await mutate()
  }

  const deleteBooking = async () => {
    if (!form.id) return alert("Masukkan ID")
    await proxy({
      target: "tripnesia_bookings",
      method: "DELETE",
      query: { action: "delete", id: form.id },
    })
    await mutate()
  }

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">Tripnesia Bookings</h3>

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
                  <th className="p-2 text-left">Type</th>
                  <th className="p-2 text-left">Destination</th>
                  <th className="p-2 text-left">Date</th>
                </tr>
              </thead>
              <tbody>
                {data.map((b: any, i: number) => (
                  <tr key={i} className="border-t">
                    <td className="p-2">{b.id ?? "-"}</td>
                    <td className="p-2">{b.name ?? "-"}</td>
                    <td className="p-2">{b.type ?? "-"}</td>
                    <td className="p-2">{b.destination ?? "-"}</td>
                    <td className="p-2">{b.date ?? "-"}</td>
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
        <h4 className="font-medium">CRUT Bookings</h4>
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
            placeholder="Type (e.g. flight)"
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value })}
          />
          <input
            className="border rounded px-3 py-2 text-sm"
            placeholder="Destination"
            value={form.destination}
            onChange={(e) => setForm({ ...form, destination: e.target.value })}
          />
          <input
            className="border rounded px-3 py-2 text-sm"
            placeholder="Date (YYYY-MM-DD)"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
          />
        </div>
        <div className="flex gap-2">
          <button onClick={createBooking} className="px-3 py-2 rounded bg-green-600 text-white text-sm">
            Create
          </button>
          <button onClick={updateBooking} className="px-3 py-2 rounded bg-amber-600 text-white text-sm">
            Update
          </button>
          <button onClick={deleteBooking} className="px-3 py-2 rounded bg-red-600 text-white text-sm">
            Delete
          </button>
        </div>
      </section>
    </div>
  )
}
