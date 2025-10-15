import { MenuList } from "@/components/menu-list"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function MenuPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-card py-16 md:py-24">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold text-balance">Menu Kami</h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Jelajahi pilihan kopi premium, minuman segar, dan makanan lezat yang kami tawarkan
            </p>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section className="py-16 md:py-24">
        <div className="container">
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 mb-12">
              <TabsTrigger value="all">Semua</TabsTrigger>
              <TabsTrigger value="minuman">Minuman</TabsTrigger>
              <TabsTrigger value="makanan">Makanan</TabsTrigger>
            </TabsList>
            <TabsContent value="all">
              <MenuList kategori="all" />
            </TabsContent>
            <TabsContent value="minuman">
              <MenuList kategori="Minuman" />
            </TabsContent>
            <TabsContent value="makanan">
              <MenuList kategori="Makanan" />
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  )
}
