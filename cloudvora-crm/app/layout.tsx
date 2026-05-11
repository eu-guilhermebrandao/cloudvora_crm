import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { TooltipProvider } from "@/components/ui/tooltip"
import "./globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: {
    default: "Cloudvora CRM",
    template: "%s | Cloudvora CRM",
  },
  description:
    "CRM para PMEs, freelancers e times de vendas. Pipeline Kanban visual, gestão de leads e colaboração multi-workspace.",
  keywords: ["CRM", "vendas", "pipeline", "leads", "kanban", "gestão comercial"],
  authors: [{ name: "Cloudvora" }],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Cloudvora CRM",
    title: "Cloudvora CRM — Pipeline e Gestão de Leads",
    description:
      "CRM para PMEs, freelancers e times de vendas. Pipeline Kanban visual, gestão de leads e colaboração multi-workspace.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cloudvora CRM",
    description: "CRM para PMEs, freelancers e times de vendas.",
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full">
        <TooltipProvider>{children}</TooltipProvider>
      </body>
    </html>
  )
}
