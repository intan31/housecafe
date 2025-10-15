import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import "./globals.css"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

const geistSans = GeistSans
const geistMono = GeistMono

export const metadata: Metadata = {
  title: "HouseCafe - Cozy Neighborhood Cafe",
  description:
    "Tempat yang sempurna untuk menikmati kopi berkualitas dan makanan lezat dalam suasana yang hangat dan nyaman.",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="antialiased min-h-screen flex flex-col">
        <Navigation />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
