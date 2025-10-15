import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Coffee, Clock, MapPin, Users } from "lucide-react"

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-card py-20 md:py-32">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-balance leading-tight">
                Selamat Datang di <span className="text-primary">HouseCafe</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Nikmati kopi berkualitas premium dan makanan lezat dalam suasana yang hangat dan nyaman. Tempat sempurna
                untuk bersantai, bekerja, atau bertemu dengan teman.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button asChild size="lg">
                  <Link href="/menu">Lihat Menu</Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/reservasi">Reservasi Sekarang</Link>
                </Button>
              </div>
            </div>
            <div className="relative h-[400px] rounded-lg overflow-hidden">
              <Image src="/cozy-cafe-interior.png" alt="HouseCafe Interior" fill className="object-cover" priority />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Mengapa Memilih HouseCafe?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Kami berkomitmen memberikan pengalaman terbaik untuk setiap pengunjung
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Coffee className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg">Kopi Premium</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Biji kopi pilihan dari berbagai daerah, diseduh dengan sempurna
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg">Suasana Nyaman</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Interior yang hangat dan ramah untuk bersantai atau bekerja
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg">Buka Setiap Hari</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">Senin - Minggu, 08:00 - 22:00 WIB</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg">Lokasi Strategis</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Mudah dijangkau di pusat kota Jakarta Selatan
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-card">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-balance">Siap untuk Pengalaman Kopi Terbaik?</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Kunjungi kami hari ini atau buat reservasi untuk memastikan tempat Anda
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button asChild size="lg">
                <Link href="/reservasi">Buat Reservasi</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/contact">Hubungi Kami</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
