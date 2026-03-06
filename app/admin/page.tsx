import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import {
  Users,
  FileText,
  DollarSign,
  ClipboardList,
  TrendingUp,
  Shield,
  AlertTriangle,
  Clock,
} from 'lucide-react'

export const dynamic = 'force-dynamic'

export default async function AdminPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  // Check if user is admin via profile
  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('user_id', user.id)
    .maybeSingle()

  if (!profile || profile.role !== 'admin') {
    redirect('/dashboard')
  }

  // Fetch admin metrics
  const [
    { count: totalUsers },
    { count: activeSubscriptions },
    { count: totalAssessments },
    { count: totalDocuments },
    { data: recentUsers },
    { data: recentAssessments },
  ] = await Promise.all([
    supabase.from('profiles').select('*', { count: 'exact', head: true }),
    supabase.from('subscriptions').select('*', { count: 'exact', head: true }).eq('status', 'active'),
    supabase.from('assessments').select('*', { count: 'exact', head: true }),
    supabase.from('documents').select('*', { count: 'exact', head: true }),
    supabase
      .from('profiles')
      .select('*, users:user_id(email)')
      .order('created_at', { ascending: false })
      .limit(10),
    supabase
      .from('assessments')
      .select('*, profiles(company_name, full_name)')
      .order('created_at', { ascending: false })
      .limit(10),
  ])

  const metrics = [
    {
      label: 'Total Users',
      value: String(totalUsers || 0),
      icon: <Users className="h-5 w-5" style={{ color: '#0066ff' }} />,
      color: '#0066ff',
    },
    {
      label: 'Active Subscriptions',
      value: String(activeSubscriptions || 0),
      icon: <DollarSign className="h-5 w-5" style={{ color: '#4ade80' }} />,
      color: '#4ade80',
    },
    {
      label: 'Assessments Completed',
      value: String(totalAssessments || 0),
      icon: <ClipboardList className="h-5 w-5" style={{ color: '#fbbf24' }} />,
      color: '#fbbf24',
    },
    {
      label: 'Documents Generated',
      value: String(totalDocuments || 0),
      icon: <FileText className="h-5 w-5" style={{ color: '#c084fc' }} />,
      color: '#c084fc',
    },
  ]

  return (
    <div className="min-h-screen p-6 lg:p-8" style={{ backgroundColor: '#0a0f1e' }}>
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: 'rgba(239,68,68,0.15)' }}>
            <Shield className="h-5 w-5" style={{ color: '#f87171' }} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">Admin Panel</h1>
            <p className="text-slate-400 text-sm">Veridat internal dashboard — restricted access</p>
          </div>
          <span
            className="ml-auto text-xs px-2.5 py-1 rounded-full font-medium"
            style={{ backgroundColor: 'rgba(239,68,68,0.15)', color: '#f87171' }}
          >
            Admin Only
          </span>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {metrics.map((metric, i) => (
            <div
              key={i}
              className="rounded-xl border p-5"
              style={{ backgroundColor: '#0d1526', borderColor: 'rgba(255,255,255,0.08)' }}
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${metric.color}15` }}>
                  {metric.icon}
                </div>
                <span className="text-slate-400 text-xs">{metric.label}</span>
              </div>
              <div className="text-3xl font-bold text-white">{metric.value}</div>
            </div>
          ))}
        </div>

        {/* MRR estimate */}
        <div
          className="rounded-xl border p-6"
          style={{ backgroundColor: '#0d1526', borderColor: 'rgba(74,222,128,0.2)' }}
        >
          <div className="flex items-center gap-3 mb-4">
            <TrendingUp className="h-5 w-5" style={{ color: '#4ade80' }} />
            <h3 className="text-white font-semibold">Revenue Overview</h3>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { label: 'Active Subscriptions', value: String(activeSubscriptions || 0) },
              { label: 'Est. MRR (Starter avg)', value: `$${((activeSubscriptions || 0) * 199).toLocaleString()}` },
              { label: 'Monthly Documents', value: String(totalDocuments || 0) },
            ].map((item, i) => (
              <div key={i}>
                <p className="text-slate-400 text-xs mb-1">{item.label}</p>
                <p className="text-white text-2xl font-bold">{item.value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Users table */}
        <div className="rounded-xl border" style={{ backgroundColor: '#0d1526', borderColor: 'rgba(255,255,255,0.08)' }}>
          <div className="p-5 border-b" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
            <h3 className="text-white font-semibold">Recent Users</h3>
            <p className="text-slate-400 text-xs mt-0.5">Latest {recentUsers?.length || 0} signups</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                  {['Name', 'Company', 'Email', 'Joined', 'Role'].map((col) => (
                    <th key={col} className="text-left px-5 py-3 text-xs font-medium" style={{ color: '#64748b' }}>
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y" style={{ borderColor: 'rgba(255,255,255,0.04)' }}>
                {recentUsers && recentUsers.length > 0 ? (
                  recentUsers.map((profile: { full_name?: string; company_name?: string; created_at?: string; role?: string; users?: { email?: string } | null; user_id?: string }, i: number) => (
                    <tr key={i} className="hover:bg-white/2 transition-colors">
                      <td className="px-5 py-3 text-white text-sm">{profile.full_name || '—'}</td>
                      <td className="px-5 py-3 text-slate-300 text-sm">{profile.company_name || '—'}</td>
                      <td className="px-5 py-3 text-slate-400 text-sm">
                        {(profile.users as { email?: string } | null)?.email || '—'}
                      </td>
                      <td className="px-5 py-3 text-slate-500 text-xs">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {profile.created_at ? new Date(profile.created_at).toLocaleDateString() : '—'}
                        </span>
                      </td>
                      <td className="px-5 py-3">
                        <span
                          className="text-xs px-2 py-0.5 rounded-full"
                          style={
                            profile.role === 'admin'
                              ? { backgroundColor: 'rgba(239,68,68,0.15)', color: '#f87171' }
                              : { backgroundColor: 'rgba(255,255,255,0.06)', color: '#94a3b8' }
                          }
                        >
                          {profile.role || 'user'}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="px-5 py-8 text-center text-slate-500 text-sm">
                      No users found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent assessments */}
        <div className="rounded-xl border" style={{ backgroundColor: '#0d1526', borderColor: 'rgba(255,255,255,0.08)' }}>
          <div className="p-5 border-b" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
            <h3 className="text-white font-semibold">Recent Assessments</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                  {['Company', 'Status', 'Score', 'Completed'].map((col) => (
                    <th key={col} className="text-left px-5 py-3 text-xs font-medium" style={{ color: '#64748b' }}>
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y" style={{ borderColor: 'rgba(255,255,255,0.04)' }}>
                {recentAssessments && recentAssessments.length > 0 ? (
                  recentAssessments.map((assessment: { status?: string; score?: number; completed_at?: string; profiles?: { company_name?: string; full_name?: string } | null }, i: number) => {
                    const percent = assessment.score ? Math.round((assessment.score / 110) * 100) : 0
                    return (
                      <tr key={i} className="hover:bg-white/2 transition-colors">
                        <td className="px-5 py-3 text-white text-sm">
                          {(assessment.profiles as { company_name?: string } | null)?.company_name || 'Unknown'}
                        </td>
                        <td className="px-5 py-3">
                          <span
                            className="text-xs px-2 py-0.5 rounded-full"
                            style={
                              assessment.status === 'completed'
                                ? { backgroundColor: 'rgba(74,222,128,0.15)', color: '#4ade80' }
                                : { backgroundColor: 'rgba(251,191,36,0.15)', color: '#fbbf24' }
                            }
                          >
                            {assessment.status}
                          </span>
                        </td>
                        <td className="px-5 py-3">
                          {assessment.score !== undefined ? (
                            <span style={{ color: percent >= 80 ? '#4ade80' : percent >= 50 ? '#fbbf24' : '#f87171' }}>
                              {assessment.score}/110 ({percent}%)
                            </span>
                          ) : '—'}
                        </td>
                        <td className="px-5 py-3 text-slate-500 text-xs">
                          {assessment.completed_at
                            ? new Date(assessment.completed_at).toLocaleDateString()
                            : 'In progress'}
                        </td>
                      </tr>
                    )
                  })
                ) : (
                  <tr>
                    <td colSpan={4} className="px-5 py-8 text-center text-slate-500 text-sm">
                      No assessments found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Admin SQL hint */}
        <div
          className="rounded-xl border p-5"
          style={{ backgroundColor: 'rgba(239,68,68,0.05)', borderColor: 'rgba(239,68,68,0.2)' }}
        >
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle className="h-4 w-4" style={{ color: '#f87171' }} />
            <h4 className="text-sm font-semibold" style={{ color: '#f87171' }}>Make Yourself Admin</h4>
          </div>
          <p className="text-slate-400 text-sm mb-3">Run this SQL in Supabase to grant admin access:</p>
          <code
            className="block text-xs p-3 rounded-lg"
            style={{ backgroundColor: 'rgba(0,0,0,0.3)', color: '#4ade80', fontFamily: 'monospace' }}
          >
            UPDATE profiles SET role = &apos;admin&apos; WHERE user_id = auth.uid();
          </code>
        </div>
      </div>
    </div>
  )
}
