import OpenAI from 'openai'
import type { AnalysisResult } from './analyze-document'

function getOpenAIClient() {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error('OPENAI_API_KEY is not configured')
  }
  return new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
}

const COMPLIANCE_PROMPT = `You are a compliance auditor AI. Analyze the following document for compliance risks and provide a detailed assessment.

Your analysis should identify:
1. Personal Identifiable Information (PII) - names, addresses, SSN, phone numbers, emails, etc.
2. Financial data exposure - credit cards, bank accounts, financial statements
3. GDPR/CCPA compliance issues - data processing concerns, consent requirements
4. Security vulnerabilities - passwords, API keys, sensitive credentials
5. Contract risk clauses - liability issues, unfavorable terms

Respond with a JSON object in this exact format:
{
  "overall_risk_level": "low" | "medium" | "high" | "critical",
  "summary": "Brief overall assessment (2-3 sentences)",
  "risk_flags": [
    {
      "category": "PII" | "Financial" | "GDPR" | "Security" | "Contract" | "Other",
      "severity": "low" | "medium" | "high" | "critical",
      "title": "Short title for this risk",
      "description": "Detailed description of the risk",
      "location": "Where in the document this was found (quote if possible)",
      "recommendation": "Specific action to remediate this risk"
    }
  ]
}

Important guidelines:
- Be thorough but avoid false positives
- Provide specific, actionable recommendations
- Quote relevant text when possible
- If no risks are found, return an empty risk_flags array with "low" overall risk

Document to analyze:
`

export async function analyzeWithOpenAI(content: string): Promise<AnalysisResult> {
  try {
    const openai = getOpenAIClient()
    const response = await openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages: [
        {
          role: 'system',
          content: 'You are a compliance auditor AI. Always respond with valid JSON only.',
        },
        {
          role: 'user',
          content: COMPLIANCE_PROMPT + content.slice(0, 50000), // Limit content length
        },
      ],
      response_format: { type: 'json_object' },
      temperature: 0.3,
      max_tokens: 4000,
    })

    const result = response.choices[0]?.message?.content
    if (!result) {
      throw new Error('No response from OpenAI')
    }

    const parsed = JSON.parse(result) as AnalysisResult
    return parsed
  } catch (error) {
    console.error('OpenAI analysis error:', error)
    throw new Error('Failed to analyze document with OpenAI')
  }
}
