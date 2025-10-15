import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { getMenuItems } from "@/lib/actions"
import Image from "next/image"

interface MenuListProps {
  kategori: string
}

export async function MenuList({ kategori }: MenuListProps) {
  const menuItems = await getMenuItems(kategori)

  if (menuItems.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">Menu belum tersedia. Silakan hubungkan database dari Project Settings.</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {menuItems.map((item) => (
        <Card key={item.id} className="overflow-hidden">
          <div className="relative h-48 bg-muted">
            <Image
              src={item.gambar || "/placeholder.svg?height=192&width=384&query=delicious cafe food and drinks"}
              alt={item.nama}
              fill
              className="object-cover"
            />
          </div>
          <CardHeader>
            <div className="flex items-start justify-between gap-2">
              <CardTitle className="text-xl">{item.nama}</CardTitle>
              <Badge variant="secondary">{item.kategori}</Badge>
            </div>
            <CardDescription className="leading-relaxed">{item.deskripsi}</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-primary">Rp {item.harga.toLocaleString("id-ID")}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
