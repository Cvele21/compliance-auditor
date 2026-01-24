import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

export function formatDate(date: string | Date): string {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function getRiskColor(level: string): string {
  switch (level.toLowerCase()) {
    case 'low':
      return 'bg-green-500'
    case 'medium':
      return 'bg-yellow-500'
    case 'high':
      return 'bg-orange-500'
    case 'critical':
      return 'bg-red-500'
    default:
      return 'bg-gray-500'
  }
}

export function getRiskTextColor(level: string): string {
  switch (level.toLowerCase()) {
    case 'low':
      return 'text-green-700'
    case 'medium':
      return 'text-yellow-700'
    case 'high':
      return 'text-orange-700'
    case 'critical':
      return 'text-red-700'
    default:
      return 'text-gray-700'
  }
}

export function getRiskBgColor(level: string): string {
  switch (level.toLowerCase()) {
    case 'low':
      return 'bg-green-100'
    case 'medium':
      return 'bg-yellow-100'
    case 'high':
      return 'bg-orange-100'
    case 'critical':
      return 'bg-red-100'
    default:
      return 'bg-gray-100'
  }
}
