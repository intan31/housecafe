import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Coffee, Heart, Award, Users } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-card py-16 md:py-24">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold text-balance">Tentang HouseCafe</h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Lebih dari sekadar cafe, kami adalah rumah kedua Anda untuk menikmati kopi berkualitas dan menciptakan
              kenangan indah
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-[400px] rounded-lg overflow-hidden">
              <Image src="/coffee-shop-barista-making-coffee.jpg" alt="Our Story" fill className="object-cover" />
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold">Cerita Kami</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  HouseCafe didirikan pada tahun 2020 dengan visi sederhana: menciptakan ruang yang hangat dan ramah di
                  mana setiap orang dapat menikmati kopi berkualitas tinggi dan makanan lezat.
                </p>
                <p>
                  Kami percaya bahwa kopi bukan hanya minuman, tetapi pengalaman yang menghubungkan orang-orang. Setiap
                  cangkir yang kami sajikan dibuat dengan penuh perhatian dan dedikasi untuk memberikan yang terbaik
                  bagi pelanggan kami.
                </p>
                <p>
                  Dari pemilihan biji kopi premium hingga pelatihan barista profesional, kami berkomitmen untuk
                  memberikan pengalaman yang tak terlupakan di setiap kunjungan Anda.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 md:py-24 bg-card">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Nilai-Nilai Kami</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Prinsip yang memandu setiap aspek dari HouseCafe
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Coffee className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg">Kualitas</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Kami tidak pernah berkompromi dengan kualitas bahan dan layanan
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Heart className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg">Passion</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Cinta kami terhadap kopi tercermin dalam setiap cangkir yang kami sajikan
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
                  <h3 className="font-semibold text-lg">Komunitas</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Membangun hubungan yang kuat dengan pelanggan dan komunitas lokal
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Award className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg">Excellence</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Terus berinovasi dan meningkatkan standar layanan kami
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Tim Kami</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Barista profesional dan staf yang berdedikasi untuk memberikan pengalaman terbaik
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Card>
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="relative h-24 w-24 rounded-full bg-muted overflow-hidden">
                    <Image
                      src="/professional-barista-portrait.png"
                      alt="Budi Santoso - Head Barista"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Budi Santoso</h3>
                    <p className="text-sm text-muted-foreground">Head Barista</p>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    10 tahun pengalaman dalam seni membuat kopi
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="relative h-24 w-24 rounded-full bg-muted overflow-hidden">
                    <Image
                      src="/cafe-manager-portrait.png"
                      alt="Siti Nurhaliza - Cafe Manager"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Siti Nurhaliza</h3>
                    <p className="text-sm text-muted-foreground">Cafe Manager</p>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Memastikan setiap detail berjalan sempurna
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="relative h-24 w-24 rounded-full bg-muted overflow-hidden">
                    <Image src="/chef-portrait.png" alt="Ahmad Rizki - Head Chef" fill className="object-cover" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Ahmad Rizki</h3>
                    <p className="text-sm text-muted-foreground">Head Chef</p>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Menciptakan menu yang lezat dan inovatif
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
