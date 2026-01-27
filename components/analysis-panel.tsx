'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { RiskBadge } from '@/components/risk-badge'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Separator } from '@/components/ui/separator'
import { formatDate } from '@/lib/utils'
import { 
  Shield, 
  AlertTriangle, 
  FileText, 
  MapPin, 
  Lightbulb,
  Bot
} from 'lucide-react'
import type { AnalysisWithFlags, RiskFlag } from '@/types'

interface AnalysisPanelProps {
  analysis: AnalysisWithFlags
}

const categoryIcons: Record<string, React.ReactNode> = {
  PII: <Shield className="h-4 w-4" />,
  Financial: <FileText className="h-4 w-4" />,
  GDPR: <Shield className="h-4 w-4" />,
  Security: <AlertTriangle className="h-4 w-4" />,
  Contract: <FileText className="h-4 w-4" />,
  Other: <AlertTriangle className="h-4 w-4" />,
}

export function AnalysisPanel({ analysis }: AnalysisPanelProps) {
  const riskFlags = analysis.risk_flags || []
  
  const groupedFlags = riskFlags.reduce((acc, flag) => {
    const category = flag.category
    if (!acc[category]) {
      acc[category] = []
    }
    acc[category].push(flag)
    return acc
  }, {} as Record<string, RiskFlag[]>)

  return (
    <div className="space-y-6">
      {/* Summary Card */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Bot className="h-5 w-5 text-primary" />
              </div>
              <div>
                <CardTitle className="text-lg">Analysis Summary</CardTitle>
                <CardDescription>
                  Analyzed with {analysis.ai_provider === 'openai' ? 'OpenAI GPT-4' : 'Anthropic Claude'}
                </CardDescription>
              </div>
            </div>
            <RiskBadge level={analysis.overall_risk_level} />
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-slate-600">{analysis.summary}</p>
          <div className="flex items-center gap-4 mt-4 text-sm text-muted-foreground">
            <span>Analyzed: {formatDate(analysis.created_at)}</span>
            <Separator orientation="vertical" className="h-4" />
            <span>{riskFlags.length} risk{riskFlags.length !== 1 ? 's' : ''} identified</span>
          </div>
        </CardContent>
      </Card>

      {/* Risk Flags */}
      {riskFlags.length > 0 ? (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Risk Findings</CardTitle>
            <CardDescription>
              Detailed breakdown of identified compliance risks
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion type="multiple" className="w-full">
              {Object.entries(groupedFlags).map(([category, flags]) => (
                <AccordionItem key={category} value={category}>
                  <AccordionTrigger className="hover:no-underline">
                    <div className="flex items-center gap-3">
                      <div className="p-1.5 bg-slate-100 rounded">
                        {categoryIcons[category] || categoryIcons.Other}
                      </div>
                      <span className="font-medium">{category}</span>
                      <Badge variant="outline" className="ml-2">
                        {flags.length}
                      </Badge>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-4 pt-2">
                      {flags.map((flag) => (
                        <RiskFlagCard key={flag.id} flag={flag} />
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent className="text-center py-12">
            <div className="p-3 bg-green-100 rounded-full w-fit mx-auto mb-4">
              <Shield className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">
              No Risks Identified
            </h3>
            <p className="text-muted-foreground max-w-md mx-auto">
              The analysis did not find any significant compliance risks in this document.
              The document appears to be compliant with standard regulations.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

function RiskFlagCard({ flag }: { flag: RiskFlag }) {
  return (
    <div className="border rounded-lg p-4 bg-slate-50/50">
      <div className="flex items-start justify-between gap-4 mb-3">
        <h4 className="font-medium text-slate-900">{flag.title}</h4>
        <RiskBadge level={flag.severity} size="sm" />
      </div>
      
      <p className="text-sm text-slate-600 mb-4">{flag.description}</p>
      
      {flag.location && (
        <div className="flex items-start gap-2 mb-3 p-3 bg-white rounded border">
          <MapPin className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" />
          <div>
            <p className="text-xs text-muted-foreground mb-1">Location in document:</p>
            <p className="text-sm text-slate-700 italic">&ldquo;{flag.location}&rdquo;</p>
          </div>
        </div>
      )}
      
      {flag.recommendation && (
        <div className="flex items-start gap-2 p-3 bg-blue-50 rounded border border-blue-100">
          <Lightbulb className="h-4 w-4 text-primary mt-0.5 shrink-0" />
          <div>
            <p className="text-xs text-primary font-medium mb-1">Recommendation:</p>
            <p className="text-sm text-slate-700">{flag.recommendation}</p>
          </div>
        </div>
      )}
    </div>
  )
}
