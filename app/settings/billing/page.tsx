'use client'

import { useState } from 'react'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CheckCircle, CreditCard, ArrowRight, AlertTriangle } from 'lucide-react'
import { useAuth } from '@/components/layout/auth-provider'
import { PLANS } from '@/lib/stripe/config'

export default function BillingPage() {
  const { profile } = useAuth()
  const [currentPlan] = useState<string>('free')
  const [loading, setLoading] = useState<string | null>(null)

  async function handleSubscribe(plan: string) {
    setLoading(plan)
    try {
      const res = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plan }),
      })
      const { url } = await res.json()
      if (url) window.location.href = url
    } catch (err) {
      console.error('Checkout error:', err)
    }
    setLoading(null)
  }

  async function handleManageBilling() {
    try {
      const res = await fetch('/api/stripe/portal', { method: 'POST' })
      const { url } = await res.json()
      if (url) window.location.href = url
    } catch (err) {
      console.error('Portal error:', err)
    }
  }

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Billing & Subscription</h1>
          <p className="text-muted-foreground mt-1">Manage your plan and payment details</p>
        </div>

        <Card className="bg-card border-navy-border">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <CreditCard className="h-4 w-4 text-electric" />
              Current Plan
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-lg font-semibold capitalize">{currentPlan === 'free' ? 'Free Trial' : currentPlan}</p>
                <p className="text-sm text-muted-foreground">
                  {currentPlan === 'free'
                    ? 'Upgrade to access assessments and document generation'
                    : 'Your subscription is active'}
                </p>
              </div>
              {currentPlan !== 'free' && (
                <Button variant="outline" onClick={handleManageBilling}>
                  Manage Billing
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-3 gap-6">
          {(Object.entries(PLANS) as [string, typeof PLANS[keyof typeof PLANS]][]).map(([key, plan]) => (
            <Card
              key={key}
              className={`bg-card border-navy-border relative ${
                key === 'growth' ? 'ring-1 ring-electric border-electric' : ''
              }`}
            >
              {key === 'growth' && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-electric text-white text-xs font-semibold px-3 py-1 rounded-full">
                  Most Popular
                </div>
              )}
              <CardHeader>
                <CardTitle>{plan.name}</CardTitle>
                <CardDescription>
                  <span className="text-3xl font-bold text-white">${plan.price}</span>
                  <span className="text-muted-foreground">/month</span>
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-electric flex-shrink-0 mt-0.5" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  className="w-full gap-2"
                  variant={key === 'growth' ? 'default' : 'outline'}
                  onClick={() => handleSubscribe(key)}
                  disabled={loading === key || currentPlan === key}
                >
                  {currentPlan === key ? 'Current Plan' : loading === key ? 'Loading...' : 'Subscribe'}
                  {currentPlan !== key && <ArrowRight className="h-4 w-4" />}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="bg-card border-navy-border">
          <CardHeader>
            <CardTitle className="text-base">Invoice History</CardTitle>
            <CardDescription>Your recent invoices and payments</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8 text-muted-foreground text-sm">
              No invoices yet. Subscribe to a plan to get started.
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
