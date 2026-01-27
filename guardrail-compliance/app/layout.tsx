import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Toaster } from '@/components/ui/sonner'
import './globals.css'

export const metadata: Metadata = {
  title: 'Guardrail Compliance - Cybersecurity Compliance Platform',
  description: 'Professional cybersecurity compliance platform for NIST 800-171, FedRAMP, CMMC, and more. Military-grade security architecture with tamper-proof audit logging.',
  keywords: ['compliance', 'cybersecurity', 'NIST', 'FedRAMP', 'CMMC', 'audit', 'security'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  )
}
