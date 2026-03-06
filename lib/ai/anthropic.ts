import Anthropic from "@anthropic-ai/sdk"

import type { AnalysisResult } from "./analyze-document"

const COMPLIANCE_PROMPT = `You are a compliance auditor AI. Analyze the following document for compliance risks and provide a detailed assessment.

Your analysis should identify:
1. Personal Identifiable Information (PII) - names, addresses, SSN, phone numbers, emails, etc.
2. Financial data exposure - credit cards, bank accounts, financial statements
3. GDPR/CCPA compliance issues - data processing concerns, consent requirements
4. Security vulnerabilities - passwords, API keys, sensitive credentials
5. Contract risk clauses - liability issues, unfavorable terms

Respond with a JSON object in this exact format (no markdown, just pure JSON):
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
- Respond ONLY with the JSON object, no additional text

Document to analyze:
`

export async function analyzeWithAnthropic(content: string): Promise<AnalysisResult> {
  if (!process.env.ANTHROPIC_API_KEY) {
    throw new Error("ANTHROPIC_API_KEY is not configured")
  }

  const client = new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY,
  })

  try {
    const message = await client.messages.create({
      model: "claude-3-5-sonnet-20241022",
      max_tokens: 4096,
      messages: [
        {
          role: "user",
          content: COMPLIANCE_PROMPT + content.slice(0, 50000),
        },
      ],
    })

    const textBlock = message.content.find((block): block is Anthropic.TextBlock => block.type === "text")
    if (!textBlock) {
      throw new Error("No text response from Anthropic")
    }

    // Extract JSON from response (in case there's any surrounding text)
    const jsonMatch = textBlock.text.match(/\{[\s\S]*\}/)
    if (!jsonMatch) {
      throw new Error("No valid JSON found in response")
    }

    const parsed = JSON.parse(jsonMatch[0]) as AnalysisResult
    return parsed
  } catch (error) {
    console.error("Anthropic analysis error:", error)
    throw new Error("Failed to analyze document with Anthropic")
  }
}
