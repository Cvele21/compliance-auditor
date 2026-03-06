'use client'

import { Suspense, useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { useAuth } from '@/lib/supabase/auth-provider'
import { createClient } from '@/lib/supabase/client'
import Link from 'next/link'
import {
  CheckCircle,
  CreditCard,
  Loader2,
  AlertCircle,
  ArrowUpRight,
  Zap,
} from 'lucide-react'
import type { Subscription } from '@/lib/types'

const plans = [
  {
    id: 'starter',
    name: 'Starter',
    price: 199,
    features: ['1 active assessment', '1 SSP download/month', 'Compliance dashboard', 'Email support'],
  },
  {
    id: 'growth',
    name: 'Growth',
    price: 399,
    popular: true,
    features: ['Unlimited assessments', 'Unlimited SSP downloads', 'Gap tracker & remediation', 'POA&M generation', 'Priority support'],
  },
  {
    id: 'agency',
    name: 'Agency',
    price: 799,
    features: ['Up to 10 client orgs', 'White-label PDF exports', 'Unlimited everything', 'Priority support badge', 'Dedicated account manager'],
  },
]

export default function BillingPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-3xl px-4 py-8"><div className="h-96 rounded-lg border border-navy-border bg-card animate-pulse" /></div>}>
      <BillingContent />
    </Suspense>
  )
}

function BillingContent() {
  const { user } = useAuth()
  const searchParams = useSearchParams()
  const canceled = searchParams.get('canceled')

  const [subscription, setSubscription] = useState<Subscription | null>(null)
  const [loading, setLoading] = useState(true)
  const [upgrading, setUpgrading] = useState<string | null>(null)
  const [showCancelModal, setShowCancelModal] = useState(false)

  useEffect(() => {
    async function loadSubscription() {
      if (!user) return
      const supabase = createClient()
      const { data } = await supabase
        .from('subscriptions')
        .select('*')
        .eq('user_id', user.id)
        .single()

      if (data) setSubscription(data)
      setLoading(false)
    }
    loadSubscription()
  }, [user])

  const handleUpgrade = async (planId: string) => {
    setUpgrading(planId)
    try {
      const response = await fetch('/api/billing/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ planId }),
      })
      const { url } = await response.json()
      if (url) window.location.href = url
    } catch {
      setUpgrading(null)
    }
  }

  const handleCancel = async () => {
    try {
      await fetch('/api/billing/cancel', { method: 'POST' })
      setShowCancelModal(false)
      window.location.reload()
    } catch {}
  }

  const handleManageBilling = async () => {
    try {
      const response = await fetch('/api/billing/portal', { method: 'POST' })
      const { url } = await response.json()
      if (url) window.location.href = url
    } catch {}
  }

  const currentPlan = subscription?.plan || 'free'

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Settings</h1>
        <p className="text-sm text-muted-foreground mt-1">Manage your account and billing</p>
      </div>

      <div className="flex gap-1 border-b border-navy-border pb-0">
        <Link
          href="/settings"
          className="px-4 py-2.5 text-sm font-medium text-muted-foreground hover:text-white"
        >
          Account
        </Link>
        <Link
          href="/settings/billing"
          className="px-4 py-2.5 text-sm font-medium text-electric border-b-2 border-electric"
        >
          Billing
        </Link>
      </div>

      {canceled && (
        <div className="rounded-lg bg-score-yellow/10 border border-score-yellow/30 p-4 flex items-center gap-3">
          <AlertCircle className="h-5 w-5 text-score-yellow" />
          <p className="text-sm text-score-yellow">Checkout was canceled. No charges were made.</p>
        </div>
      )}

      {/* Current Plan */}
      <div className="rounded-lg border border-navy-border bg-card p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-semibold text-white">Current Plan</h2>
            <p className="text-sm text-muted-foreground">
              {currentPlan === 'free' ? 'Free tier — upgrade to unlock all features' : `${currentPlan.charAt(0).toUpperCase() + currentPlan.slice(1)} plan`}
            </p>
          </div>
          {subscription && subscription.plan !== 'free' && (
            <div className="flex gap-2">
              <button
                onClick={handleManageBilling}
                className="flex items-center gap-2 rounded-lg border border-navy-border px-3 py-2 text-sm text-muted-foreground hover:bg-navy-light hover:text-white transition-colors"
              >
                <CreditCard className="h-4 w-4" />
                Manage Billing
              </button>
              <button
                onClick={() => setShowCancelModal(true)}
                className="rounded-lg border border-destructive/30 px-3 py-2 text-sm text-destructive hover:bg-destructive/10 transition-colors"
              >
                Cancel Plan
              </button>
            </div>
          )}
        </div>

        {subscription && subscription.plan !== 'free' && (
          <div className="flex gap-6 text-sm text-muted-foreground">
            <span>Status: <span className="text-score-green font-medium">{subscription.status}</span></span>
            {subscription.current_period_end && (
              <span>Renews: {new Date(subscription.current_period_end).toLocaleDateString()}</span>
            )}
          </div>
        )}
      </div>

      {/* Plans */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-white">Available Plans</h2>
        <div className="grid gap-4">
          {plans.map((plan) => {
            const isCurrent = currentPlan === plan.id
            return (
              <div
                key={plan.id}
                className={`rounded-lg border p-6 ${
                  plan.popular ? 'border-electric/30 bg-electric/5' : 'border-navy-border bg-card'
                } ${isCurrent ? 'ring-1 ring-electric' : ''}`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-semibold text-white">{plan.name}</h3>
                      {plan.popular && (
                        <span className="rounded-full bg-electric/20 px-2 py-0.5 text-xs font-medium text-electric">Popular</span>
                      )}
                      {isCurrent && (
                        <span className="rounded-full bg-score-green/10 px-2 py-0.5 text-xs font-medium text-score-green">Current</span>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2">
                      {plan.features.map(f => (
                        <span key={f} className="flex items-center gap-1 text-xs text-muted-foreground">
                          <CheckCircle className="h-3 w-3 text-electric" />{f}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0 ml-4">
                    <p className="text-2xl font-bold text-white">${plan.price}<span className="text-sm text-muted-foreground font-normal">/mo</span></p>
                    {!isCurrent && (
                      <button
                        onClick={() => handleUpgrade(plan.id)}
                        disabled={upgrading === plan.id}
                        className="mt-2 flex items-center gap-1 rounded-lg bg-electric px-4 py-2 text-sm font-medium text-white hover:bg-electric-hover disabled:opacity-50 transition-colors"
                      >
                        {upgrading === plan.id ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <Zap className="h-3.5 w-3.5" />
                        )}
                        {currentPlan === 'free' ? 'Subscribe' : 'Switch'}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Cancel Modal */}
      {showCancelModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="rounded-lg border border-navy-border bg-card p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold text-white mb-2">Cancel Subscription?</h3>
            <p className="text-sm text-muted-foreground mb-6">
              You&apos;ll lose access to paid features at the end of your current billing period.
              Your data will be preserved.
            </p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setShowCancelModal(false)}
                className="rounded-lg border border-navy-border px-4 py-2 text-sm text-muted-foreground hover:bg-navy-light hover:text-white transition-colors"
              >
                Keep Plan
              </button>
              <button
                onClick={handleCancel}
                className="rounded-lg bg-destructive px-4 py-2 text-sm font-medium text-white hover:bg-destructive/80 transition-colors"
              >
                Cancel Subscription
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
