import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { Users, BarChart3, FileText, DollarSign, TrendingUp, Activity } from 'lucide-react'

export default async function AdminPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('user_id', user.id)
    .single()

  if (profile?.role !== 'admin') redirect('/dashboard')

  const [
    { count: totalUsers },
    { count: totalAssessments },
    { count: totalDocs },
    { data: subscriptions },
    { data: recentUsers },
    { data: recentAssessments },
  ] = await Promise.all([
    supabase.from('profiles').select('*', { count: 'exact', head: true }),
    supabase.from('assessments').select('*', { count: 'exact', head: true }),
    supabase.from('documents_generated').select('*', { count: 'exact', head: true }),
    supabase.from('subscriptions').select('plan, status'),
    supabase.from('profiles').select('full_name, company_name, created_at').order('created_at', { ascending: false }).limit(10),
    supabase.from('assessments').select('user_id, status, score, created_at').order('created_at', { ascending: false }).limit(10),
  ])

  const activeSubs = subscriptions?.filter((s) => s.status === 'active') || []
  const starterCount = activeSubs.filter((s) => s.plan === 'starter').length
  const growthCount = activeSubs.filter((s) => s.plan === 'growth').length
  const agencyCount = activeSubs.filter((s) => s.plan === 'agency').length
  const mrr = starterCount * 199 + growthCount * 399 + agencyCount * 799

  const avgScore = recentAssessments
    ? Math.round(recentAssessments.filter((a) => a.score).reduce((sum, a) => sum + (a.score || 0), 0) / Math.max(recentAssessments.filter((a) => a.score).length, 1))
    : 0

  const stats = [
    { label: 'Total Users', value: String(totalUsers || 0), icon: <Users className="h-5 w-5 text-primary" />, color: 'text-primary' },
    { label: 'Active Subscriptions', value: String(activeSubs.length), icon: <TrendingUp className="h-5 w-5 text-green-400" />, color: 'text-green-400' },
    { label: 'MRR', value: `$${mrr.toLocaleString()}`, icon: <DollarSign className="h-5 w-5 text-yellow-400" />, color: 'text-yellow-400' },
    { label: 'Assessments', value: String(totalAssessments || 0), icon: <BarChart3 className="h-5 w-5 text-primary" />, color: 'text-primary' },
    { label: 'Documents', value: String(totalDocs || 0), icon: <FileText className="h-5 w-5 text-primary" />, color: 'text-primary' },
    { label: 'Avg. Score', value: `${avgScore}%`, icon: <Activity className="h-5 w-5 text-green-400" />, color: 'text-green-400' },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Admin Panel</h1>
          <p className="text-muted-foreground mt-1">Internal dashboard — owner access only.</p>
        </div>
        <span className="bg-red-500/10 text-red-400 border border-red-500/20 text-xs font-medium px-3 py-1 rounded-full">Admin</span>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-card border border-border rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-muted-foreground">{stat.label}</span>
              {stat.icon}
            </div>
            <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Subscription Breakdown */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h2 className="font-semibold text-white mb-4">Subscription Breakdown</h2>
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { plan: 'Starter', count: starterCount, price: 199, color: 'text-blue-400' },
            { plan: 'Growth', count: growthCount, price: 399, color: 'text-purple-400' },
            { plan: 'Agency', count: agencyCount, price: 799, color: 'text-yellow-400' },
          ].map((tier) => (
            <div key={tier.plan} className="bg-background border border-border rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-white">{tier.plan}</span>
                <span className={`text-sm font-bold ${tier.color}`}>{tier.count} users</span>
              </div>
              <div className="text-xs text-muted-foreground">
                ${(tier.count * tier.price).toLocaleString()}/mo revenue
              </div>
              <div className="mt-2 h-1.5 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full"
                  style={{ width: `${Math.max((tier.count / Math.max(activeSubs.length, 1)) * 100, 0)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Users */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h2 className="font-semibold text-white mb-4">Recent Users</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 px-3 text-xs text-muted-foreground font-medium">Name</th>
                <th className="text-left py-2 px-3 text-xs text-muted-foreground font-medium">Company</th>
                <th className="text-left py-2 px-3 text-xs text-muted-foreground font-medium">Signup Date</th>
              </tr>
            </thead>
            <tbody>
              {(recentUsers || []).map((u, i) => (
                <tr key={i} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                  <td className="py-3 px-3 text-white">{u.full_name || '—'}</td>
                  <td className="py-3 px-3 text-muted-foreground">{u.company_name || '—'}</td>
                  <td className="py-3 px-3 text-muted-foreground">
                    {new Date(u.created_at).toLocaleDateString()}
                  </td>
                </tr>
              ))}
              {!recentUsers?.length && (
                <tr>
                  <td colSpan={3} className="py-8 text-center text-muted-foreground">No users yet</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Assessments */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h2 className="font-semibold text-white mb-4">Recent Assessments</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 px-3 text-xs text-muted-foreground font-medium">Status</th>
                <th className="text-left py-2 px-3 text-xs text-muted-foreground font-medium">Score</th>
                <th className="text-left py-2 px-3 text-xs text-muted-foreground font-medium">Date</th>
              </tr>
            </thead>
            <tbody>
              {(recentAssessments || []).map((a, i) => (
                <tr key={i} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                  <td className="py-3 px-3">
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      a.status === 'completed'
                        ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                        : 'bg-muted text-muted-foreground'
                    }`}>
                      {a.status}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-white">{a.score != null ? `${a.score}%` : '—'}</td>
                  <td className="py-3 px-3 text-muted-foreground">
                    {new Date(a.created_at).toLocaleDateString()}
                  </td>
                </tr>
              ))}
              {!recentAssessments?.length && (
                <tr>
                  <td colSpan={3} className="py-8 text-center text-muted-foreground">No assessments yet</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* SQL Helper */}
      <div className="bg-card border border-primary/20 rounded-lg p-6">
        <h2 className="font-semibold text-white mb-2">Make Yourself Admin</h2>
        <p className="text-sm text-muted-foreground mb-3">Run this SQL in your Supabase dashboard to grant admin access:</p>
        <pre className="bg-background border border-border rounded-md p-3 text-xs text-primary overflow-x-auto">
{`UPDATE profiles SET role = 'admin' WHERE user_id = auth.uid();
-- Or by email:
UPDATE profiles SET role = 'admin' 
WHERE user_id = (SELECT id FROM auth.users WHERE email = 'your@email.com');`}
        </pre>
      </div>
    </div>
  )
}
