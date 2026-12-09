import type React from "react"
import type { Metadata } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
})

export const metadata: Metadata = {
  title: "DwarkaCheck - Real Estate Intelligence for Dwarka Expressway",
  description:
    "Verify builders, understand project risks, and avoid common real-estate traps before making a purchase on Dwarka Expressway, Gurgaon.",
  keywords: ["Dwarka Expressway", "Real Estate", "Builder Trust Score", "RERA", "Gurgaon", "Property"],
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} ${playfair.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
