import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CreditCard, User } from 'lucide-react'

export default function SettingsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Settings</h1>
        <p className="text-[#94a3b8]">
          Manage your account and billing
        </p>
      </div>

      <div className="grid gap-6">
        <Card className="bg-[#0d1526] border-[#0d1526]">
          <CardHeader>
            <User className="h-10 w-10 text-[#0066ff] mb-2" />
            <CardTitle className="text-white">Account</CardTitle>
            <CardDescription className="text-[#94a3b8]">
              Update your profile and company information
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="border-[#0d1526]">
              Edit Profile
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-[#0d1526] border-[#0d1526]">
          <CardHeader>
            <CreditCard className="h-10 w-10 text-[#0066ff] mb-2" />
            <CardTitle className="text-white">Billing</CardTitle>
            <CardDescription className="text-[#94a3b8]">
              Manage your subscription and payment methods
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-[#94a3b8] mb-4">
              Stripe billing will be built in Phase 6.
            </p>
            <Link href="/settings/billing">
              <Button className="bg-[#0066ff] hover:bg-[#0052cc]" disabled>
                Billing (Coming in Phase 6)
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
