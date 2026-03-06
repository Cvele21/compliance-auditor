'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import {
  Users,
  CreditCard,
  DollarSign,
  ClipboardCheck,
  FileText,
  BarChart3,
  TrendingUp,
  Shield,
} from 'lucide-react'
import { Spinner } from '@/components/ui/spinner'

interface AdminMetrics {
  totalUsers: number
  activeSubs: number
  starterSubs: number
  growthSubs: number
  agencySubs: number
  mrr: number
  assessmentsThisMonth: number
  documentsThisMonth: number
}

interface UserRow {
  user_id: string
  full_name: string
  company_name: string
  role: string
  created_at: string
}

interface AssessmentRow {
  id: string
  company_id: string
  score: number
  status: string
  completed_at: string
}

export default function AdminPage() {
  const [metrics, setMetrics] = useState<AdminMetrics | null>(null)
  const [users, setUsers] = useState<UserRow[]>([])
  const [assessments, setAssessments] = useState<AssessmentRow[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      const supabase = createClient()

      const [profilesRes, subsRes, assessRes, docsRes] = await Promise.all([
        supabase.from('profiles').select('*').order('created_at', { ascending: false }),
        supabase.from('subscriptions').select('*'),
        supabase.from('assessments').select('*').eq('status', 'completed').order('completed_at', { ascending: false }),
        supabase.from('documents').select('*'),
      ])

      const profiles = profilesRes.data || []
      const subs = subsRes.data || []
      const completedAssessments = assessRes.data || []
      const docs = docsRes.data || []

      const now = new Date()
      const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).toISOString()

      const activeSubs = subs.filter((s: any) => s.status === 'active')
      const starterSubs = activeSubs.filter((s: any) => s.plan === 'starter').length
      const growthSubs = activeSubs.filter((s: any) => s.plan === 'growth').length
      const agencySubs = activeSubs.filter((s: any) => s.plan === 'agency').length
      const mrr = starterSubs * 199 + growthSubs * 399 + agencySubs * 799

      const assessmentsThisMonth = completedAssessments.filter(
        (a: any) => a.completed_at && a.completed_at >= startOfMonth
      ).length

      const documentsThisMonth = docs.filter(
        (d: any) => d.generated_at && d.generated_at >= startOfMonth
      ).length

      setMetrics({
        totalUsers: profiles.length,
        activeSubs: activeSubs.length,
        starterSubs,
        growthSubs,
        agencySubs,
        mrr,
        assessmentsThisMonth,
        documentsThisMonth,
      })

      setUsers(profiles as UserRow[])
      setAssessments(completedAssessments as AssessmentRow[])
      setLoading(false)
    }

    fetchData()
  }, [])

  if (loading) return <div className="py-20"><Spinner className="mx-auto" /></div>

  const avgScore = assessments.length > 0
    ? Math.round(assessments.reduce((sum, a) => sum + (a.score || 0), 0) / assessments.length)
    : 0

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Shield className="w-6 h-6 text-electric-500" />
        <div>
          <h1 className="text-2xl font-bold text-white">Admin Dashboard</h1>
          <p className="text-muted-foreground text-sm">Internal metrics and user management</p>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {[
          { label: 'Total Users', value: metrics?.totalUsers || 0, icon: Users },
          { label: 'Active Subs', value: metrics?.activeSubs || 0, icon: CreditCard },
          { label: 'MRR', value: `$${(metrics?.mrr || 0).toLocaleString()}`, icon: DollarSign },
          { label: 'Assessments (Month)', value: metrics?.assessmentsThisMonth || 0, icon: ClipboardCheck },
          { label: 'Docs (Month)', value: metrics?.documentsThisMonth || 0, icon: FileText },
        ].map(m => (
          <div key={m.label} className="glass-card p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-muted-foreground uppercase tracking-wider">{m.label}</span>
              <m.icon className="w-4 h-4 text-muted-foreground" />
            </div>
            <p className="text-2xl font-bold text-white">{m.value}</p>
          </div>
        ))}
      </div>

      {/* Subscription Breakdown */}
      <div className="glass-card p-6">
        <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4">
          Subscription Breakdown
        </h2>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-white">{metrics?.starterSubs || 0}</p>
            <p className="text-xs text-muted-foreground">Starter ($199/mo)</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-white">{metrics?.growthSubs || 0}</p>
            <p className="text-xs text-muted-foreground">Growth ($399/mo)</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-white">{metrics?.agencySubs || 0}</p>
            <p className="text-xs text-muted-foreground">Agency ($799/mo)</p>
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div className="glass-card overflow-hidden">
        <div className="p-4 border-b border-border">
          <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
            Users ({users.length})
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-navy-800/50">
                <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Name</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Company</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Role</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Joined</th>
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u.user_id} className="border-b border-border/50 hover:bg-white/[0.02] transition-colors">
                  <td className="px-4 py-3 text-sm text-white">{u.full_name}</td>
                  <td className="px-4 py-3 text-sm text-muted-foreground">{u.company_name}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs font-medium px-2 py-0.5 rounded ${
                      u.role === 'admin' ? 'bg-electric-500/20 text-electric-500' : 'bg-gray-500/20 text-gray-400'
                    }`}>
                      {u.role}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-muted-foreground">
                    {new Date(u.created_at).toLocaleDateString()}
                  </td>
                </tr>
              ))}
              {users.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-4 py-8 text-center text-sm text-muted-foreground">No users found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Assessments Overview */}
      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
            Assessments Overview
          </h2>
          <div className="flex items-center gap-2 text-sm">
            <BarChart3 className="w-4 h-4 text-electric-500" />
            <span className="text-white font-medium">Avg Score: {avgScore}/110</span>
          </div>
        </div>
        {assessments.length > 0 ? (
          <div className="space-y-2">
            {assessments.slice(0, 10).map(a => (
              <div key={a.id} className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
                <div>
                  <p className="text-sm text-white">{a.company_id}</p>
                  <p className="text-xs text-muted-foreground">
                    Completed {a.completed_at ? new Date(a.completed_at).toLocaleDateString() : 'N/A'}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-sm font-bold ${
                    (a.score || 0) >= 80 ? 'text-green-400' :
                    (a.score || 0) >= 50 ? 'text-yellow-400' :
                    'text-red-400'
                  }`}>
                    {a.score}/110
                  </span>
                  <TrendingUp className="w-3.5 h-3.5 text-muted-foreground" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center py-8 text-sm text-muted-foreground">No assessments completed yet</p>
        )}
      </div>
    </div>
  )
}
