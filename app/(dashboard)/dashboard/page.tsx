import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ClipboardCheck, FileText, AlertCircle, Calendar } from 'lucide-react'

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name, company_name')
    .eq('user_id', user!.id)
    .single()

  const firstName = profile?.full_name?.split(' ')[0] || 'there'
  const companyName = profile?.company_name || 'Your Company'

  return (
    <div className="space-y-8">
      {/* Welcome Card */}
      <Card className="bg-[#0d1526] border-[#0d1526]">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl text-white">
                Welcome back, {firstName}
              </CardTitle>
              <CardDescription className="text-[#94a3b8]">
                {companyName}
              </CardDescription>
            </div>
            <Badge variant="secondary" className="bg-[#0d1526] text-[#94a3b8] border border-[#0d1526]">
              Not Started
            </Badge>
          </div>
        </CardHeader>
      </Card>

      {/* Compliance Score Card */}
      <Card className="bg-[#0d1526] border-[#0d1526]">
        <CardHeader>
          <CardTitle className="text-white">Compliance Score</CardTitle>
          <CardDescription className="text-[#94a3b8]">
            Your progress toward CMMC Level 2
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="flex items-center justify-center w-32 h-32 rounded-full border-4 border-[#0066ff]/30 bg-[#0a0f1e]">
              <div className="text-center">
                <span className="text-4xl font-bold text-white">0</span>
                <span className="text-lg text-[#94a3b8]">/ 110</span>
              </div>
            </div>
            <div className="flex-1 text-center md:text-left">
              <p className="text-[#94a3b8] mb-4">
                Complete your CMMC assessment to see your compliance score.
              </p>
              <Link href="/assessment">
                <Button className="bg-[#0066ff] hover:bg-[#0052cc]">
                  Start Your Assessment
                </Button>
              </Link>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Action Cards */}
      <div className="grid md:grid-cols-3 gap-4">
        <Link href="/assessment">
          <Card className="bg-[#0d1526] border-[#0d1526] hover:border-[#0066ff]/30 transition-colors cursor-pointer h-full">
            <CardHeader>
              <ClipboardCheck className="h-10 w-10 text-[#0066ff] mb-2" />
              <CardTitle className="text-white">Start CMMC Assessment</CardTitle>
              <CardDescription className="text-[#94a3b8]">
                Answer plain English questions for all 110 controls
              </CardDescription>
            </CardHeader>
          </Card>
        </Link>
        <Link href="/documents">
          <Card className="bg-[#0d1526] border-[#0d1526] hover:border-[#0066ff]/30 transition-colors cursor-pointer h-full">
            <CardHeader>
              <FileText className="h-10 w-10 text-[#0066ff] mb-2" />
              <CardTitle className="text-white">View My Documents</CardTitle>
              <CardDescription className="text-[#94a3b8]">
                Download your SSP and POA&M files
              </CardDescription>
            </CardHeader>
          </Card>
        </Link>
        <Link href="/dashboard">
          <Card className="bg-[#0d1526] border-[#0d1526] hover:border-[#0066ff]/30 transition-colors cursor-pointer h-full">
            <CardHeader>
              <AlertCircle className="h-10 w-10 text-[#0066ff] mb-2" />
              <CardTitle className="text-white">Track Remediation</CardTitle>
              <CardDescription className="text-[#94a3b8]">
                Monitor and close compliance gaps
              </CardDescription>
            </CardHeader>
          </Card>
        </Link>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="bg-[#0d1526] border-[#0d1526]">
          <CardHeader className="pb-2">
            <CardDescription className="text-[#94a3b8]">Controls Completed</CardDescription>
            <CardTitle className="text-2xl text-white">0 / 110</CardTitle>
          </CardHeader>
        </Card>
        <Card className="bg-[#0d1526] border-[#0d1526]">
          <CardHeader className="pb-2">
            <CardDescription className="text-[#94a3b8]">Documents Generated</CardDescription>
            <CardTitle className="text-2xl text-white">0</CardTitle>
          </CardHeader>
        </Card>
        <Card className="bg-[#0d1526] border-[#0d1526]">
          <CardHeader className="pb-2">
            <CardDescription className="text-[#94a3b8]">Open Gaps</CardDescription>
            <CardTitle className="text-2xl text-white">--</CardTitle>
          </CardHeader>
        </Card>
        <Card className="bg-[#0d1526] border-[#0d1526]">
          <CardHeader className="pb-2">
            <CardDescription className="text-[#94a3b8]">Days Until Deadline</CardDescription>
            <CardTitle className="text-2xl text-white flex items-center gap-1">
              <Calendar className="h-5 w-5" />
              Set date
            </CardTitle>
          </CardHeader>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="bg-[#0d1526] border-[#0d1526]">
        <CardHeader>
          <CardTitle className="text-white">Recent Activity</CardTitle>
          <CardDescription className="text-[#94a3b8]">
            Your latest compliance actions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12 text-[#94a3b8]">
            <p className="mb-4">No activity yet — complete your assessment to get started</p>
            <Link href="/assessment">
              <Button variant="outline" className="border-[#0d1526]">
                Start Assessment
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
