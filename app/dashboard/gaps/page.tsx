import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { AlertCircle } from 'lucide-react'

export default async function GapsPage() {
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
            <AlertCircle className="h-10 w-10 text-[#0066ff]" />
            <div>
              <CardTitle className="text-2xl text-white">Track Remediation</CardTitle>
              <CardDescription className="text-[#94a3b8]">
                Monitor and close compliance gaps from your assessment
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-[#94a3b8] mb-6">
            Complete your assessment to see remediation gaps here.
          </p>
          <Link href="/assessment">
            <Button className="bg-[#0066ff] hover:bg-[#0052cc]">
              Start Assessment
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  )
}
