import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Toaster } from '@/components/ui/toaster'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Veridat — CMMC Compliance for Defense Contractors',
  description: 'Achieve CMMC Level 2 compliance faster. Generate your System Security Plan, track your 110 controls, and prepare for your assessment.',
  keywords: ['CMMC', 'compliance', 'defense contractors', 'NIST 800-171', 'SSP', 'security plan'],
  openGraph: {
    title: 'Veridat — CMMC Compliance Platform',
    description: 'Purpose-built CMMC Level 2 compliance for defense contractors.',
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
      <body className={`${inter.className} bg-background text-foreground antialiased`}>
        {children}
        <Toaster />
      </body>
    </html>
  )
}
