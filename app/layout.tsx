import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Toaster } from '@/components/ui/toaster'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Veridat — CMMC Compliance Platform',
  description: 'AI-powered CMMC Level 2 compliance documentation platform for defense contractors. Generate SSP and POA&M documents in hours, not weeks.',
  keywords: ['CMMC', 'compliance', 'SSP', 'POA&M', 'defense contractors', 'NIST 800-171'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>
        {children}
        <Toaster />
      </body>
    </html>
  )
}
