import { analyzeWithOpenAI } from './openai'
import { analyzeWithAnthropic } from './anthropic'
import type { AIProvider, RiskLevel } from '@/types'

export interface RiskFlagResult {
  category: string
  severity: RiskLevel
  title: string
  description: string
  location: string
  recommendation: string
}

export interface AnalysisResult {
  overall_risk_level: RiskLevel
  summary: string
  risk_flags: RiskFlagResult[]
}

export async function analyzeDocument(
  content: string,
  provider: AIProvider
): Promise<AnalysisResult> {
  if (provider === 'openai') {
    return analyzeWithOpenAI(content)
  } else if (provider === 'anthropic') {
    return analyzeWithAnthropic(content)
  } else {
    throw new Error(`Unsupported AI provider: ${provider}`)
  }
}
