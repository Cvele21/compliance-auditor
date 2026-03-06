import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Shield, Users, DollarSign, FileText, ClipboardList, TrendingUp } from 'lucide-react'

export const dynamic = 'force-dynamic'

function MetricCard({ label, value, sub, icon: Icon, color }: {
  label: string
  value: string | number
  sub?: string
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>
  color: string
}) {
  return (
    <div
      className="rounded-xl border p-5"
      style={{ backgroundColor: '#0d1526', borderColor: 'rgba(255,255,255,0.08)' }}
    >
      <div className="flex items-center justify-between mb-3">
        <p className="text-xs font-medium uppercase tracking-wider" style={{ color: '#64748b' }}>{label}</p>
        <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${color}18` }}>
          <Icon className="h-4 w-4" style={{ color }} />
        </div>
      </div>
      <p className="text-3xl font-bold text-white">{value}</p>
      {sub && <p className="text-xs mt-1" style={{ color: '#64748b' }}>{sub}</p>}
    </div>
  )
}

export default async function AdminPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/auth/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('user_id', user.id)
    .single()

  if (profile?.role !== 'admin') redirect('/dashboard')

  const [
    { count: userCount },
    { count: assessmentCount },
    { count: docCount },
    { data: users },
    { data: subscriptions },
  ] = await Promise.all([
    supabase.from('profiles').select('*', { count: 'exact', head: true }),
    supabase.from('assessments').select('*', { count: 'exact', head: true }).eq('status', 'completed'),
    supabase.from('veridat_documents').select('*', { count: 'exact', head: true }),
    supabase
      .from('profiles')
      .select('user_id, full_name, company_name, role, created_at')
      .order('created_at', { ascending: false })
      .limit(20),
    supabase.from('subscriptions').select('plan, status').eq('status', 'active'),
  ])

  const planCounts = { starter: 0, growth: 0, agency: 0 }
  subscriptions?.forEach((s: { plan: keyof typeof planCounts; status: string }) => {
    if (s.plan in planCounts) planCounts[s.plan]++
  })

  const mrr = (planCounts.starter * 199) + (planCounts.growth * 399) + (planCounts.agency * 799)

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#0a0f1e' }}>
      <header
        className="sticky top-0 z-40 border-b px-6 py-4 flex items-center gap-3"
        style={{ backgroundColor: 'rgba(13,21,38,0.95)', borderColor: 'rgba(255,255,255,0.06)' }}
      >
        <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#0066ff' }}>
          <Shield className="h-4 w-4 text-white" />
        </div>
        <span className="font-bold text-white">Veridat Admin</span>
        <span
          className="ml-2 text-xs px-2 py-0.5 rounded-full border"
          style={{ backgroundColor: 'rgba(239,68,68,0.1)', color: '#ef4444', borderColor: 'rgba(239,68,68,0.2)' }}
        >
          Admin Only
        </span>
        <div className="ml-auto">
          <Link href="/dashboard" className="text-sm hover:underline" style={{ color: '#0066ff' }}>
            ← Back to App
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div>
          <h1 className="text-2xl font-bold text-white">Admin Dashboard</h1>
          <p className="text-sm mt-1" style={{ color: '#94a3b8' }}>Platform overview and user management</p>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          <MetricCard label="Total Users" value={userCount ?? 0} sub="Registered" icon={Users} color="#0066ff" />
          <MetricCard label="Active Subs" value={subscriptions?.length ?? 0} sub="Paid plans" icon={TrendingUp} color="#22c55e" />
          <MetricCard label="MRR" value={`$${mrr.toLocaleString()}`} sub="Monthly recurring" icon={DollarSign} color="#a855f7" />
          <MetricCard label="Assessments" value={assessmentCount ?? 0} sub="Completed" icon={ClipboardList} color="#eab308" />
          <MetricCard label="Documents" value={docCount ?? 0} sub="Generated" icon={FileText} color="#0066ff" />
        </div>

        {/* Plan Breakdown */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: 'Starter ($199)', count: planCounts.starter, color: '#94a3b8' },
            { label: 'Growth ($399)', count: planCounts.growth, color: '#0066ff' },
            { label: 'Agency ($799)', count: planCounts.agency, color: '#a855f7' },
          ].map(p => (
            <div
              key={p.label}
              className="rounded-xl border p-4"
              style={{ backgroundColor: '#0d1526', borderColor: 'rgba(255,255,255,0.08)' }}
            >
              <p className="text-xs font-medium" style={{ color: '#64748b' }}>{p.label}</p>
              <p className="text-2xl font-bold mt-1" style={{ color: p.color }}>{p.count}</p>
            </div>
          ))}
        </div>

        {/* Users Table */}
        <div
          className="rounded-xl border overflow-hidden"
          style={{ backgroundColor: '#0d1526', borderColor: 'rgba(255,255,255,0.08)' }}
        >
          <div className="px-6 py-4 border-b" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
            <h2 className="text-sm font-semibold text-white">Recent Users</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                  {['Name', 'Company', 'Role', 'Joined'].map(h => (
                    <th key={h} className="text-left px-6 py-3 text-xs font-medium uppercase tracking-wider" style={{ color: '#64748b' }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {users?.map((u: {
                  user_id: string
                  full_name: string | null
                  company_name: string | null
                  role: string | null
                  created_at: string
                }) => (
                  <tr
                    key={u.user_id}
                    className="hover:bg-white/[0.02] transition-colors"
                    style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}
                  >
                    <td className="px-6 py-3 text-white">{u.full_name || '—'}</td>
                    <td className="px-6 py-3" style={{ color: '#94a3b8' }}>{u.company_name || '—'}</td>
                    <td className="px-6 py-3">
                      <span
                        className="text-xs px-2 py-0.5 rounded-full border"
                        style={{
                          backgroundColor: u.role === 'admin' ? 'rgba(239,68,68,0.1)' : 'rgba(148,163,184,0.1)',
                          color: u.role === 'admin' ? '#ef4444' : '#94a3b8',
                          borderColor: u.role === 'admin' ? 'rgba(239,68,68,0.2)' : 'rgba(148,163,184,0.2)',
                        }}
                      >
                        {u.role || 'user'}
                      </span>
                    </td>
                    <td className="px-6 py-3 text-xs" style={{ color: '#64748b' }}>
                      {new Date(u.created_at).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
                {(!users || users.length === 0) && (
                  <tr>
                    <td colSpan={4} className="px-6 py-8 text-center text-sm" style={{ color: '#475569' }}>
                      No users found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  )
}
