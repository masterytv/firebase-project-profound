import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import Script from "next/script"
import "./globals.css"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Suspense } from "react"

export const metadata: Metadata = {
  title: "Project Profound - An Archive of the Extraordinary",
  description: "Search and Chat with 5000+ First-Person Accounts of Near Death Experiences",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}>
        <Suspense fallback={<div>Loading...</div>}>
          <Navigation />
          <main className="min-h-[calc(100vh-200px)]">{children}</main>
          <Footer />
        </Suspense>
        <Analytics />
        <Script
          async
          data-uid="893453eeff"
          src="https://project-profound.kit.com/893453eeff/index.js"
        />
      </body>
    </html>
  )
}
