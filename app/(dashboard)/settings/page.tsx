'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import {
  CreditCard,
  User,
  Building2,
  Mail,
  CheckCircle,
  ArrowRight,
  Loader2,
  AlertTriangle,
  Crown,
  Zap,
  Users,
  Shield,
} from 'lucide-react'

const PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    price: '$199',
    period: '/month',
    description: 'Single contractor, getting started with CMMC',
    icon: <Shield className="h-5 w-5" style={{ color: '#0066ff' }} />,
    features: [
      '1 active assessment',
      '1 SSP download per month',
      'CMMC Level 2 coverage',
      'Score dashboard',
      'Email support',
    ],
    color: '#0066ff',
    bg: 'rgba(0,102,255,0.1)',
    stripePriceId: process.env.NEXT_PUBLIC_STRIPE_STARTER_PRICE_ID || '',
  },
  {
    id: 'growth',
    name: 'Growth',
    price: '$399',
    period: '/month',
    description: 'Actively pursuing CMMC certification',
    icon: <Zap className="h-5 w-5" style={{ color: '#fbbf24' }} />,
    features: [
      'Unlimited assessments',
      'Unlimited SSP downloads',
      'POA&M gap tracker',
      'Monthly compliance reminders',
      'Priority email support',
    ],
    color: '#fbbf24',
    bg: 'rgba(251,191,36,0.1)',
    highlighted: true,
    stripePriceId: process.env.NEXT_PUBLIC_STRIPE_GROWTH_PRICE_ID || '',
  },
  {
    id: 'agency',
    name: 'Agency',
    price: '$799',
    period: '/month',
    description: 'Managing multiple defense contractor clients',
    icon: <Users className="h-5 w-5" style={{ color: '#c084fc' }} />,
    features: [
      'Up to 10 client organizations',
      'White-label PDF documents',
      'Bulk assessment management',
      'Client reporting dashboard',
      'Priority phone support',
    ],
    color: '#c084fc',
    bg: 'rgba(192,132,252,0.1)',
    stripePriceId: process.env.NEXT_PUBLIC_STRIPE_AGENCY_PRICE_ID || '',
  },
]

export default function SettingsPage() {
  const router = useRouter()
  const supabase = createClient()

  const [activeTab, setActiveTab] = useState<'account' | 'billing'>('account')
  const [user, setUser] = useState<{ email?: string; user_metadata?: Record<string, string> } | null>(null)
  const [subscription, setSubscription] = useState<{ plan: string; status: string; current_period_end: string | null } | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [saveSuccess, setSaveSuccess] = useState(false)

  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    email: '',
  })

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) { router.push('/login'); return }

    setUser(user)
    setFormData({
      fullName: user.user_metadata?.full_name || '',
      companyName: user.user_metadata?.company_name || '',
      email: user.email || '',
    })

    const { data: sub } = await supabase
      .from('subscriptions')
      .select('plan, status, current_period_end')
      .eq('user_id', user.id)
      .maybeSingle()

    setSubscription(sub)
    setIsLoading(false)
  }

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSaving(true)

    const { error } = await supabase.auth.updateUser({
      data: {
        full_name: formData.fullName,
        company_name: formData.companyName,
      },
    })

    if (!error) {
      setSaveSuccess(true)
      setTimeout(() => setSaveSuccess(false), 3000)
    }

    setIsSaving(false)
  }

  const handleSubscribe = async (planId: string) => {
    const response = await fetch('/api/billing/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ planId }),
    })
    const { url } = await response.json()
    if (url) window.location.href = url
  }

  const handleCancelSubscription = async () => {
    if (!confirm('Are you sure you want to cancel your subscription? You will lose access at the end of your billing period.')) return

    const response = await fetch('/api/billing/cancel', { method: 'POST' })
    if (response.ok) {
      await loadData()
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 animate-spin" style={{ color: '#0066ff' }} />
      </div>
    )
  }

  const currentPlan = subscription?.plan || 'free'

  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold text-white mb-1">Settings</h1>
        <p className="text-slate-400 text-sm">Manage your account and subscription</p>
      </div>

      {/* Tab navigation */}
      <div className="flex gap-1 p-1 rounded-xl" style={{ backgroundColor: '#0d1526', width: 'fit-content' }}>
        {[
          { id: 'account', label: 'Account', icon: <User className="h-4 w-4" /> },
          { id: 'billing', label: 'Billing', icon: <CreditCard className="h-4 w-4" /> },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as 'account' | 'billing')}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all"
            style={{
              backgroundColor: activeTab === tab.id ? 'rgba(0,102,255,0.2)' : 'transparent',
              color: activeTab === tab.id ? '#60a5fa' : '#64748b',
            }}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'account' && (
        <div className="rounded-xl border" style={{ backgroundColor: '#0d1526', borderColor: 'rgba(255,255,255,0.08)' }}>
          <div className="p-6 border-b" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
            <h3 className="text-white font-semibold">Profile Information</h3>
            <p className="text-slate-400 text-sm mt-0.5">Update your name and company details</p>
          </div>
          <form onSubmit={handleSaveProfile} className="p-6 space-y-5">
            {saveSuccess && (
              <div className="p-3 rounded-lg flex items-center gap-2 text-sm" style={{ backgroundColor: 'rgba(74,222,128,0.1)', color: '#4ade80', border: '1px solid rgba(74,222,128,0.2)' }}>
                <CheckCircle className="h-4 w-4" />
                Profile updated successfully
              </div>
            )}

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">
                  <User className="inline h-4 w-4 mr-1.5 opacity-50" />
                  Full Name
                </label>
                <input
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => setFormData((p) => ({ ...p, fullName: e.target.value }))}
                  className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none transition-all"
                  style={{ backgroundColor: '#131e33', border: '1px solid rgba(255,255,255,0.1)' }}
                  onFocus={(e) => (e.target.style.borderColor = '#0066ff')}
                  onBlur={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">
                  <Building2 className="inline h-4 w-4 mr-1.5 opacity-50" />
                  Company Name
                </label>
                <input
                  type="text"
                  value={formData.companyName}
                  onChange={(e) => setFormData((p) => ({ ...p, companyName: e.target.value }))}
                  className="w-full px-3 py-2.5 rounded-lg text-sm text-white outline-none transition-all"
                  style={{ backgroundColor: '#131e33', border: '1px solid rgba(255,255,255,0.1)' }}
                  onFocus={(e) => (e.target.style.borderColor = '#0066ff')}
                  onBlur={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">
                <Mail className="inline h-4 w-4 mr-1.5 opacity-50" />
                Email Address
              </label>
              <input
                type="email"
                value={formData.email}
                disabled
                className="w-full px-3 py-2.5 rounded-lg text-sm text-slate-500 cursor-not-allowed"
                style={{ backgroundColor: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}
              />
              <p className="text-slate-600 text-xs mt-1">Contact support to change your email address</p>
            </div>

            <button
              type="submit"
              disabled={isSaving}
              className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-white font-semibold text-sm transition-all hover:opacity-90 disabled:opacity-50"
              style={{ backgroundColor: '#0066ff' }}
            >
              {isSaving ? <><Loader2 className="h-4 w-4 animate-spin" /> Saving...</> : 'Save Changes'}
            </button>
          </form>
        </div>
      )}

      {activeTab === 'billing' && (
        <div className="space-y-6">
          {/* Current plan */}
          <div className="rounded-xl border p-6" style={{ backgroundColor: '#0d1526', borderColor: 'rgba(255,255,255,0.08)' }}>
            <h3 className="text-white font-semibold mb-4">Current Plan</h3>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'rgba(0,102,255,0.15)' }}>
                  <Crown className="h-5 w-5" style={{ color: '#0066ff' }} />
                </div>
                <div>
                  <p className="text-white font-semibold capitalize">{currentPlan === 'free' ? 'Free Plan' : `${currentPlan} Plan`}</p>
                  <p className="text-slate-400 text-xs">
                    {subscription?.status === 'active' && subscription.current_period_end
                      ? `Renews ${new Date(subscription.current_period_end).toLocaleDateString()}`
                      : currentPlan === 'free' ? 'Upgrade to unlock all features' : subscription?.status}
                  </p>
                </div>
              </div>
              {subscription?.status === 'active' && (
                <button
                  onClick={handleCancelSubscription}
                  className="text-xs px-3 py-1.5 rounded-lg transition-colors"
                  style={{ color: '#f87171', backgroundColor: 'rgba(239,68,68,0.1)' }}
                >
                  Cancel Plan
                </button>
              )}
            </div>
          </div>

          {/* Plan cards */}
          <div className="grid md:grid-cols-3 gap-4">
            {PLANS.map((plan) => {
              const isCurrentPlan = currentPlan === plan.id
              return (
                <div
                  key={plan.id}
                  className="rounded-xl border p-5 transition-all"
                  style={{
                    backgroundColor: plan.highlighted ? `${plan.bg}` : '#0d1526',
                    borderColor: isCurrentPlan ? plan.color : plan.highlighted ? `${plan.color}40` : 'rgba(255,255,255,0.08)',
                  }}
                >
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: plan.bg }}>
                      {plan.icon}
                    </div>
                    <div>
                      <p className="text-white font-semibold text-sm">{plan.name}</p>
                    </div>
                    {isCurrentPlan && (
                      <span className="ml-auto text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: `${plan.color}20`, color: plan.color }}>
                        Current
                      </span>
                    )}
                  </div>

                  <div className="flex items-baseline gap-1 mb-3">
                    <span className="text-2xl font-bold text-white">{plan.price}</span>
                    <span className="text-slate-400 text-xs">{plan.period}</span>
                  </div>

                  <ul className="space-y-1.5 mb-4">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-1.5 text-xs text-slate-400">
                        <CheckCircle className="h-3 w-3 flex-shrink-0" style={{ color: plan.color }} />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {isCurrentPlan ? (
                    <button
                      disabled
                      className="w-full py-2 rounded-lg text-xs font-medium text-slate-500 cursor-not-allowed"
                      style={{ backgroundColor: 'rgba(255,255,255,0.04)' }}
                    >
                      Current Plan
                    </button>
                  ) : (
                    <button
                      onClick={() => handleSubscribe(plan.id)}
                      className="w-full flex items-center justify-center gap-1.5 py-2 rounded-lg text-sm font-medium transition-all hover:opacity-90"
                      style={{ backgroundColor: plan.color, color: plan.id === 'growth' ? '#000' : '#fff' }}
                    >
                      {currentPlan === 'free' ? 'Start Plan' : 'Switch Plan'}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              )
            })}
          </div>

          {/* Usage */}
          {currentPlan !== 'free' && (
            <div className="rounded-xl border p-6" style={{ backgroundColor: '#0d1526', borderColor: 'rgba(255,255,255,0.08)' }}>
              <h3 className="text-white font-semibold mb-4">Usage This Month</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { label: 'Assessments', used: 1, limit: currentPlan === 'starter' ? 1 : 'Unlimited' },
                  { label: 'Documents Downloaded', used: 0, limit: currentPlan === 'starter' ? 1 : 'Unlimited' },
                ].map((item, i) => (
                  <div key={i} className="p-3 rounded-lg" style={{ backgroundColor: 'rgba(255,255,255,0.04)' }}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-slate-400 text-xs">{item.label}</span>
                      <span className="text-white text-xs font-medium">{item.used} / {item.limit}</span>
                    </div>
                    {typeof item.limit === 'number' && (
                      <div className="h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: 'rgba(255,255,255,0.06)' }}>
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${Math.min(100, (item.used / item.limit) * 100)}%`, backgroundColor: '#0066ff' }}
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
