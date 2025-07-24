import type React from "react"
import type { Metadata } from "next"
import { Poppins } from "next/font/google"
import "./globals.css"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import BackToTop from "@/components/back-to-top"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
})

export const metadata: Metadata = {
  title: "Suzanne Immobilier - Location de biens d'exception",
  description:
    "Découvrez notre sélection exclusive de biens immobiliers à louer. Appartements, maisons et locaux d'exception dans les meilleurs quartiers avec Suzanne Immobilier.",
  keywords: "location, immobilier, appartement, maison, Paris, premium, luxe",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body className={poppins.className}>
        <Navbar />
        <main className="pt-16">{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  )
}
