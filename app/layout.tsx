import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Toaster } from '@/components/ui/toaster'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Veridat — CMMC Compliance Platform for Defense Contractors',
  description: 'Veridat by Compliance Core: The fastest way for defense contractors to achieve CMMC Level 2 compliance. Auto-generate your SSP, track gaps, and get audit-ready.',
  keywords: ['CMMC', 'compliance', 'defense contractor', 'cybersecurity', 'NIST 800-171', 'SSP', 'POA&M'],
  openGraph: {
    title: 'Veridat — CMMC Compliance Platform',
    description: 'Get CMMC Level 2 audit-ready in days, not months.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={`${inter.className} bg-[#0a0f1e] text-white antialiased`}>
        {children}
        <Toaster />
      </body>
    </html>
  )
}
