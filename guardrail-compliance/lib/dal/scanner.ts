/**
 * Data Access Layer - Document Scanner (AI Analysis)
 * 
 * SECURITY CRITICAL: This module handles AI-powered document analysis.
 * 
 * Features:
 * - Sliding window document chunking for large files
 * - NIST 800-171 14 Control Family mapping with specific control IDs
 * - Evidence-based citations from source documents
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

// ============================================================================
// Types
// ============================================================================

export interface AnalysisRequest {
  documentContent: string
  documentName: string
  framework: ComplianceFramework
  userId: string
}

export interface AnalysisResponse {
  riskLevel: RiskLevel
  complianceScore: number
  findings: Finding[]
  recommendations: string[]
  framework: ComplianceFramework
  analyzedAt: string
  chunksAnalyzed: number
  rawResponse?: string
}

export interface SafeAnalysisResult {
  riskLevel: RiskLevel
  complianceScore: number
  findingsCount: number
  criticalCount: number
  highCount: number
  framework: ComplianceFramework
  analyzedAt: string
}

interface DocumentChunk {
  content: string
  startIndex: number
  endIndex: number
  chunkNumber: number
  totalChunks: number
}

// ============================================================================
// NIST 800-171 Control Families with Specific Control IDs
// ============================================================================

const NIST_800_171_CONTROLS = {
  'AC': {
    name: 'Access Control',
    controls: [
      'AC.1.001 - Limit system access to authorized users',
      'AC.1.002 - Limit system access to authorized processes',
      'AC.2.005 - Provide privacy and security notices',
      'AC.2.006 - Limit unsuccessful logon attempts',
      'AC.2.007 - Employ minimum password complexity',
      'AC.2.008 - Prohibit password reuse',
      'AC.2.009 - Allow temporary account lockout',
      'AC.2.016 - Control flow of CUI',
      'AC.3.017 - Separate duties of individuals',
      'AC.3.018 - Prevent non-privileged users from executing privileged functions',
      'AC.3.019 - Terminate sessions after defined inactivity',
      'AC.3.021 - Authorize remote execution',
      'AC.3.022 - Encrypt CUI on mobile devices'
    ]
  },
  'AT': {
    name: 'Awareness and Training',
    controls: [
      'AT.2.056 - Ensure managers understand security responsibilities',
      'AT.2.057 - Ensure users understand security responsibilities',
      'AT.3.058 - Provide insider threat awareness training'
    ]
  },
  'AU': {
    name: 'Audit and Accountability',
    controls: [
      'AU.2.041 - Ensure actions can be traced to individual users',
      'AU.2.042 - Create and retain audit logs',
      'AU.2.043 - Provide audit review, analysis, and reporting',
      'AU.2.044 - Alert for audit process failures',
      'AU.3.045 - Review and update audited events',
      'AU.3.046 - Alert on audit log failures',
      'AU.3.048 - Collect audit information into repositories',
      'AU.3.049 - Protect audit information from unauthorized access',
      'AU.3.050 - Limit audit log management',
      'AU.3.051 - Correlate audit records',
      'AU.3.052 - Provide audit reduction and report generation'
    ]
  },
  'CM': {
    name: 'Configuration Management',
    controls: [
      'CM.2.061 - Establish baseline configurations',
      'CM.2.062 - Employ the principle of least functionality',
      'CM.2.063 - Control and monitor user-installed software',
      'CM.2.064 - Establish security configuration settings',
      'CM.2.065 - Track and control changes',
      'CM.3.067 - Define and document processes for changes',
      'CM.3.068 - Restrict, disable, or prevent nonessential programs',
      'CM.3.069 - Apply deny-by-exception policy'
    ]
  },
  'IA': {
    name: 'Identification and Authentication',
    controls: [
      'IA.1.076 - Identify system users and processes',
      'IA.1.077 - Authenticate users and processes',
      'IA.2.078 - Enforce minimum password complexity',
      'IA.2.079 - Prohibit password reuse',
      'IA.2.080 - Allow temporary password use',
      'IA.2.081 - Store and transmit only encrypted passwords',
      'IA.2.082 - Obscure feedback of authentication information',
      'IA.3.083 - Use multifactor authentication',
      'IA.3.084 - Employ replay-resistant authentication',
      'IA.3.085 - Prevent identifier reuse',
      'IA.3.086 - Disable identifiers after inactivity'
    ]
  },
  'IR': {
    name: 'Incident Response',
    controls: [
      'IR.2.092 - Establish incident handling capability',
      'IR.2.093 - Detect and report events',
      'IR.2.094 - Analyze and triage events',
      'IR.2.096 - Develop and implement responses',
      'IR.2.097 - Perform root cause analysis',
      'IR.3.098 - Track, document, and report incidents',
      'IR.3.099 - Test incident response capability'
    ]
  },
  'MA': {
    name: 'Maintenance',
    controls: [
      'MA.2.111 - Perform maintenance on systems',
      'MA.2.112 - Provide controls for maintenance performed',
      'MA.2.113 - Require authorization for remote maintenance',
      'MA.2.114 - Supervise remote maintenance activities',
      'MA.3.115 - Ensure maintenance personnel authorization',
      'MA.3.116 - Maintain audit logs of maintenance activities'
    ]
  },
  'MP': {
    name: 'Media Protection',
    controls: [
      'MP.1.118 - Sanitize or destroy media with CUI',
      'MP.2.119 - Protect media during transport',
      'MP.2.120 - Implement cryptographic protection',
      'MP.2.121 - Control access to media with CUI',
      'MP.3.122 - Mark media with CUI markings',
      'MP.3.123 - Prohibit portable storage without authorization',
      'MP.3.124 - Control use of removable media',
      'MP.3.125 - Encrypt CUI on storage media'
    ]
  },
  'PS': {
    name: 'Personnel Security',
    controls: [
      'PS.2.127 - Screen individuals before access',
      'PS.2.128 - Ensure CUI protection during termination'
    ]
  },
  'PE': {
    name: 'Physical Protection',
    controls: [
      'PE.1.131 - Limit physical access to authorized individuals',
      'PE.1.132 - Escort visitors and monitor activity',
      'PE.1.133 - Maintain audit logs of physical access',
      'PE.1.134 - Control and manage physical access devices',
      'PE.2.135 - Protect and monitor physical facility',
      'PE.3.136 - Enforce safeguarding measures for CUI'
    ]
  },
  'RA': {
    name: 'Risk Assessment',
    controls: [
      'RA.2.141 - Periodically assess risk',
      'RA.2.142 - Scan for vulnerabilities',
      'RA.2.143 - Remediate vulnerabilities per assessment',
      'RA.3.144 - Periodically assess security controls'
    ]
  },
  'CA': {
    name: 'Security Assessment',
    controls: [
      'CA.2.157 - Develop and implement plans of action',
      'CA.2.158 - Periodically assess security controls',
      'CA.2.159 - Assess controls based on procedures',
      'CA.3.161 - Monitor security controls continuously',
      'CA.3.162 - Employ threat intelligence'
    ]
  },
  'SC': {
    name: 'System and Communications Protection',
    controls: [
      'SC.1.175 - Monitor, control, protect communications',
      'SC.1.176 - Implement subnetworks for public components',
      'SC.2.178 - Prohibit remote activation of collaborative devices',
      'SC.2.179 - Use encrypted sessions for remote access',
      'SC.3.177 - Employ FIPS-validated cryptography',
      'SC.3.180 - Employ architectural designs',
      'SC.3.181 - Separate user and management functionality',
      'SC.3.182 - Prevent unauthorized transfer',
      'SC.3.183 - Deny network traffic by default',
      'SC.3.184 - Prevent split tunneling',
      'SC.3.185 - Implement cryptographic mechanisms',
      'SC.3.186 - Terminate network connections',
      'SC.3.187 - Establish cryptographic key management',
      'SC.3.188 - Control use of mobile code',
      'SC.3.189 - Control VoIP',
      'SC.3.190 - Protect authenticity of communications',
      'SC.3.191 - Protect confidentiality of CUI at rest',
      'SC.3.192 - Implement Domain Name System filtering',
      'SC.3.193 - Implement email protections'
    ]
  },
  'SI': {
    name: 'System and Information Integrity',
    controls: [
      'SI.1.210 - Identify, report, and correct flaws',
      'SI.1.211 - Provide malicious code protection',
      'SI.1.212 - Update malicious code mechanisms',
      'SI.1.213 - Perform periodic and real-time scans',
      'SI.2.214 - Monitor system security alerts',
      'SI.2.216 - Monitor communications traffic',
      'SI.2.217 - Identify unauthorized use',
      'SI.3.218 - Employ spam protection',
      'SI.3.219 - Implement email protections',
      'SI.3.220 - Utilize sandboxing'
    ]
  }
}

// ============================================================================
// Document Chunking - Sliding Window Approach
// ============================================================================

const CHUNK_SIZE = 12000 // Characters per chunk
const CHUNK_OVERLAP = 2000 // Overlap between chunks for context

/**
 * Split document into manageable chunks using sliding window
 */
export function chunkDocument(content: string): DocumentChunk[] {
  const chunks: DocumentChunk[] = []
  const contentLength = content.length
  
  if (contentLength <= CHUNK_SIZE) {
    return [{
      content,
      startIndex: 0,
      endIndex: contentLength,
      chunkNumber: 1,
      totalChunks: 1
    }]
  }

  let startIndex = 0
  let chunkNumber = 1
  const totalChunks = Math.ceil(contentLength / (CHUNK_SIZE - CHUNK_OVERLAP))

  while (startIndex < contentLength) {
    const endIndex = Math.min(startIndex + CHUNK_SIZE, contentLength)
    
    // Try to end at a sentence boundary
    let adjustedEndIndex = endIndex
    if (endIndex < contentLength) {
      const lastPeriod = content.lastIndexOf('.', endIndex)
      const lastNewline = content.lastIndexOf('\n', endIndex)
      const boundary = Math.max(lastPeriod, lastNewline)
      
      if (boundary > startIndex + CHUNK_SIZE / 2) {
        adjustedEndIndex = boundary + 1
      }
    }

    chunks.push({
      content: content.slice(startIndex, adjustedEndIndex),
      startIndex,
      endIndex: adjustedEndIndex,
      chunkNumber,
      totalChunks
    })

    startIndex = adjustedEndIndex - CHUNK_OVERLAP
    if (startIndex < 0) startIndex = 0
    chunkNumber++

    // Safety check to prevent infinite loops
    if (chunkNumber > 100) break
  }

  // Update total chunks count
  chunks.forEach(chunk => {
    chunk.totalChunks = chunks.length
  })

  return chunks
}

// ============================================================================
// Evidence-Based System Prompt
// ============================================================================

function buildSystemPrompt(framework: ComplianceFramework): string {
  const frameworkDetails = getFrameworkDetails(framework)
  
  return `You are a CERTIFIED SENIOR CYBERSECURITY COMPLIANCE AUDITOR specializing in ${frameworkDetails.name}.

YOUR ROLE: Analyze documents for compliance gaps with ${frameworkDetails.name} requirements.

CRITICAL REQUIREMENTS:
1. Every finding MUST include a direct quote or specific reference from the source document as evidence
2. Map each finding to a specific control ID from the ${frameworkDetails.name} framework
3. Severity must be justified based on impact to CUI (Controlled Unclassified Information) protection
4. Remediation steps must be actionable and specific

EVIDENCE FORMAT:
For each finding, you MUST provide:
- Evidence: "Exact quote from document" (Section/Page reference if available)
- Control Violation: Specific control ID being violated
- Impact: How this affects CUI protection

CONTROL FAMILIES TO CHECK:
${frameworkDetails.controls.map((c, i) => `${i + 1}. ${c}`).join('\n')}

You must respond ONLY with valid JSON. No markdown, no explanations, just the JSON object.`
}

function buildAnalysisPrompt(chunk: DocumentChunk, framework: ComplianceFramework): string {
  const frameworkDetails = getFrameworkDetails(framework)
  
  return `Analyze this document section for ${frameworkDetails.name} compliance gaps.

DOCUMENT SECTION (Chunk ${chunk.chunkNumber}/${chunk.totalChunks}):
---BEGIN CONTENT---
${chunk.content}
---END CONTENT---

INSTRUCTIONS:
1. Identify ALL compliance gaps in this section
2. For EACH finding, include:
   - A direct quote from the text as evidence
   - The specific ${frameworkDetails.name} control ID being violated
   - Severity assessment (critical/high/medium/low)
   - Remediation steps

RESPOND WITH THIS EXACT JSON STRUCTURE:
{
  "chunk_score": <0-100 compliance score for this section>,
  "findings": [
    {
      "id": "<unique-id>",
      "title": "<concise title>",
      "description": "<detailed description of the compliance gap>",
      "evidence": "<EXACT QUOTE from the document that shows the issue>",
      "severity": "critical|high|medium|low",
      "control_family": "<e.g., Access Control (AC)>",
      "control_id": "<specific control ID, e.g., AC.1.001>",
      "remediation": "<specific, actionable steps to fix>"
    }
  ],
  "observations": ["<other relevant observations from this section>"]
}`
}

// ============================================================================
// Framework Details
// ============================================================================

function getFrameworkDetails(framework: ComplianceFramework): {
  name: string
  standard: string
  controls: string[]
} {
  const controlFamilies = Object.entries(NIST_800_171_CONTROLS).map(
    ([code, family]) => `${family.name} (${code})`
  )

  const frameworks: Record<ComplianceFramework, { name: string; standard: string; controls: string[] }> = {
    'NIST_800_171': {
      name: 'NIST SP 800-171 Rev. 2',
      standard: 'Protecting Controlled Unclassified Information (CUI) in Nonfederal Systems',
      controls: controlFamilies
    },
    'NIST_800_53': {
      name: 'NIST SP 800-53 Rev. 5',
      standard: 'Security and Privacy Controls for Information Systems and Organizations',
      controls: controlFamilies
    },
    'CMMC': {
      name: 'CMMC 2.0',
      standard: 'Cybersecurity Maturity Model Certification',
      controls: controlFamilies
    },
    'FedRAMP': {
      name: 'FedRAMP',
      standard: 'Federal Risk and Authorization Management Program',
      controls: controlFamilies
    },
    'SOC2': {
      name: 'SOC 2 Type II',
      standard: 'Service Organization Control 2 (Trust Service Criteria)',
      controls: ['Security', 'Availability', 'Processing Integrity', 'Confidentiality', 'Privacy']
    },
    'HIPAA': {
      name: 'HIPAA Security Rule',
      standard: 'Health Insurance Portability and Accountability Act',
      controls: ['Administrative Safeguards', 'Physical Safeguards', 'Technical Safeguards', 'Organizational Requirements']
    },
    'PCI_DSS': {
      name: 'PCI DSS v4.0',
      standard: 'Payment Card Industry Data Security Standard',
      controls: ['Network Security', 'Data Protection', 'Vulnerability Management', 'Access Control', 'Monitoring & Testing', 'Security Policies']
    },
    'GDPR': {
      name: 'GDPR',
      standard: 'General Data Protection Regulation',
      controls: ['Lawfulness', 'Purpose Limitation', 'Data Minimization', 'Accuracy', 'Storage Limitation', 'Integrity & Confidentiality', 'Accountability']
    }
  }
  
  return frameworks[framework]
}

// ============================================================================
// Main Analysis Function
// ============================================================================

export async function analyzeDocument(request: AnalysisRequest): Promise<AnalysisResponse> {
  if (!OPENAI_API_KEY) {
    throw new Error('OPENAI_API_KEY is not configured. Please set it in your environment variables.')
  }

  // Chunk the document
  const chunks = chunkDocument(request.documentContent)
  console.log(`[Scanner] Processing ${chunks.length} chunks for ${request.documentName}`)

  const allFindings: Finding[] = []
  const allObservations: string[] = []
  let totalScore = 0
  let processedChunks = 0

  // Process each chunk
  for (const chunk of chunks) {
    try {
      const chunkResult = await analyzeChunk(chunk, request.framework)
      
      if (chunkResult) {
        allFindings.push(...chunkResult.findings)
        allObservations.push(...(chunkResult.observations || []))
        totalScore += chunkResult.chunkScore
        processedChunks++
      }
    } catch (error) {
      console.error(`[Scanner] Error processing chunk ${chunk.chunkNumber}:`, error)
      // Continue with other chunks
    }
  }

  // Calculate overall score
  const overallScore = processedChunks > 0 
    ? Math.round(totalScore / processedChunks) 
    : 0

  // Deduplicate findings by control_id
  const uniqueFindings = deduplicateFindings(allFindings)

  // Determine risk level
  const riskLevel = calculateRiskLevel(uniqueFindings, overallScore)

  // Generate recommendations
  const recommendations = generateRecommendations(uniqueFindings, request.framework)

  const analysisResponse: AnalysisResponse = {
    riskLevel,
    complianceScore: overallScore,
    findings: uniqueFindings,
    recommendations,
    framework: request.framework,
    analyzedAt: new Date().toISOString(),
    chunksAnalyzed: processedChunks
  }

  // SECURITY: Taint the response
  experimental_taintObjectReference(
    'AI analysis response contains sensitive compliance findings. Use sanitizeForClient() for UI.',
    analysisResponse
  )

  return analysisResponse
}

async function analyzeChunk(
  chunk: DocumentChunk, 
  framework: ComplianceFramework
): Promise<{ findings: Finding[]; observations: string[]; chunkScore: number } | null> {
  const systemPrompt = buildSystemPrompt(framework)
  const userPrompt = buildAnalysisPrompt(chunk, framework)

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
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
        temperature: 0.2,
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
      return null
    }

    const parsed = JSON.parse(aiResponse)
    
    const findings: Finding[] = (parsed.findings || []).map((f: Record<string, unknown>, index: number) => ({
      id: f.id || `chunk${chunk.chunkNumber}-finding-${index + 1}`,
      title: String(f.title || 'Untitled Finding'),
      description: String(f.description || ''),
      severity: mapRiskLevel(String(f.severity || 'medium')),
      category: String(f.control_family || f.category || 'General'),
      control_id: f.control_id ? String(f.control_id) : null,
      remediation: String(f.remediation || 'Review and address this finding.'),
      evidence: f.evidence ? String(f.evidence) : undefined
    }))

    return {
      findings,
      observations: Array.isArray(parsed.observations) ? parsed.observations : [],
      chunkScore: Number(parsed.chunk_score) || 50
    }

  } catch (error) {
    console.error(`[Scanner] Chunk ${chunk.chunkNumber} analysis failed:`, error)
    return null
  }
}

function deduplicateFindings(findings: Finding[]): Finding[] {
  const seen = new Map<string, Finding>()
  
  for (const finding of findings) {
    const key = finding.control_id || finding.title
    const existing = seen.get(key)
    
    if (!existing || severityRank(finding.severity) > severityRank(existing.severity)) {
      seen.set(key, finding)
    }
  }
  
  return Array.from(seen.values())
}

function severityRank(severity: RiskLevel): number {
  const ranks: Record<RiskLevel, number> = {
    critical: 4,
    high: 3,
    medium: 2,
    low: 1,
    compliant: 0
  }
  return ranks[severity] || 0
}

function calculateRiskLevel(findings: Finding[], score: number): RiskLevel {
  const criticalCount = findings.filter(f => f.severity === 'critical').length
  const highCount = findings.filter(f => f.severity === 'high').length
  
  if (criticalCount > 0 || score < 30) return 'critical'
  if (highCount > 2 || score < 50) return 'high'
  if (findings.length > 5 || score < 70) return 'medium'
  if (findings.length > 0 || score < 90) return 'low'
  return 'compliant'
}

function generateRecommendations(findings: Finding[], framework: ComplianceFramework): string[] {
  const recommendations: string[] = []
  const controlFamilies = new Set(findings.map(f => f.category))
  
  // Framework-specific recommendations
  if (framework === 'NIST_800_171' || framework === 'CMMC') {
    if (controlFamilies.has('Access Control (AC)')) {
      recommendations.push('Implement multi-factor authentication for all CUI access points')
    }
    if (controlFamilies.has('Audit and Accountability (AU)')) {
      recommendations.push('Deploy centralized logging with tamper-evident storage')
    }
    if (controlFamilies.has('System and Communications Protection (SC)')) {
      recommendations.push('Implement FIPS 140-2 validated encryption for CUI at rest and in transit')
    }
  }

  // Severity-based recommendations
  const criticalFindings = findings.filter(f => f.severity === 'critical')
  if (criticalFindings.length > 0) {
    recommendations.push(`Address ${criticalFindings.length} critical findings immediately before any compliance assessment`)
  }

  // General recommendations
  if (findings.length > 10) {
    recommendations.push('Consider engaging a third-party assessor for comprehensive gap analysis')
  }
  
  recommendations.push('Document all remediation activities for audit trail purposes')
  
  return recommendations.slice(0, 5)
}

function mapRiskLevel(level: string | undefined): RiskLevel {
  const normalized = (level || '').toLowerCase().trim()
  
  switch (normalized) {
    case 'critical': return 'critical'
    case 'high': return 'high'
    case 'medium': return 'medium'
    case 'low': return 'low'
    case 'compliant': return 'compliant'
    default: return 'medium'
  }
}

// ============================================================================
// Utility Functions
// ============================================================================

export function sanitizeForClient(response: AnalysisResponse): SafeAnalysisResult {
  return {
    riskLevel: response.riskLevel,
    complianceScore: response.complianceScore,
    findingsCount: response.findings.length,
    criticalCount: response.findings.filter(f => f.severity === 'critical').length,
    highCount: response.findings.filter(f => f.severity === 'high').length,
    framework: response.framework,
    analyzedAt: response.analyzedAt
  }
}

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
      return extractBasicPdfText(buffer)
    case 'docx':
      return extractBasicDocxText(buffer)
    default:
      throw new Error(`Unsupported file format: ${extension}`)
  }
}

function extractBasicPdfText(buffer: ArrayBuffer): string {
  const text = new TextDecoder('utf-8', { fatal: false }).decode(buffer)
  const textContent = text
    .replace(/[\x00-\x1F\x7F-\x9F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  
  if (textContent.length < 100) {
    return '[PDF content requires pdf-parse library for full extraction.]'
  }
  
  return textContent.slice(0, 150000)
}

function extractBasicDocxText(buffer: ArrayBuffer): string {
  const text = new TextDecoder('utf-8', { fatal: false }).decode(buffer)
  const textContent = text
    .replace(/<[^>]+>/g, ' ')
    .replace(/[\x00-\x1F\x7F-\x9F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  
  if (textContent.length < 100) {
    return '[DOCX content requires mammoth library for full extraction.]'
  }
  
  return textContent.slice(0, 150000)
}

export function estimateAnalysisTime(documentLength: number): {
  estimatedSeconds: number
  complexity: 'low' | 'medium' | 'high'
} {
  const chunks = Math.ceil(documentLength / CHUNK_SIZE)
  const baseTime = 15 // seconds per chunk
  
  if (chunks <= 1) return { estimatedSeconds: 15, complexity: 'low' }
  if (chunks <= 3) return { estimatedSeconds: chunks * baseTime, complexity: 'medium' }
  return { estimatedSeconds: chunks * baseTime, complexity: 'high' }
}

/**
 * Get NIST 800-171 control details by ID
 */
export function getNISTControlDetails(controlId: string): {
  family: string
  familyCode: string
  controls: string[]
} | null {
  const familyCode = controlId.split('.')[0]
  const family = NIST_800_171_CONTROLS[familyCode as keyof typeof NIST_800_171_CONTROLS]
  
  if (!family) return null
  
  return {
    family: family.name,
    familyCode,
    controls: family.controls
  }
}
