import { createClient } from '@/lib/supabase/server'
import { Button } from '@/components/ui/button'
import { CheckCircle2, CreditCard, Zap, Building2, Shield } from 'lucide-react'
import { BillingActions } from './billing-actions'

export const dynamic = 'force-dynamic'

const PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    price: 199,
    description: 'Perfect for single organizations starting their CMMC journey.',
    features: [
      '1 active assessment',
      '1 SSP download per month',
      'Email support',
      'CMMC Level 2 coverage',
    ],
    icon: Shield,
    color: '#94a3b8',
  },
  {
    id: 'growth',
    name: 'Growth',
    price: 399,
    description: 'For organizations actively managing compliance.',
    features: [
      'Unlimited assessments',
      'Unlimited downloads',
      'Gap tracker access',
      'Priority email support',
      'POA&M generation',
    ],
    icon: Zap,
    color: '#0066ff',
    popular: true,
  },
  {
    id: 'agency',
    name: 'Agency',
    price: 799,
    description: 'Manage compliance for multiple clients.',
    features: [
      'Up to 10 client organizations',
      'White-label PDFs',
      'Priority support',
      'All Growth features',
      'Client dashboard',
    ],
    icon: Building2,
    color: '#a855f7',
  },
]

export default async function BillingPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: subscription } = await supabase
    .from('subscriptions')
    .select('*')
    .eq('user_id', user?.id)
    .single()

  const currentPlan = subscription?.plan || 'free'
  const subscriptionStatus = subscription?.status || 'inactive'

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <CreditCard className="h-6 w-6" style={{ color: '#0066ff' }} />
          Subscription & Billing
        </h1>
        <p className="text-sm mt-1" style={{ color: '#94a3b8' }}>
          Manage your Veridat plan
        </p>
      </div>

      {/* Current Plan */}
      {subscription && (
        <div
          className="rounded-xl border p-5 flex items-center gap-4"
          style={{ backgroundColor: '#0d1526', borderColor: 'rgba(0,102,255,0.2)' }}
        >
          <div
            className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
            style={{ backgroundColor: 'rgba(0,102,255,0.15)' }}
          >
            <CheckCircle2 className="h-5 w-5" style={{ color: '#0066ff' }} />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-white capitalize">
              {currentPlan} Plan
              <span
                className="ml-2 text-xs px-2 py-0.5 rounded-full border"
                style={{
                  backgroundColor: subscriptionStatus === 'active' ? 'rgba(34,197,94,0.1)' : 'rgba(239,68,68,0.1)',
                  color: subscriptionStatus === 'active' ? '#22c55e' : '#ef4444',
                  borderColor: subscriptionStatus === 'active' ? 'rgba(34,197,94,0.2)' : 'rgba(239,68,68,0.2)',
                }}
              >
                {subscriptionStatus}
              </span>
            </p>
            {subscription.current_period_end && (
              <p className="text-xs mt-0.5" style={{ color: '#64748b' }}>
                Renews {new Date(subscription.current_period_end).toLocaleDateString()}
              </p>
            )}
          </div>
          <BillingActions userId={user?.id ?? ''} subscription={subscription} />
        </div>
      )}

      {/* Plans */}
      <div>
        <h2 className="text-sm font-semibold uppercase tracking-wider mb-4" style={{ color: '#64748b' }}>
          {subscription ? 'Change Plan' : 'Choose a Plan'}
        </h2>
        <div className="grid md:grid-cols-3 gap-4">
          {PLANS.map((plan) => {
            const Icon = plan.icon
            const isCurrent = currentPlan === plan.id
            return (
              <div
                key={plan.id}
                className="rounded-xl border p-5 flex flex-col relative"
                style={{
                  backgroundColor: '#0d1526',
                  borderColor: plan.popular ? 'rgba(0,102,255,0.3)' : 'rgba(255,255,255,0.08)',
                }}
              >
                {plan.popular && (
                  <div
                    className="absolute -top-3 left-1/2 -translate-x-1/2 text-xs font-bold px-3 py-1 rounded-full"
                    style={{ backgroundColor: '#0066ff', color: '#fff' }}
                  >
                    Most Popular
                  </div>
                )}
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center mb-4"
                  style={{ backgroundColor: `${plan.color}18` }}
                >
                  <Icon className="h-5 w-5" style={{ color: plan.color }} />
                </div>
                <p className="font-bold text-white text-lg">{plan.name}</p>
                <div className="flex items-baseline gap-1 mt-1 mb-3">
                  <span className="text-3xl font-bold text-white">${plan.price}</span>
                  <span className="text-sm" style={{ color: '#64748b' }}>/mo</span>
                </div>
                <p className="text-xs mb-4" style={{ color: '#94a3b8' }}>{plan.description}</p>
                <ul className="space-y-2 mb-6 flex-1">
                  {plan.features.map(f => (
                    <li key={f} className="flex items-center gap-2 text-xs" style={{ color: '#94a3b8' }}>
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" style={{ color: plan.color }} />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button
                  className="w-full font-semibold"
                  disabled={isCurrent}
                  style={{ backgroundColor: isCurrent ? 'rgba(255,255,255,0.06)' : plan.color, color: isCurrent ? '#64748b' : '#fff' }}
                >
                  {isCurrent ? 'Current Plan' : `Upgrade to ${plan.name}`}
                </Button>
              </div>
            )
          })}
        </div>
      </div>

      {/* Invoice History placeholder */}
      <div
        className="rounded-xl border p-6"
        style={{ backgroundColor: '#0d1526', borderColor: 'rgba(255,255,255,0.08)' }}
      >
        <h2 className="text-sm font-semibold uppercase tracking-wider mb-4" style={{ color: '#64748b' }}>
          Invoice History
        </h2>
        <p className="text-sm" style={{ color: '#475569' }}>
          No invoices yet. Your billing history will appear here after your first payment.
        </p>
      </div>
    </div>
  )
}
