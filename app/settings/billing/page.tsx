'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/components/providers/auth-provider'
import { createClient } from '@/lib/supabase/client'
import { PLANS } from '@/lib/stripe/config'
import { CreditCard, CheckCircle, ArrowLeft, Zap, Crown, Building2 } from 'lucide-react'
import { Spinner } from '@/components/ui/spinner'
import Link from 'next/link'

type PlanKey = 'starter' | 'growth' | 'agency'

const planIcons: Record<PlanKey, typeof Zap> = {
  starter: Zap,
  growth: Crown,
  agency: Building2,
}

interface SubscriptionData {
  plan: string
  status: string
  current_period_end: string
  stripe_subscription_id: string
}

export default function BillingPage() {
  const { user } = useAuth()
  const [subscription, setSubscription] = useState<SubscriptionData | null>(null)
  const [loading, setLoading] = useState(true)
  const [checkoutLoading, setCheckoutLoading] = useState<string | null>(null)
  const [cancelLoading, setCancelLoading] = useState(false)
  const [showCancelModal, setShowCancelModal] = useState(false)

  useEffect(() => {
    const fetchSubscription = async () => {
      if (!user) return
      const supabase = createClient()
      const { data } = await supabase
        .from('subscriptions')
        .select('*')
        .eq('user_id', user.id)
        .single()
      if (data) setSubscription(data as SubscriptionData)
      setLoading(false)
    }
    fetchSubscription()
  }, [user])

  const handleCheckout = async (plan: PlanKey) => {
    setCheckoutLoading(plan)
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plan }),
      })
      const { url } = await res.json()
      if (url) window.location.href = url
    } catch (error) {
      console.error('Checkout error:', error)
    }
    setCheckoutLoading(null)
  }

  const handleCancel = async () => {
    setCancelLoading(true)
    try {
      await fetch('/api/checkout/cancel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subscriptionId: subscription?.stripe_subscription_id }),
      })
      setShowCancelModal(false)
      window.location.reload()
    } catch (error) {
      console.error('Cancel error:', error)
    }
    setCancelLoading(false)
  }

  if (loading) return <div className="py-20"><Spinner className="mx-auto" /></div>

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/settings" className="text-muted-foreground hover:text-white transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-white">Billing & Subscription</h1>
          <p className="text-muted-foreground text-sm">Manage your plan and payment details</p>
        </div>
      </div>

      {/* Current Plan */}
      {subscription && (
        <div className="glass-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Current Plan</p>
              <p className="text-xl font-bold text-white capitalize mt-1">{subscription.plan}</p>
              <p className="text-xs text-muted-foreground mt-1">
                {subscription.status === 'active' ? 'Active' : subscription.status} •
                Renews {new Date(subscription.current_period_end).toLocaleDateString()}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="compliance-badge compliance-badge-pass capitalize">{subscription.status}</span>
              <button
                onClick={() => setShowCancelModal(true)}
                className="text-xs text-red-400 hover:text-red-300 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Plans */}
      <div className="grid md:grid-cols-3 gap-4">
        {(Object.entries(PLANS) as [PlanKey, typeof PLANS[PlanKey]][]).map(([key, plan]) => {
          const Icon = planIcons[key]
          const isCurrent = subscription?.plan === key
          return (
            <div
              key={key}
              className={`glass-card p-5 ${key === 'growth' ? 'border-electric-500 ring-1 ring-electric-500' : ''} ${isCurrent ? 'ring-1 ring-green-500 border-green-500' : ''}`}
            >
              <div className="flex items-center gap-2 mb-3">
                <Icon className="w-5 h-5 text-electric-500" />
                <h3 className="text-lg font-bold text-white">{plan.name}</h3>
                {key === 'growth' && !isCurrent && (
                  <span className="text-[10px] font-semibold bg-electric-500/20 text-electric-500 px-1.5 py-0.5 rounded">POPULAR</span>
                )}
                {isCurrent && (
                  <span className="text-[10px] font-semibold bg-green-500/20 text-green-400 px-1.5 py-0.5 rounded">CURRENT</span>
                )}
              </div>
              <div className="flex items-baseline gap-1 mb-4">
                <span className="text-3xl font-bold text-white">${plan.price}</span>
                <span className="text-muted-foreground text-sm">/mo</span>
              </div>
              <ul className="space-y-2 mb-5">
                {plan.features.map(f => (
                  <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle className="w-3.5 h-3.5 text-electric-500 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              {isCurrent ? (
                <div className="text-center py-2 text-sm text-green-400 font-medium">Current Plan</div>
              ) : (
                <button
                  onClick={() => handleCheckout(key)}
                  disabled={!!checkoutLoading}
                  className={`w-full py-2.5 rounded-lg font-medium text-sm transition-colors flex items-center justify-center gap-2 ${
                    key === 'growth'
                      ? 'bg-electric-500 hover:bg-electric-600 text-white'
                      : 'border border-border hover:border-white/20 text-white hover:bg-white/5'
                  } disabled:opacity-50`}
                >
                  {checkoutLoading === key ? <Spinner className="w-4 h-4" /> : null}
                  {subscription ? 'Switch Plan' : 'Get Started'}
                </button>
              )}
            </div>
          )
        })}
      </div>

      {/* Cancel Modal */}
      {showCancelModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="glass-card p-6 max-w-sm w-full mx-4">
            <h2 className="text-lg font-bold text-white mb-2">Cancel Subscription?</h2>
            <p className="text-sm text-muted-foreground mb-6">
              You&apos;ll lose access to paid features at the end of your current billing period.
              You can resubscribe at any time.
            </p>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowCancelModal(false)}
                className="flex-1 py-2.5 rounded-lg border border-border text-white hover:bg-white/5 text-sm font-medium transition-colors"
              >
                Keep Plan
              </button>
              <button
                onClick={handleCancel}
                disabled={cancelLoading}
                className="flex-1 py-2.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-medium transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {cancelLoading ? <Spinner className="w-4 h-4" /> : null}
                Cancel Plan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
