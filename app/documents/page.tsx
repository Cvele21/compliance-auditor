import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { FileText } from 'lucide-react'

export default async function DocumentsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/auth/login')
  }

  return (
    <div className="space-y-8">
      <Card className="bg-[#0d1526] border-[#1e293b]">
        <CardHeader>
          <div className="flex items-center gap-3">
            <FileText className="h-10 w-10 text-[#0066ff]" />
            <div>
              <CardTitle className="text-2xl text-white">Documents</CardTitle>
              <CardDescription className="text-[#94a3b8]">
                Your SSP and POA&M files — generated after assessment completion
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <FileText className="h-12 w-12 text-[#94a3b8]/50 mb-4" />
            <p className="text-[#94a3b8] mb-4">
              Complete your CMMC assessment to generate your System Security Plan (SSP) and Plan of Action & Milestones (POA&M).
            </p>
            <Link href="/assessment">
              <Button className="bg-[#0066ff] hover:bg-[#0052cc]">
                Start Assessment
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
