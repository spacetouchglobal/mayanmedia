import type { Metadata } from "next"
import { Inter, Sora } from "next/font/google"
import "./globals.css"
import { SiteHeader } from "@/components/site/site-header"
import { Footer } from "@/components/site/footer"
import { WhatsAppButton } from "@/components/site/whatsapp-button"

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] })
const sora = Sora({ variable: "--font-sora", subsets: ["latin"], weight: ["500", "600", "700", "800"] })

export const metadata: Metadata = {
  title: {
    default: "MayanMedia | Cinematic media that moves your audience",
    template: "%s | MayanMedia",
  },
  description:
    "MayanMedia specializes in social media management, film and video editing, production services, and brand integration.",
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${sora.variable} antialiased`}>
        <SiteHeader />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  )
}
