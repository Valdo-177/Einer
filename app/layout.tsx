import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title:
    "Einer Fritz Pizarro | CFO & Business Consultant en Barranquilla",
  description:
    "Especialista en finanzas, consultoría de negocios y metodologías ágiles. Experiencia liderando startups como CFO en FOMO.",
  keywords: [
    "Einer Fritz",
    "CFO Barranquilla",
    "Business Consultant",
    "Consultor de Negocios",
    "FOMO",
    "InnoGrowth Consulting",
    "CoderLabs",
    "Agile Scrum Master",
    "Consultoría Financiera",
  ],
  authors: [{ name: "Einer Fritz Pizarro" }],
  openGraph: {
    title: "Einer Fritz Pizarro | CFO & Business Consultant",
    description:
      "CFO en InnoGrowth Consulting y especialista en metodologías ágiles. Experiencia en el desarrollo de negocios, finanzas y consultoría para startups.",
    url: "https://www.einer.valdo.live", // Reemplaza con el dominio real de Einer
    siteName: "Einer Fritz Pizarro",
    images: [
      {
        url: "/previe-einer.png", // Debes crear una imagen para redes sociales (1200x630)
        width: 1200,
        height: 630,
        alt: "Einer Fritz Pizarro - CFO & Business Consultant",
      },
      {
        url: "/previe-einer-2.png", // Debes crear una imagen cuadrada para redes sociales (500x500)
        width: 500,
        height: 500,
        alt: "Einer Fritz Pizarro - CFO & Business Consultant",
      },
    ],
    locale: "es_CO",
    type: "profile", // Cambia a "profile" en lugar de "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Einer Fritz Pizarro | CFO & Consultor de Negocios",
    description: "CFO en FOMO, líder en finanzas y consultoría estratégica.",
    creator: "@einerfritzp", // Si tiene una cuenta de Twitter, usa el @
    images: ["/previe-einer.png", "/previe-einer-2.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
