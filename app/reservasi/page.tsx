import { ReservasiForm } from "@/components/reservasi-form"
import { Card, CardContent } from "@/components/ui/card"
import { Clock, Users, Calendar } from "lucide-react"

export default function ReservasiPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-card py-16 md:py-24">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold text-balance">Reservasi Meja</h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Pastikan tempat Anda dengan melakukan reservasi terlebih dahulu. Kami akan menghubungi Anda untuk
              konfirmasi.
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
                      <Clock className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Jam Operasional</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Senin - Minggu
                        <br />
                        08:00 - 22:00 WIB
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Users className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Kapasitas</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Kami dapat menampung hingga 50 orang. Untuk grup besar, silakan hubungi kami terlebih dahulu.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Calendar className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Kebijakan Reservasi</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Reservasi dapat dibuat minimal 2 jam sebelum kedatangan. Kami akan menghubungi Anda untuk
                        konfirmasi.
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
                  <ReservasiForm />
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
