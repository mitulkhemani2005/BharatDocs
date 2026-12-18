import type React from "react"
import type { Metadata } from "next"
import "./globals.css"

const isDesktop = process.env.NEXT_PUBLIC_DESKTOP_APP === "1"

export const metadata: Metadata = {
  title: isDesktop ? "BharatDocs - English to Hindi PDF Translator" : "BharatDocs — English to Hindi PDF Translator for Windows",
  description: isDesktop ? "Translate configured PDF fields into Hindi with BharatDocs." : "Download BharatDocs for Windows. Convert selected English PDF fields into readable Hindi, preserve document layouts and work entirely offline.",
  ...(!isDesktop && { openGraph: {
    title: "BharatDocs — Your documents. Now in Hindi.",
    description: "Convert selected English PDF fields to Hindi with the offline Windows app.",
    type: "website",
  } }),
  icons: {
    icon: isDesktop ? "./brand-mark.svg" : "/brand-mark.svg",
    apple: isDesktop ? "./apple-icon.png" : "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en-IN">
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
