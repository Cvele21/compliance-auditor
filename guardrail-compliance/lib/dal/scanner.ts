/**
 * Data Access Layer - Document Scanner (AI Analysis)
 * 
 * SECURITY CRITICAL: This module handles AI-powered document analysis.
 * 
 * Features:
 * - NIST 800-171 compliance checking
 * - CMMC 2.0 Level 1-3 assessment
 * - Multi-framework support
 * - Tainted responses to prevent client exposure
 * 
 * The OPENAI_API_KEY is protected by React Taint API and cannot
 * be accidentally exposed to client components.
 */

import { experimental_taintObjectReference, experimental_taintUniqueValue } from 'react'
import { ComplianceFramework, Finding, RiskLevel } from '@/types'

// Taint the API key on module load
const OPENAI_API_KEY = process.env.OPENAI_API_KEY || ''
if (OPENAI_API_KEY) {
  experimental_taintUniqueValue(
    'OPENAI_API_KEY must never be sent to the client. Use Server Actions for AI operations.',
    globalThis,
    OPENAI_API_KEY
  )
}

/**
 * Document analysis request
 */
export interface AnalysisRequest {
  documentContent: string
  documentName: string
  framework: ComplianceFramework
  userId: string
}

/**
 * AI Analysis response (TAINTED - cannot be passed to client directly)
 */
export interface AnalysisResponse {
  riskLevel: RiskLevel
  complianceScore: number
  findings: Finding[]
  recommendations: string[]
  framework: ComplianceFramework
  analyzedAt: string
  rawResponse?: string // Raw AI response for debugging
}

/**
 * Safe analysis result for client components
 * (Sanitized version without sensitive data)
 */
export interface SafeAnalysisResult {
  riskLevel: RiskLevel
  complianceScore: number
  findingsCount: number
  criticalCount: number
  highCount: number
  framework: ComplianceFramework
  analyzedAt: string
}

/**
 * NIST 800-171 Control Families
 */
const NIST_800_171_CONTROL_FAMILIES = [
  'Access Control (AC)',
  'Awareness and Training (AT)',
  'Audit and Accountability (AU)',
  'Configuration Management (CM)',
  'Identification and Authentication (IA)',
  'Incident Response (IR)',
  'Maintenance (MA)',
  'Media Protection (MP)',
  'Personnel Security (PS)',
  'Physical Protection (PE)',
  'Risk Assessment (RA)',
  'Security Assessment (CA)',
  'System and Communications Protection (SC)',
  'System and Information Integrity (SI)',
]

/**
 * CMMC 2.0 Domains
 */
const CMMC_DOMAINS = [
  'Access Control (AC)',
  'Asset Management (AM)',
  'Audit and Accountability (AU)',
  'Awareness and Training (AT)',
  'Configuration Management (CM)',
  'Identification and Authentication (IA)',
  'Incident Response (IR)',
  'Maintenance (MA)',
  'Media Protection (MP)',
  'Personnel Security (PS)',
  'Physical Protection (PE)',
  'Recovery (RE)',
  'Risk Management (RM)',
  'Security Assessment (CA)',
  'Situational Awareness (SA)',
  'System and Communications Protection (SC)',
  'System and Information Integrity (SI)',
]

/**
 * Build the cyber-compliance analysis prompt
 */
function buildCompliancePrompt(content: string, framework: ComplianceFramework): string {
  const frameworkDetails = getFrameworkDetails(framework)
  
  return `You are a senior cybersecurity compliance analyst specializing in ${frameworkDetails.name}.
Your task is to analyze the following document for compliance gaps, security risks, and policy violations.

FRAMEWORK: ${frameworkDetails.name}
STANDARD: ${frameworkDetails.standard}
CONTROL FAMILIES: ${frameworkDetails.controls.join(', ')}

DOCUMENT CONTENT:
---
${content.slice(0, 50000)} ${content.length > 50000 ? '... [TRUNCATED]' : ''}
---

ANALYSIS INSTRUCTIONS:
1. Identify ALL compliance gaps related to ${frameworkDetails.name}
2. Assess the severity of each finding (critical, high, medium, low)
3. Map findings to specific control IDs where applicable
4. Provide actionable remediation steps for each finding
5. Calculate an overall compliance score (0-100)

RESPONSE FORMAT (JSON):
{
  "compliance_score": <number 0-100>,
  "risk_level": "<critical|high|medium|low|compliant>",
  "findings": [
    {
      "id": "<unique-id>",
      "title": "<short title>",
      "description": "<detailed description>",
      "severity": "<critical|high|medium|low>",
      "category": "<control family>",
      "control_id": "<specific control ID or null>",
      "remediation": "<specific remediation steps>"
    }
  ],
  "recommendations": [
    "<high-level recommendation 1>",
    "<high-level recommendation 2>"
  ],
  "summary": "<brief overall assessment>"
}

Be thorough but precise. Focus on actionable findings that would affect ${frameworkDetails.name} certification or compliance status.`
}

/**
 * Get framework-specific details
 */
function getFrameworkDetails(framework: ComplianceFramework): {
  name: string
  standard: string
  controls: string[]
} {
  const frameworks: Record<ComplianceFramework, { name: string; standard: string; controls: string[] }> = {
    'NIST_800_171': {
      name: 'NIST 800-171',
      standard: 'Protecting Controlled Unclassified Information (CUI)',
      controls: NIST_800_171_CONTROL_FAMILIES
    },
    'NIST_800_53': {
      name: 'NIST 800-53',
      standard: 'Security and Privacy Controls for Federal Information Systems',
      controls: NIST_800_171_CONTROL_FAMILIES
    },
    'CMMC': {
      name: 'CMMC 2.0',
      standard: 'Cybersecurity Maturity Model Certification',
      controls: CMMC_DOMAINS
    },
    'FedRAMP': {
      name: 'FedRAMP',
      standard: 'Federal Risk and Authorization Management Program',
      controls: NIST_800_171_CONTROL_FAMILIES
    },
    'SOC2': {
      name: 'SOC 2',
      standard: 'Service Organization Control 2 (Trust Service Criteria)',
      controls: ['Security', 'Availability', 'Processing Integrity', 'Confidentiality', 'Privacy']
    },
    'HIPAA': {
      name: 'HIPAA',
      standard: 'Health Insurance Portability and Accountability Act',
      controls: ['Administrative Safeguards', 'Physical Safeguards', 'Technical Safeguards', 'Organizational Requirements']
    },
    'PCI_DSS': {
      name: 'PCI DSS',
      standard: 'Payment Card Industry Data Security Standard',
      controls: ['Build and Maintain a Secure Network', 'Protect Cardholder Data', 'Maintain a Vulnerability Management Program', 'Implement Strong Access Control Measures', 'Regularly Monitor and Test Networks', 'Maintain an Information Security Policy']
    },
    'GDPR': {
      name: 'GDPR',
      standard: 'General Data Protection Regulation',
      controls: ['Lawfulness', 'Purpose Limitation', 'Data Minimization', 'Accuracy', 'Storage Limitation', 'Integrity and Confidentiality', 'Accountability']
    }
  }
  
  return frameworks[framework]
}

/**
 * Analyze document content using AI
 * 
 * SECURITY: This function returns TAINTED data that cannot be
 * passed to client components. Use sanitizeForClient() to get
 * a safe version for the UI.
 * 
 * @param request - Analysis request with document content
 * @returns Tainted analysis response
 */
export async function analyzeDocument(request: AnalysisRequest): Promise<AnalysisResponse> {
  if (!OPENAI_API_KEY) {
    throw new Error('OPENAI_API_KEY is not configured. Please set it in your environment variables.')
  }

  const prompt = buildCompliancePrompt(request.documentContent, request.framework)

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'gpt-4-turbo-preview',
        messages: [
          {
            role: 'system',
            content: 'You are a cybersecurity compliance expert. Always respond with valid JSON only, no markdown or explanations.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.3,
        max_tokens: 4000,
        response_format: { type: 'json_object' }
      }),
    })

    if (!response.ok) {
      const error = await response.text()
      throw new Error(`OpenAI API error: ${response.status} - ${error}`)
    }

    const data = await response.json()
    const aiResponse = data.choices[0]?.message?.content

    if (!aiResponse) {
      throw new Error('No response from AI model')
    }

    const parsed = JSON.parse(aiResponse)
    
    // Build the analysis response
    const analysisResponse: AnalysisResponse = {
      riskLevel: mapRiskLevel(parsed.risk_level),
      complianceScore: Math.max(0, Math.min(100, parsed.compliance_score || 0)),
      findings: (parsed.findings || []).map((f: Record<string, unknown>, index: number) => ({
        id: f.id || `finding-${index + 1}`,
        title: f.title || 'Untitled Finding',
        description: f.description || '',
        severity: mapRiskLevel(f.severity as string),
        category: f.category || 'General',
        control_id: f.control_id || null,
        remediation: f.remediation || 'Review and address this finding.'
      })),
      recommendations: parsed.recommendations || [],
      framework: request.framework,
      analyzedAt: new Date().toISOString(),
      rawResponse: aiResponse
    }

    // SECURITY: Taint the response to prevent client exposure
    experimental_taintObjectReference(
      'AI analysis response contains sensitive compliance findings. Use sanitizeForClient() to get a safe version for the UI.',
      analysisResponse
    )

    return analysisResponse

  } catch (error) {
    console.error('Document analysis failed:', error)
    
    // Return a failed analysis response
    const failedResponse: AnalysisResponse = {
      riskLevel: 'critical',
      complianceScore: 0,
      findings: [{
        id: 'error-1',
        title: 'Analysis Failed',
        description: `Unable to analyze document: ${error instanceof Error ? error.message : 'Unknown error'}`,
        severity: 'critical',
        category: 'System Error',
        control_id: null,
        remediation: 'Please try again or contact support if the issue persists.'
      }],
      recommendations: ['Retry the analysis', 'Verify the document format is supported'],
      framework: request.framework,
      analyzedAt: new Date().toISOString()
    }

    experimental_taintObjectReference(
      'AI analysis response contains sensitive compliance findings.',
      failedResponse
    )

    return failedResponse
  }
}

/**
 * Map string risk level to typed RiskLevel
 */
function mapRiskLevel(level: string | undefined): RiskLevel {
  const normalized = (level || '').toLowerCase().trim()
  
  switch (normalized) {
    case 'critical':
      return 'critical'
    case 'high':
      return 'high'
    case 'medium':
      return 'medium'
    case 'low':
      return 'low'
    case 'compliant':
      return 'compliant'
    default:
      return 'medium'
  }
}

/**
 * Sanitize analysis response for client components
 * 
 * SECURITY: This creates a safe version of the analysis that can
 * be passed to client components without exposing sensitive details.
 */
export function sanitizeForClient(response: AnalysisResponse): SafeAnalysisResult {
  const criticalCount = response.findings.filter(f => f.severity === 'critical').length
  const highCount = response.findings.filter(f => f.severity === 'high').length

  return {
    riskLevel: response.riskLevel,
    complianceScore: response.complianceScore,
    findingsCount: response.findings.length,
    criticalCount,
    highCount,
    framework: response.framework,
    analyzedAt: response.analyzedAt
  }
}

/**
 * Extract text content from various file formats
 * 
 * Currently supports: PDF (basic), DOCX (basic), TXT
 * For production, use proper parsing libraries.
 */
export async function extractTextFromFile(
  file: File | ArrayBuffer,
  fileName: string
): Promise<string> {
  let buffer: ArrayBuffer
  
  if (file instanceof File) {
    buffer = await file.arrayBuffer()
  } else {
    buffer = file
  }

  const extension = fileName.toLowerCase().split('.').pop()

  switch (extension) {
    case 'txt':
      return new TextDecoder().decode(buffer)
    
    case 'pdf':
      // For MVP, we'll extract basic text
      // In production, use pdf-parse or similar
      return extractBasicPdfText(buffer)
    
    case 'docx':
      // For MVP, extract basic text from DOCX
      // In production, use mammoth or similar
      return extractBasicDocxText(buffer)
    
    default:
      throw new Error(`Unsupported file format: ${extension}`)
  }
}

/**
 * Basic PDF text extraction (placeholder for production library)
 */
function extractBasicPdfText(buffer: ArrayBuffer): string {
  // In production, use pdf-parse library
  // This is a placeholder that extracts readable text patterns
  const text = new TextDecoder('utf-8', { fatal: false }).decode(buffer)
  
  // Extract text between stream markers (very basic)
  const textContent = text
    .replace(/[\x00-\x1F\x7F-\x9F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  
  if (textContent.length < 100) {
    return '[PDF content extraction requires pdf-parse library. Please install it for full functionality.]'
  }
  
  return textContent.slice(0, 100000) // Limit size
}

/**
 * Basic DOCX text extraction (placeholder for production library)
 */
function extractBasicDocxText(buffer: ArrayBuffer): string {
  // In production, use mammoth library
  // DOCX files are ZIP archives containing XML
  const text = new TextDecoder('utf-8', { fatal: false }).decode(buffer)
  
  // Very basic extraction of text from XML tags
  const textContent = text
    .replace(/<[^>]+>/g, ' ')
    .replace(/[\x00-\x1F\x7F-\x9F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  
  if (textContent.length < 100) {
    return '[DOCX content extraction requires mammoth library. Please install it for full functionality.]'
  }
  
  return textContent.slice(0, 100000) // Limit size
}

/**
 * Estimate analysis complexity based on document size
 */
export function estimateAnalysisTime(documentLength: number): {
  estimatedSeconds: number
  complexity: 'low' | 'medium' | 'high'
} {
  if (documentLength < 5000) {
    return { estimatedSeconds: 15, complexity: 'low' }
  } else if (documentLength < 20000) {
    return { estimatedSeconds: 30, complexity: 'medium' }
  } else {
    return { estimatedSeconds: 60, complexity: 'high' }
  }
}
