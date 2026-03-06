import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { ClipboardList } from 'lucide-react'

export default async function AssessmentPage() {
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
            <ClipboardList className="h-10 w-10 text-[#0066ff]" />
            <div>
              <CardTitle className="text-2xl text-white">CMMC Level 2 Assessment</CardTitle>
              <CardDescription className="text-[#94a3b8]">
                110 controls across 14 families — plain English questionnaire
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-[#94a3b8] mb-6">
            The full questionnaire engine will be built in Phase 4. For now, this is a placeholder.
          </p>
          <Link href="/dashboard">
            <Button variant="outline" className="border-[#1e293b] text-[#94a3b8]">
              Back to Dashboard
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  )
}
