'use client'

import { useState } from 'react'
import { CreditCard, CheckCircle, Loader2, ExternalLink, AlertCircle, Crown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { PLANS, type PlanKey } from '@/lib/stripe/config'
import { useRouter } from 'next/navigation'

interface Subscription {
  plan: string
  status: string
  current_period_end?: string
  stripe_customer_id?: string
}

interface BillingClientProps {
  subscription?: Subscription | null
  assessmentCount: number
  documentCount: number
}

const planOrder: PlanKey[] = ['starter', 'growth', 'agency']

export function BillingClient({ subscription, assessmentCount, documentCount }: BillingClientProps) {
  const router = useRouter()
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null)
  const [portalLoading, setPortalLoading] = useState(false)

  const currentPlan = subscription?.plan as PlanKey | undefined
  const isActive = subscription?.status === 'active'

  const handleUpgrade = async (planKey: PlanKey) => {
    setLoadingPlan(planKey)
    try {
      const res = await fetch('/api/billing/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ planKey }),
      })
      const data = await res.json()
      if (data.url) window.location.href = data.url
    } catch (err) {
      console.error(err)
    } finally {
      setLoadingPlan(null)
    }
  }

  const handlePortal = async () => {
    setPortalLoading(true)
    try {
      const res = await fetch('/api/billing/portal', { method: 'POST' })
      const data = await res.json()
      if (data.url) window.location.href = data.url
    } catch (err) {
      console.error(err)
    } finally {
      setPortalLoading(false)
    }
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold text-white">Billing & Plan</h1>
        <p className="text-muted-foreground mt-1">Manage your subscription and billing.</p>
      </div>

      {/* Current Plan */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h2 className="text-sm font-medium text-muted-foreground mb-4">Current Plan</h2>
        {subscription && isActive ? (
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Crown className="h-5 w-5 text-primary" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold text-white capitalize">{subscription.plan}</span>
                  <span className="bg-green-500/10 text-green-400 border border-green-500/20 text-xs px-2 py-0.5 rounded-full">Active</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  ${PLANS[currentPlan!]?.price}/month
                  {subscription.current_period_end && (
                    <> · Renews {new Date(subscription.current_period_end).toLocaleDateString()}</>
                  )}
                </p>
              </div>
            </div>
            <Button
              variant="outline"
              onClick={handlePortal}
              disabled={portalLoading}
              className="border-border text-white gap-2"
            >
              {portalLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ExternalLink className="h-4 w-4" />}
              Manage Billing
            </Button>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center">
              <CreditCard className="h-5 w-5 text-muted-foreground" />
            </div>
            <div>
              <span className="text-lg font-bold text-white">Free Plan</span>
              <p className="text-sm text-muted-foreground">Upgrade to unlock document generation and more.</p>
            </div>
          </div>
        )}
      </div>

      {/* Usage */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h2 className="text-sm font-medium text-muted-foreground mb-4">Usage This Month</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { label: 'Assessments', value: assessmentCount, limit: currentPlan === 'starter' ? 1 : '∞' },
            { label: 'Documents Generated', value: documentCount, limit: currentPlan === 'starter' ? 1 : '∞' },
          ].map((item) => (
            <div key={item.label} className="bg-background border border-border rounded-lg p-4">
              <p className="text-sm text-muted-foreground">{item.label}</p>
              <div className="flex items-end gap-1 mt-1">
                <span className="text-2xl font-bold text-white">{item.value}</span>
                <span className="text-muted-foreground text-sm mb-0.5">/ {item.limit}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Past Due Alert */}
      {subscription?.status === 'past_due' && (
        <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4 flex items-start gap-3">
          <AlertCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-medium text-destructive">Payment failed</p>
            <p className="text-sm text-muted-foreground mt-1">Please update your payment method to keep your subscription active.</p>
            <Button onClick={handlePortal} size="sm" variant="outline" className="mt-2 border-destructive text-destructive">
              Update Payment Method
            </Button>
          </div>
        </div>
      )}

      {/* Plan Comparison */}
      <div>
        <h2 className="text-sm font-medium text-muted-foreground mb-4">Available Plans</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {planOrder.map((planKey) => {
            const plan = PLANS[planKey]
            const isCurrent = currentPlan === planKey && isActive
            const isHigher = planOrder.indexOf(planKey) > planOrder.indexOf(currentPlan || 'starter')

            return (
              <div key={planKey} className={`bg-card border rounded-lg p-5 flex flex-col ${isCurrent ? 'border-primary card-glow' : 'border-border'}`}>
                {isCurrent && (
                  <div className="bg-primary/10 text-primary text-xs font-medium px-2 py-0.5 rounded-full self-start mb-3">Current Plan</div>
                )}
                <h3 className="font-bold text-white mb-1">{plan.name}</h3>
                <div className="flex items-end gap-1 mb-4">
                  <span className="text-3xl font-black text-white">${plan.price}</span>
                  <span className="text-muted-foreground mb-0.5">/mo</span>
                </div>
                <ul className="space-y-2 flex-1 mb-4">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <CheckCircle className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>
                {!isCurrent && (
                  <Button
                    onClick={() => handleUpgrade(planKey)}
                    disabled={!!loadingPlan}
                    variant={isHigher ? 'default' : 'outline'}
                    className={isHigher ? 'bg-primary hover:bg-primary/90' : 'border-border text-white'}
                    size="sm"
                  >
                    {loadingPlan === planKey ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : isHigher ? (
                      'Upgrade'
                    ) : (
                      'Downgrade'
                    )}
                  </Button>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
