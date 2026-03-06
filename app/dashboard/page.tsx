import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Shield, FileText, ClipboardList, AlertCircle } from 'lucide-react'

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/auth/login')
  }

  const firstName = user.user_metadata?.full_name?.split(' ')[0] || 'there'
  const companyName = user.user_metadata?.company_name || 'Your Company'

  return (
    <div className="space-y-8">
      {/* Welcome Card */}
      <Card className="bg-[#0d1526] border-[#1e293b]">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl text-white">
                Welcome back, {firstName}
              </CardTitle>
              <CardDescription className="text-[#94a3b8] mt-1">
                {companyName}
              </CardDescription>
            </div>
            <Badge variant="secondary" className="bg-[#1e293b] text-[#94a3b8]">
              Not Started
            </Badge>
          </div>
        </CardHeader>
      </Card>

      {/* Compliance Score Card */}
      <Card className="bg-[#0d1526] border-[#1e293b]">
        <CardHeader>
          <CardTitle className="text-white">Compliance Score</CardTitle>
          <CardDescription className="text-[#94a3b8]">
            Your CMMC Level 2 progress
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center gap-6">
            <div className="relative w-32 h-32">
              <Progress value={0} className="h-32 w-32 rounded-full [&>div]:bg-[#0066ff]" />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-bold text-white">0</span>
                <span className="text-sm text-[#94a3b8]">/110</span>
              </div>
            </div>
            <p className="text-[#94a3b8] text-center">
              Complete your assessment to see your compliance score
            </p>
            <Link href="/assessment">
              <Button className="bg-[#0066ff] hover:bg-[#0052cc]">
                Start Your Assessment
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>

      {/* Quick Action Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        <Link href="/assessment">
          <Card className="bg-[#0d1526] border-[#1e293b] hover:border-[#0066ff]/50 transition-colors cursor-pointer h-full">
            <CardHeader>
              <ClipboardList className="h-10 w-10 text-[#0066ff] mb-2" />
              <CardTitle className="text-white">Start CMMC Assessment</CardTitle>
              <CardDescription className="text-[#94a3b8]">
                Complete the questionnaire to assess your compliance
              </CardDescription>
            </CardHeader>
          </Card>
        </Link>
        <Link href="/documents">
          <Card className="bg-[#0d1526] border-[#1e293b] hover:border-[#0066ff]/50 transition-colors cursor-pointer h-full">
            <CardHeader>
              <FileText className="h-10 w-10 text-[#0066ff] mb-2" />
              <CardTitle className="text-white">View My Documents</CardTitle>
              <CardDescription className="text-[#94a3b8]">
                Access your SSP and POA&M files
              </CardDescription>
            </CardHeader>
          </Card>
        </Link>
        <Link href="/dashboard/gaps">
          <Card className="bg-[#0d1526] border-[#1e293b] hover:border-[#0066ff]/50 transition-colors cursor-pointer h-full">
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
        <Card className="bg-[#0d1526] border-[#1e293b]">
          <CardContent className="pt-6">
            <p className="text-sm text-[#94a3b8]">Controls Completed</p>
            <p className="text-2xl font-bold text-white">0/110</p>
          </CardContent>
        </Card>
        <Card className="bg-[#0d1526] border-[#1e293b]">
          <CardContent className="pt-6">
            <p className="text-sm text-[#94a3b8]">Documents Generated</p>
            <p className="text-2xl font-bold text-white">0</p>
          </CardContent>
        </Card>
        <Card className="bg-[#0d1526] border-[#1e293b]">
          <CardContent className="pt-6">
            <p className="text-sm text-[#94a3b8]">Open Gaps</p>
            <p className="text-2xl font-bold text-white">--</p>
          </CardContent>
        </Card>
        <Card className="bg-[#0d1526] border-[#1e293b]">
          <CardContent className="pt-6">
            <p className="text-sm text-[#94a3b8]">Days Until Deadline</p>
            <p className="text-2xl font-bold text-white">--</p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="bg-[#0d1526] border-[#1e293b]">
        <CardHeader>
          <CardTitle className="text-white">Recent Activity</CardTitle>
          <CardDescription className="text-[#94a3b8]">
            Your latest compliance actions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <Shield className="h-12 w-12 text-[#94a3b8]/50 mb-4" />
            <p className="text-[#94a3b8] mb-4">
              No activity yet — complete your assessment to get started
            </p>
            <Link href="/assessment">
              <Button variant="outline" className="border-[#1e293b] text-[#94a3b8]">
                Start Assessment
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
