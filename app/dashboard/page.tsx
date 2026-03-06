'use client'

import { useAuth } from '@/components/layout/auth-provider'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { ComplianceScoreRing } from '@/components/dashboard/compliance-score-ring'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ClipboardCheck, FileText, AlertTriangle, Calendar, ArrowRight, Activity } from 'lucide-react'
import Link from 'next/link'

export default function DashboardPage() {
  const { profile } = useAuth()
  const firstName = profile?.full_name?.split(' ')[0] || 'User'

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <Card className="bg-gradient-to-r from-electric/10 via-card to-card border-navy-border">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold">Welcome back, {firstName}</h1>
                <p className="text-muted-foreground mt-1">{profile?.company_name || 'Your Company'}</p>
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted text-muted-foreground text-sm">
                <div className="w-2 h-2 rounded-full bg-muted-foreground" />
                Not Started
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-3 gap-6">
          <Card className="bg-card border-navy-border">
            <CardHeader>
              <CardTitle className="text-base">Compliance Score</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center">
              <ComplianceScoreRing score={0} total={110} />
              <p className="text-sm text-muted-foreground mt-4 text-center">
                Complete your assessment to see your score
              </p>
              <Link href="/assessment" className="mt-3">
                <Button size="sm" className="gap-2">
                  Start Assessment <ArrowRight className="h-3 w-3" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          <div className="lg:col-span-2 grid sm:grid-cols-3 gap-4">
            <Link href="/assessment">
              <Card className="bg-card border-navy-border hover:border-electric/30 transition-colors cursor-pointer h-full">
                <CardContent className="p-6 flex flex-col items-center text-center gap-3">
                  <div className="w-12 h-12 bg-electric/10 rounded-lg flex items-center justify-center">
                    <ClipboardCheck className="h-6 w-6 text-electric" />
                  </div>
                  <h3 className="font-semibold">Start CMMC Assessment</h3>
                  <p className="text-xs text-muted-foreground">14 control families, plain English questions</p>
                </CardContent>
              </Card>
            </Link>
            <Link href="/documents">
              <Card className="bg-card border-navy-border hover:border-electric/30 transition-colors cursor-pointer h-full">
                <CardContent className="p-6 flex flex-col items-center text-center gap-3">
                  <div className="w-12 h-12 bg-electric/10 rounded-lg flex items-center justify-center">
                    <FileText className="h-6 w-6 text-electric" />
                  </div>
                  <h3 className="font-semibold">View My Documents</h3>
                  <p className="text-xs text-muted-foreground">SSP and POA&M files</p>
                </CardContent>
              </Card>
            </Link>
            <Link href="/dashboard">
              <Card className="bg-card border-navy-border hover:border-electric/30 transition-colors cursor-pointer h-full">
                <CardContent className="p-6 flex flex-col items-center text-center gap-3">
                  <div className="w-12 h-12 bg-electric/10 rounded-lg flex items-center justify-center">
                    <AlertTriangle className="h-6 w-6 text-electric" />
                  </div>
                  <h3 className="font-semibold">Track Remediation</h3>
                  <p className="text-xs text-muted-foreground">Fix gaps and improve score</p>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Controls Completed', value: '0/110', icon: ClipboardCheck },
            { label: 'Documents Generated', value: '0', icon: FileText },
            { label: 'Open Gaps', value: '--', icon: AlertTriangle },
            { label: 'Days Until Deadline', value: '--', icon: Calendar },
          ].map((stat, i) => (
            <Card key={i} className="bg-card border-navy-border">
              <CardContent className="p-4 flex items-center gap-4">
                <div className="w-10 h-10 bg-electric/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <stat.icon className="h-5 w-5 text-electric" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="bg-card border-navy-border">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Activity className="h-4 w-4 text-electric" />
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center py-8 text-center">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
                <Activity className="h-8 w-8 text-muted-foreground" />
              </div>
              <p className="text-muted-foreground text-sm mb-4">
                No activity yet — complete your assessment to get started
              </p>
              <Link href="/assessment">
                <Button variant="outline" size="sm" className="gap-2">
                  Start Assessment <ArrowRight className="h-3 w-3" />
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
