'use client'

import Link from 'next/link'
import { Shield } from 'lucide-react'

export function Logo({ size = 'default' }: { size?: 'default' | 'large' }) {
  const iconSize = size === 'large' ? 'w-10 h-10' : 'w-8 h-8'
  const textSize = size === 'large' ? 'text-2xl' : 'text-xl'

  return (
    <Link href="/" className="flex items-center gap-2">
      <div className={`${iconSize} bg-electric-500 rounded-lg flex items-center justify-center`}>
        <Shield className="w-5 h-5 text-white" />
      </div>
      <span className={`${textSize} font-bold text-white`}>Veridat</span>
    </Link>
  )
}
