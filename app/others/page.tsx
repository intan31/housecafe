"use client"

import Link from "next/link"

export default function OthersPage() {
    // Daftar 8 fitur yang akan tampil di halaman Others
    const features = [
        { title: "Fitur 1", description: "Rental Baju", href: "/others/fitur1" },
        { title: "Fitur 2", description: "TripNesia", href: "/others/fitur2" },
        { title: "Fitur 3", description: "Gadget House", href: "/others/fitur3" },
        { title: "Fitur 4", description: "Pemesanan Makanan & Minuman", href: "/others/fitur4" },
        { title: "Fitur 5", description: "Pemesanan Kopi & Non-Kopi", href: "/others/fitur5" },
        { title: "Fitur 7", description: "Deskripsi singkat fitur keenam", href: "/others/fitur7" },
        { title: "Fitur 9", description: "Penjualan akun Game", href: "/others/fitur9" },
        { title: "Fitur 10", description: "cafeku", href: "/others/fitur10" },
    ]

    return (
        <div className="p-8">
            <h1 className="text-4xl font-bold mb-6 text-primary">Halaman Others</h1>
            <p className="text-muted-foreground mb-8">
                Pilih salah satu fitur di bawah ini untuk melihat halaman selanjutnya.
            </p>

            {/* Grid fitur */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {features.map((feature, index) => (
                    <Link
                        key={index}
                        href={feature.href}
                        className="block border border-border rounded-xl p-6 shadow-sm hover:shadow-md hover:border-primary transition-all"
                    >
                        <h2 className="text-xl font-semibold text-primary mb-2">{feature.title}</h2>
                        <p className="text-muted-foreground text-sm">{feature.description}</p>
                    </Link>
                ))}
            </div>
        </div>
    )
}
