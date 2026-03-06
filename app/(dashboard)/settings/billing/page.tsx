'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { useToast } from '@/components/ui/use-toast'
import {
  CheckCircle2,
  Star,
  Loader2,
  ChevronRight,
  AlertCircle,
  CreditCard,
} from 'lucide-react'

const PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    price: 199,
    description: 'Perfect for single-organization compliance',
    features: [
      '1 active assessment',
      '1 SSP download per month',
      'Compliance score tracking',
      'Email support',
    ],
  },
  {
    id: 'growth',
    name: 'Growth',
    price: 399,
    description: 'Unlimited assessments and documents',
    features: [
      'Unlimited assessments',
      'Unlimited SSP & POA&M downloads',
      'Gap tracker dashboard',
      'Priority email support',
      'Assessment history',
    ],
    featured: true,
  },
  {
    id: 'agency',
    name: 'Agency',
    price: 799,
    description: 'For MSPs and compliance consultants',
    features: [
      'Up to 10 client organizations',
      'White-label PDFs',
      'All Growth features',
      'Priority support',
      'Dedicated onboarding',
    ],
  },
]

function BillingContent() {
  const searchParams = useSearchParams()
  const { toast } = useToast()

  const [subscription, setSubscription] = useState<{
    plan: string
    status: string
    current_period_end: string
  } | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [checkoutLoading, setCheckoutLoading] = useState<string | null>(null)

  useEffect(() => {
    const loadSubscription = async () => {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return

      const { data } = await supabase
        .from('subscriptions')
        .select('plan, status, current_period_end')
        .eq('user_id', user.id)
        .single()

      setSubscription(data)
      setIsLoading(false)
    }

    loadSubscription()
  }, [])

  useEffect(() => {
    if (searchParams.get('success') === 'true') {
      toast({
        title: 'Subscription activated!',
        description: 'Your plan is now active. Thank you for subscribing.',
      })
    }
    if (searchParams.get('canceled') === 'true') {
      toast({
        title: 'Checkout canceled',
        description: 'No changes were made to your subscription.',
        variant: 'destructive',
      })
    }
  }, [searchParams, toast])

  const handleCheckout = async (planId: string) => {
    setCheckoutLoading(planId)
    try {
      const res = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ planId }),
      })

      const { url, error } = await res.json()

      if (error) {
        toast({ title: 'Error', description: error, variant: 'destructive' })
        return
      }

      window.location.href = url
    } catch {
      toast({
        title: 'Error',
        description: 'Failed to start checkout. Please try again.',
        variant: 'destructive',
      })
    } finally {
      setCheckoutLoading(null)
    }
  }

  const currentPlan = subscription?.plan ?? 'free'
  const isActive = subscription?.status === 'active' || subscription?.status === 'trialing'

  return (
    <div className="max-w-5xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Billing & Subscription</h1>
        <p className="text-slate-400 mt-1">Manage your Veridat subscription</p>
      </div>

      {/* Current plan status */}
      {!isLoading && (
        <div className={`rounded-xl border p-5 flex items-center gap-4 ${
          isActive
            ? 'bg-blue-950/20 border-blue-900/50'
            : 'bg-[#0d1526] border-white/8'
        }`}>
          {isActive ? (
            <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0" />
          ) : (
            <AlertCircle className="h-5 w-5 text-slate-500 flex-shrink-0" />
          )}
          <div className="flex-1">
            <div className="text-white font-medium">
              {isActive
                ? `${PLANS.find(p => p.id === currentPlan)?.name ?? 'Active'} Plan`
                : 'No active subscription'}
            </div>
            {subscription?.current_period_end && isActive && (
              <div className="text-slate-400 text-sm">
                Renews {new Date(subscription.current_period_end).toLocaleDateString('en-US', {
                  month: 'long', day: 'numeric', year: 'numeric',
                })}
              </div>
            )}
            {!isActive && (
              <div className="text-slate-400 text-sm">Select a plan below to get started</div>
            )}
          </div>
          {isActive && (
            <div className="flex items-center gap-2 text-slate-400 text-sm">
              <CreditCard className="h-4 w-4" />
              <span>Manage billing</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </div>
          )}
        </div>
      )}

      {/* Plan cards */}
      <div className="grid md:grid-cols-3 gap-4">
        {PLANS.map((plan) => {
          const isCurrentPlan = currentPlan === plan.id && isActive
          return (
            <div
              key={plan.id}
              className={`rounded-xl border p-6 flex flex-col ${
                plan.featured
                  ? 'bg-blue-950/30 border-blue-700/50 ring-1 ring-blue-600/20'
                  : 'bg-[#0d1526] border-white/8'
              }`}
            >
              {plan.featured && (
                <div className="flex items-center gap-1 text-blue-400 text-xs font-semibold mb-3">
                  <Star className="h-3.5 w-3.5 fill-current" />
                  MOST POPULAR
                </div>
              )}
              <div className="mb-4">
                <h3 className="text-lg font-bold text-white mb-1">{plan.name}</h3>
                <p className="text-slate-400 text-sm">{plan.description}</p>
              </div>
              <div className="mb-5">
                <span className="text-3xl font-bold text-white">${plan.price}</span>
                <span className="text-slate-400">/month</span>
              </div>
              <ul className="space-y-2.5 mb-6 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-slate-300">
                    <CheckCircle2 className="h-3.5 w-3.5 text-green-500 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              {isCurrentPlan ? (
                <Button disabled className="w-full bg-green-900/30 text-green-400 border border-green-800">
                  <CheckCircle2 className="mr-2 h-4 w-4" />
                  Current Plan
                </Button>
              ) : (
                <Button
                  onClick={() => handleCheckout(plan.id)}
                  disabled={!!checkoutLoading}
                  className={`w-full ${
                    plan.featured
                      ? 'bg-blue-600 hover:bg-blue-500 text-white'
                      : 'bg-white/8 hover:bg-white/12 text-white border border-white/15'
                  }`}
                >
                  {checkoutLoading === plan.id ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <>
                      {isActive ? 'Switch to ' : 'Get '}{plan.name}
                      <ChevronRight className="ml-1 h-4 w-4" />
                    </>
                  )}
                </Button>
              )}
            </div>
          )
        })}
      </div>

      <p className="text-center text-xs text-slate-500">
        All plans include a 14-day free trial. Cancel anytime. Prices in USD.
      </p>
    </div>
  )
}

export default function BillingPage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
      </div>
    }>
      <BillingContent />
    </Suspense>
  )
}
