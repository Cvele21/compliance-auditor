'use client'

import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useAuth } from '@/components/layout/auth-provider'
import { CreditCard, User, Building } from 'lucide-react'
import Link from 'next/link'

export default function SettingsPage() {
  const { profile } = useAuth()

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Settings</h1>
          <p className="text-muted-foreground mt-1">Manage your account and billing</p>
        </div>

        <Card className="bg-card border-navy-border">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <User className="h-4 w-4 text-electric" />
              Account Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Full Name</Label>
              <Input value={profile?.full_name || ''} disabled className="bg-muted" />
            </div>
            <div className="space-y-2">
              <Label>Company Name</Label>
              <Input value={profile?.company_name || ''} disabled className="bg-muted" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-navy-border">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <CreditCard className="h-4 w-4 text-electric" />
              Billing & Subscription
            </CardTitle>
            <CardDescription>Manage your subscription plan and payment details</CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/settings/billing">
              <Button className="gap-2">
                <CreditCard className="h-4 w-4" />
                Manage Billing
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
