'use client'

import { useState } from 'react'
import { CheckCircle, CreditCard, Loader2 } from 'lucide-react'
import { PLANS, type PlanKey } from '@/lib/stripe/config'

export default function BillingPage() {
  const [currentPlan] = useState<PlanKey | 'free'>('free')
  const [loading, setLoading] = useState<string | null>(null)
  const [showCancelModal, setShowCancelModal] = useState(false)

  const handleUpgrade = async (plan: PlanKey) => {
    setLoading(plan)
    try {
      const res = await fetch('/api/billing/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plan }),
      })
      const { url } = await res.json()
      if (url) window.location.href = url
    } catch {
      // Error handling
    } finally {
      setLoading(null)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Billing & Subscription</h1>
        <p className="text-muted-foreground mt-1">Manage your plan and payment details</p>
      </div>

      <div className="glass-card p-6">
        <div className="flex items-center gap-3 mb-4">
          <CreditCard className="h-5 w-5 text-electric-500" />
          <h2 className="font-semibold text-white">Current Plan</h2>
        </div>
        <div className="flex items-center gap-3">
          <span className="px-3 py-1 bg-secondary rounded-lg text-sm font-medium text-white capitalize">
            {currentPlan}
          </span>
          {currentPlan !== 'free' && (
            <button
              onClick={() => setShowCancelModal(true)}
              className="text-xs text-destructive hover:text-destructive/80 transition-colors"
            >
              Cancel Subscription
            </button>
          )}
        </div>

        {currentPlan === 'free' && (
          <div className="mt-4 p-3 bg-electric-500/5 border border-electric-500/10 rounded-lg">
            <p className="text-sm text-muted-foreground">
              You&apos;re on the free tier. Upgrade to access assessments, document generation, and more.
            </p>
          </div>
        )}
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {(Object.entries(PLANS) as [PlanKey, typeof PLANS[PlanKey]][]).map(([key, plan]) => (
          <div
            key={key}
            className={`glass-card p-6 ${
              key === 'growth' ? 'border-electric-500/30 relative' : ''
            } ${currentPlan === key ? 'ring-1 ring-electric-500' : ''}`}
          >
            {key === 'growth' && (
              <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 px-3 py-0.5 bg-electric-500 text-white text-xs font-semibold rounded-full">
                Most Popular
              </div>
            )}
            <h3 className="font-semibold text-white">{plan.name}</h3>
            <div className="text-2xl font-bold text-white mt-1">
              ${plan.price}<span className="text-sm text-muted-foreground font-normal">/mo</span>
            </div>

            <ul className="mt-4 space-y-2">
              {plan.features.map(feature => (
                <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CheckCircle className="h-4 w-4 text-electric-500 flex-shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>

            <button
              onClick={() => handleUpgrade(key)}
              disabled={currentPlan === key || loading === key}
              className={`w-full mt-6 py-2 rounded-lg text-sm font-medium transition-colors ${
                currentPlan === key
                  ? 'bg-secondary text-muted-foreground cursor-not-allowed'
                  : key === 'growth'
                  ? 'btn-primary'
                  : 'btn-secondary'
              }`}
            >
              {loading === key ? (
                <Loader2 className="h-4 w-4 animate-spin mx-auto" />
              ) : currentPlan === key ? (
                'Current Plan'
              ) : (
                'Upgrade'
              )}
            </button>
          </div>
        ))}
      </div>

      <div className="glass-card p-6">
        <h2 className="font-semibold text-white mb-4">Invoice History</h2>
        <div className="text-center py-6">
          <p className="text-sm text-muted-foreground">No invoices yet</p>
        </div>
      </div>

      {showCancelModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="glass-card p-6 max-w-md w-full">
            <h3 className="text-lg font-semibold text-white mb-2">Cancel Subscription?</h3>
            <p className="text-sm text-muted-foreground mb-6">
              Your subscription will remain active until the end of the current billing period.
              You can resubscribe at any time.
            </p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setShowCancelModal(false)}
                className="btn-secondary text-sm"
              >
                Keep Plan
              </button>
              <button className="bg-destructive hover:bg-destructive/90 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                Confirm Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
