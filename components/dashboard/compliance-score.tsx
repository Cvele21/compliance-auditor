'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

interface ComplianceScoreCardProps {
  score: number
  total: number
}

export function ComplianceScoreCard({ score, total }: ComplianceScoreCardProps) {
  const percentage = total > 0 ? Math.round((score / total) * 100) : 0
  const circumference = 2 * Math.PI * 60
  const strokeDashoffset = circumference - (percentage / 100) * circumference

  const getColor = () => {
    if (percentage === 0) return '#1e293b'
    if (percentage < 50) return '#ef4444'
    if (percentage <= 80) return '#eab308'
    return '#22c55e'
  }

  return (
    <div className="glass-card p-6 h-full flex flex-col items-center justify-center">
      <h3 className="text-sm font-medium text-muted-foreground mb-4">Compliance Score</h3>

      <div className="relative w-36 h-36 mb-4">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 128 128">
          <circle
            cx="64"
            cy="64"
            r="60"
            fill="none"
            stroke="#1e293b"
            strokeWidth="8"
          />
          <circle
            cx="64"
            cy="64"
            r="60"
            fill="none"
            stroke={getColor()}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-bold text-white">{score}</span>
          <span className="text-xs text-muted-foreground">of {total}</span>
        </div>
      </div>

      {score === 0 ? (
        <Link
          href="/assessment"
          className="btn-primary text-sm px-4 py-2 flex items-center gap-2"
        >
          Start Your Assessment <ArrowRight className="h-4 w-4" />
        </Link>
      ) : (
        <p className="text-sm text-muted-foreground">{percentage}% compliant</p>
      )}
    </div>
  )
}
