import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Toaster } from '@/components/ui/toaster'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Veridat — CMMC Compliance Platform',
  description: 'CMMC Level 2 compliance documentation platform for defense contractors. Generate audit-ready SSPs and POA&Ms in minutes.',
  keywords: ['CMMC', 'compliance', 'cybersecurity', 'defense contractors', 'NIST 800-171', 'SSP'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className} style={{ backgroundColor: '#0a0f1e' }}>
        {children}
        <Toaster />
      </body>
    </html>
  )
}
