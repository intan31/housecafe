import { SaranForm } from "@/components/saran-form"
import { Card, CardContent } from "@/components/ui/card"
import { MessageSquare, Lightbulb, Heart } from "lucide-react"

export default function SaranPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-card py-16 md:py-24">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold text-balance">Saran & Masukan</h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Pendapat Anda sangat berharga bagi kami. Bantu kami menjadi lebih baik dengan memberikan saran dan
              masukan.
            </p>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Info Cards */}
            <div className="space-y-6">
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <MessageSquare className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Suara Anda Penting</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Setiap saran yang Anda berikan akan kami baca dan pertimbangkan untuk meningkatkan layanan kami.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Lightbulb className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Ide & Inovasi</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Punya ide untuk menu baru atau layanan tambahan? Kami ingin mendengarnya!
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Heart className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Terima Kasih</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Kami sangat menghargai waktu yang Anda luangkan untuk membantu kami berkembang.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              <Card>
                <CardContent className="pt-6">
                  <SaranForm />
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
