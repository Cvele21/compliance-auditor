import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { Shield, Users, ClipboardList, FileText, DollarSign, Activity, TrendingUp } from 'lucide-react'

export const dynamic = 'force-dynamic'

export default async function AdminPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('user_id', user.id)
    .single()

  if (!profile || profile.role !== 'admin') {
    redirect('/dashboard')
  }

  const [
    { count: totalUsers },
    { count: totalAssessments },
    { count: totalDocuments },
    { data: subscriptions },
    { data: recentUsers },
    { data: recentAssessments },
  ] = await Promise.all([
    supabase.from('profiles').select('*', { count: 'exact', head: true }),
    supabase.from('assessments').select('*', { count: 'exact', head: true }),
    supabase.from('ssp_documents').select('*', { count: 'exact', head: true }),
    supabase.from('subscriptions').select('plan, status'),
    supabase
      .from('profiles')
      .select('user_id, full_name, company_name, created_at, role')
      .order('created_at', { ascending: false })
      .limit(10),
    supabase
      .from('assessments')
      .select('id, user_id, status, score, created_at')
      .order('created_at', { ascending: false })
      .limit(10),
  ])

  const activeSubscriptions = subscriptions?.filter(s => s.status === 'active') ?? []
  const planBreakdown = {
    starter: activeSubscriptions.filter(s => s.plan === 'starter').length,
    growth: activeSubscriptions.filter(s => s.plan === 'growth').length,
    agency: activeSubscriptions.filter(s => s.plan === 'agency').length,
  }
  const mrr = planBreakdown.starter * 199 + planBreakdown.growth * 399 + planBreakdown.agency * 799

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Admin Dashboard</h1>
          <p className="text-slate-400 mt-1">Platform-wide metrics and management</p>
        </div>
        <div className="flex items-center gap-2 bg-purple-900/30 border border-purple-800 rounded-full px-3 py-1">
          <Shield className="h-3.5 w-3.5 text-purple-400" />
          <span className="text-xs text-purple-400 font-medium">Admin Access</span>
        </div>
      </div>

      {/* Key metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <MetricCard label="Total Users" value={String(totalUsers ?? 0)} icon={<Users className="h-4 w-4 text-blue-400" />} />
        <MetricCard label="Active Subscriptions" value={String(activeSubscriptions.length)} icon={<Activity className="h-4 w-4 text-green-400" />} valueClass="text-green-400" />
        <MetricCard label="Monthly Revenue" value={`$${mrr.toLocaleString()}`} icon={<DollarSign className="h-4 w-4 text-blue-400" />} />
        <MetricCard label="Assessments Run" value={String(totalAssessments ?? 0)} icon={<ClipboardList className="h-4 w-4 text-blue-400" />} />
      </div>

      {/* Plan breakdown + doc stats */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-[#0d1526] border border-white/8 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="h-4 w-4 text-blue-400" />
            <h2 className="font-semibold text-white">Subscriptions by Plan</h2>
          </div>
          <div className="space-y-3">
            {[
              { name: 'Starter', count: planBreakdown.starter, price: 199, color: 'bg-slate-600' },
              { name: 'Growth', count: planBreakdown.growth, price: 399, color: 'bg-blue-600' },
              { name: 'Agency', count: planBreakdown.agency, price: 799, color: 'bg-purple-600' },
            ].map((plan) => (
              <div key={plan.name} className="flex items-center gap-3">
                <div className={`w-2 h-2 rounded-full ${plan.color}`} />
                <span className="text-slate-300 text-sm flex-1">{plan.name}</span>
                <span className="text-white font-semibold text-sm">{plan.count}</span>
                <span className="text-slate-500 text-xs">${(plan.count * plan.price).toLocaleString()}/mo</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#0d1526] border border-white/8 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <FileText className="h-4 w-4 text-blue-400" />
            <h2 className="font-semibold text-white">Documents Generated</h2>
          </div>
          <div className="text-4xl font-bold text-white mb-1">{totalDocuments ?? 0}</div>
          <p className="text-slate-400 text-sm">Total SSPs and POA&Ms generated</p>
        </div>
      </div>

      {/* Recent users */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-4">Recent Users</h2>
        <div className="bg-[#0d1526] border border-white/8 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/8">
                  <th className="text-left px-4 py-3 text-slate-400 font-medium">Name</th>
                  <th className="text-left px-4 py-3 text-slate-400 font-medium">Company</th>
                  <th className="text-left px-4 py-3 text-slate-400 font-medium">Signed Up</th>
                  <th className="text-left px-4 py-3 text-slate-400 font-medium">Role</th>
                </tr>
              </thead>
              <tbody>
                {recentUsers && recentUsers.length > 0 ? (
                  recentUsers.map((u) => (
                    <tr key={u.user_id} className="border-b border-white/5 hover:bg-white/2">
                      <td className="px-4 py-3 text-white">{u.full_name || '—'}</td>
                      <td className="px-4 py-3 text-slate-400">{u.company_name || '—'}</td>
                      <td className="px-4 py-3 text-slate-400">{new Date(u.created_at).toLocaleDateString()}</td>
                      <td className="px-4 py-3">
                        <span className={`text-xs px-2 py-0.5 rounded-full border ${
                          u.role === 'admin'
                            ? 'bg-purple-900/40 text-purple-400 border-purple-800'
                            : 'bg-slate-800 text-slate-400 border-slate-700'
                        }`}>
                          {u.role ?? 'user'}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="px-4 py-8 text-center text-slate-500">No users yet</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Recent assessments */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-4">Recent Assessments</h2>
        <div className="bg-[#0d1526] border border-white/8 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/8">
                  <th className="text-left px-4 py-3 text-slate-400 font-medium">ID</th>
                  <th className="text-left px-4 py-3 text-slate-400 font-medium">Status</th>
                  <th className="text-left px-4 py-3 text-slate-400 font-medium">Score</th>
                  <th className="text-left px-4 py-3 text-slate-400 font-medium">Date</th>
                </tr>
              </thead>
              <tbody>
                {recentAssessments && recentAssessments.length > 0 ? (
                  recentAssessments.map((a) => (
                    <tr key={a.id} className="border-b border-white/5 hover:bg-white/2">
                      <td className="px-4 py-3 text-slate-400 font-mono text-xs">{a.id.slice(0, 8)}...</td>
                      <td className="px-4 py-3">
                        <span className={`text-xs px-2 py-0.5 rounded-full border ${
                          a.status === 'completed'
                            ? 'bg-green-900/40 text-green-400 border-green-800'
                            : 'bg-yellow-900/40 text-yellow-400 border-yellow-800'
                        }`}>{a.status}</span>
                      </td>
                      <td className="px-4 py-3">
                        {a.score !== null ? (
                          <span className={a.score >= 80 ? 'text-green-400' : a.score >= 50 ? 'text-yellow-400' : 'text-red-400'}>
                            {a.score}%
                          </span>
                        ) : <span className="text-slate-500">—</span>}
                      </td>
                      <td className="px-4 py-3 text-slate-400">{new Date(a.created_at).toLocaleDateString()}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="px-4 py-8 text-center text-slate-500">No assessments yet</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Admin SQL hint */}
      <div className="bg-slate-900/50 border border-white/8 rounded-xl p-4">
        <p className="text-slate-400 text-xs font-mono">
          {`-- To grant admin access, run in Supabase SQL Editor:`}<br />
          {`UPDATE profiles SET role = 'admin' WHERE user_id = 'YOUR_USER_UUID';`}
        </p>
      </div>
    </div>
  )
}

function MetricCard({
  label,
  value,
  icon,
  valueClass = 'text-white',
}: {
  label: string
  value: string
  icon: React.ReactNode
  valueClass?: string
}) {
  return (
    <div className="bg-[#0d1526] border border-white/8 rounded-xl p-4">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs text-slate-500 font-medium">{label}</span>
        {icon}
      </div>
      <div className={`text-2xl font-bold ${valueClass}`}>{value}</div>
    </div>
  )
}
