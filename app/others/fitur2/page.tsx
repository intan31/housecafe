"use client";
import React, { useEffect, useState } from "react";

interface Booking {
    id?: number;
    name: string;
    type: string;
    destination: string;
    date: string;
}

export default function Fitur2() {
    const [data, setData] = useState<Booking[]>([]);
    const [form, setForm] = useState<Booking>({
        name: "",
        type: "flight",
        destination: "",
        date: "",
    });
    const [editId, setEditId] = useState<number | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    // Ganti API_BASE ke proxy lokal Next.js
    const API_BASE = "/api/proxy";

    const fetchData = async () => {
        setIsLoading(true);
        try {
            const res = await fetch(`${API_BASE}?action=list`);
            if (!res.ok) {
                throw new Error(`Failed to fetch: ${res.statusText}`);
            }
            const result = await res.json();
            setData(result.data || []);
        } catch (error) {
            alert("Gagal mengambil data booking.");
            console.error("Error fetching data:", error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const url = editId
            ? `${API_BASE}?action=update&id=${editId}`
            : `${API_BASE}?action=create`;

        try {
            const res = await fetch(url, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });

            if (!res.ok) {
                const errData = await res.json().catch(() => null);
                throw new Error(errData?.message || `Request failed: ${res.statusText}`);
            }

            const result = await res.json();
            alert(result.message || (editId ? "Data berhasil diupdate" : "Data berhasil ditambahkan"));

            setForm({
                name: "",
                type: "flight",
                destination: "",
                date: "",
            });
            setEditId(null);
            fetchData();
        } catch (error: any) {
            alert(`Gagal mengirim data: ${error.message}`);
            console.error("Submit error:", error);
        }
    };

    const handleEdit = (booking: Booking) => {
        setForm({
            name: booking.name,
            type: booking.type,
            destination: booking.destination,
            date: booking.date,
        });
        setEditId(booking.id || null);
    };

    const handleDelete = async (id: number) => {
        if (!confirm("Yakin ingin menghapus data ini?")) return;

        try {
            const res = await fetch(`${API_BASE}?action=delete&id=${id}`, {
                method: "POST",
            });

            if (!res.ok) {
                const errData = await res.json().catch(() => null);
                throw new Error(errData?.message || `Delete failed: ${res.statusText}`);
            }

            const result = await res.json();
            alert(result.message || "Data berhasil dihapus");
            fetchData();
        } catch (error: any) {
            alert(`Gagal menghapus data: ${error.message}`);
            console.error("Delete error:", error);
        }
    };

    return (
        <div className="p-6 pt-24 min-h-screen bg-gray-50">
            <h1 className="text-3xl font-bold mb-6 text-center text-blue-700">
                CRUD Booking Tripnesia (Fitur 2)
            </h1>

            <form
                onSubmit={handleSubmit}
                className="max-w-2xl mx-auto bg-white p-6 shadow rounded mb-10"
            >
                <div className="grid grid-cols-2 gap-4">
                    <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Nama"
                        className="border p-2 rounded"
                        required
                    />
                    <select
                        name="type"
                        value={form.type}
                        onChange={handleChange}
                        className="border p-2 rounded"
                    >
                        <option value="flight">Flight</option>
                        <option value="hotel">Hotel</option>
                        <option value="tour">Tour</option>
                    </select>
                    <input
                        type="text"
                        name="destination"
                        value={form.destination}
                        onChange={handleChange}
                        placeholder="Tujuan"
                        className="border p-2 rounded"
                        required
                    />
                    <input
                        type="date"
                        name="date"
                        value={form.date}
                        onChange={handleChange}
                        className="border p-2 rounded"
                        required
                    />
                </div>
                <button
                    type="submit"
                    className="bg-blue-600 text-white w-full py-2 mt-4 rounded hover:bg-blue-700"
                >
                    {editId ? "Update Booking" : "Tambah Booking"}
                </button>
            </form>

            <div className="max-w-5xl mx-auto bg-white shadow p-6 rounded">
                <h2 className="text-xl font-semibold mb-4">Daftar Booking</h2>

                {isLoading ? (
                    <p className="text-center text-gray-500">Loading data...</p>
                ) : data.length > 0 ? (
                    <table className="w-full border text-sm">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="border px-3 py-2">Nama</th>
                                <th className="border px-3 py-2">Jenis</th>
                                <th className="border px-3 py-2">Tujuan</th>
                                <th className="border px-3 py-2">Tanggal</th>
                                <th className="border px-3 py-2 text-center">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.map((item) => (
                                <tr key={item.id} className="hover:bg-gray-50">
                                    <td className="border px-3 py-2">{item.name}</td>
                                    <td className="border px-3 py-2 capitalize">{item.type}</td>
                                    <td className="border px-3 py-2">{item.destination}</td>
                                    <td className="border px-3 py-2">{item.date}</td>
                                    <td className="border px-3 py-2 text-center">
                                        <div className="flex justify-center gap-2">
                                            <button
                                                onClick={() => handleEdit(item)}
                                                className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                onClick={() => item.id && handleDelete(item.id)}
                                                className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                                            >
                                                Hapus
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                ) : (
                    <p className="text-center text-gray-500">Belum ada data booking.</p>
                )}
            </div>
        </div>
    );
}
