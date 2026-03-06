'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import {
  Users,
  CreditCard,
  DollarSign,
  ClipboardCheck,
  FileText,
  TrendingUp,
  BarChart3,
  Shield,
} from 'lucide-react'
import { formatDate } from '@/lib/utils'

interface AdminStats {
  totalUsers: number
  activeSubscriptions: { starter: number; growth: number; agency: number }
  mrr: number
  assessmentsThisMonth: number
  documentsThisMonth: number
}

interface UserRow {
  id: string
  full_name: string
  company_name: string
  email: string
  plan: string
  created_at: string
  role: string
}

interface AssessmentRow {
  id: string
  company_id: string
  score: number | null
  status: string
  completed_at: string | null
}

export default function AdminPage() {
  const [stats, setStats] = useState<AdminStats>({
    totalUsers: 0,
    activeSubscriptions: { starter: 0, growth: 0, agency: 0 },
    mrr: 0,
    assessmentsThisMonth: 0,
    documentsThisMonth: 0,
  })
  const [users, setUsers] = useState<UserRow[]>([])
  const [assessments, setAssessments] = useState<AssessmentRow[]>([])
  const [activeTab, setActiveTab] = useState<'users' | 'assessments' | 'revenue' | 'documents'>('users')

  useEffect(() => {
    async function loadAdmin() {
      const supabase = createClient()

      const { data: profiles, count: userCount } = await supabase
        .from('profiles')
        .select('*', { count: 'exact' })

      const { data: subs } = await supabase
        .from('subscriptions')
        .select('*')
        .eq('status', 'active')

      const now = new Date()
      const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).toISOString()

      const { data: monthAssessments, count: assessCount } = await supabase
        .from('assessments')
        .select('*', { count: 'exact' })
        .eq('status', 'completed')
        .gte('completed_at', startOfMonth)

      const { count: docCount } = await supabase
        .from('documents')
        .select('*', { count: 'exact' })
        .gte('generated_at', startOfMonth)

      const { data: allAssessments } = await supabase
        .from('assessments')
        .select('*')
        .eq('status', 'completed')
        .order('completed_at', { ascending: false })
        .limit(50)

      const subCounts = { starter: 0, growth: 0, agency: 0 }
      let mrr = 0
      subs?.forEach(s => {
        if (s.plan === 'starter') { subCounts.starter++; mrr += 199 }
        if (s.plan === 'growth') { subCounts.growth++; mrr += 399 }
        if (s.plan === 'agency') { subCounts.agency++; mrr += 799 }
      })

      setStats({
        totalUsers: userCount || 0,
        activeSubscriptions: subCounts,
        mrr,
        assessmentsThisMonth: assessCount || 0,
        documentsThisMonth: docCount || 0,
      })

      if (profiles) {
        const userRows = profiles.map(p => ({
          id: p.id,
          full_name: p.full_name,
          company_name: p.company_name,
          email: '',
          plan: 'free',
          created_at: p.created_at,
          role: p.role || 'user',
        }))

        if (subs) {
          subs.forEach(s => {
            const u = userRows.find(u => u.id === s.user_id)
            if (u) u.plan = s.plan
          })
        }

        setUsers(userRows)
      }

      if (allAssessments) setAssessments(allAssessments)
    }

    loadAdmin()
  }, [])

  const totalSubs = stats.activeSubscriptions.starter + stats.activeSubscriptions.growth + stats.activeSubscriptions.agency
  const avgScore = assessments.length > 0
    ? Math.round(assessments.reduce((sum, a) => sum + (a.score || 0), 0) / assessments.length)
    : 0

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex items-center gap-3">
        <Shield className="h-6 w-6 text-electric" />
        <div>
          <h1 className="text-2xl font-bold text-white">Admin Dashboard</h1>
          <p className="text-sm text-muted-foreground">Platform overview and management</p>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {[
          { label: 'Total Users', value: stats.totalUsers, icon: Users },
          { label: 'Active Subscriptions', value: totalSubs, icon: CreditCard },
          { label: 'Monthly Revenue', value: `$${stats.mrr.toLocaleString()}`, icon: DollarSign },
          { label: 'Assessments (Month)', value: stats.assessmentsThisMonth, icon: ClipboardCheck },
          { label: 'Documents (Month)', value: stats.documentsThisMonth, icon: FileText },
        ].map(m => (
          <div key={m.label} className="rounded-lg border border-navy-border bg-card p-4">
            <m.icon className="h-4 w-4 text-muted-foreground mb-2" />
            <p className="text-2xl font-bold text-white">{m.value}</p>
            <p className="text-xs text-muted-foreground">{m.label}</p>
          </div>
        ))}
      </div>

      {/* Subscription Breakdown */}
      <div className="rounded-lg border border-navy-border bg-card p-6">
        <h2 className="text-sm font-medium text-muted-foreground mb-4">Subscription Breakdown</h2>
        <div className="grid grid-cols-3 gap-4">
          {[
            { plan: 'Starter', count: stats.activeSubscriptions.starter, price: '$199/mo', color: 'text-blue-400' },
            { plan: 'Growth', count: stats.activeSubscriptions.growth, price: '$399/mo', color: 'text-electric' },
            { plan: 'Agency', count: stats.activeSubscriptions.agency, price: '$799/mo', color: 'text-purple-400' },
          ].map(s => (
            <div key={s.plan} className="text-center">
              <p className={`text-3xl font-bold ${s.color}`}>{s.count}</p>
              <p className="text-sm text-white">{s.plan}</p>
              <p className="text-xs text-muted-foreground">{s.price}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-navy-border">
        {[
          { id: 'users' as const, label: 'Users', icon: Users },
          { id: 'assessments' as const, label: 'Assessments', icon: ClipboardCheck },
          { id: 'revenue' as const, label: 'Revenue', icon: BarChart3 },
          { id: 'documents' as const, label: 'Documents', icon: FileText },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-colors ${
              activeTab === tab.id
                ? 'text-electric border-b-2 border-electric'
                : 'text-muted-foreground hover:text-white'
            }`}
          >
            <tab.icon className="h-4 w-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'users' && (
        <div className="rounded-lg border border-navy-border bg-card overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-navy-border">
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Name</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Company</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Plan</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Role</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Joined</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-border">
              {users.map(u => (
                <tr key={u.id} className="hover:bg-navy-light/50 transition-colors">
                  <td className="px-4 py-3 text-sm text-white">{u.full_name}</td>
                  <td className="px-4 py-3 text-sm text-muted-foreground">{u.company_name}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                      u.plan === 'agency' ? 'bg-purple-500/10 text-purple-400' :
                      u.plan === 'growth' ? 'bg-electric/10 text-electric' :
                      u.plan === 'starter' ? 'bg-blue-500/10 text-blue-400' :
                      'bg-navy-light text-muted-foreground'
                    }`}>
                      {u.plan}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-muted-foreground">{u.role}</td>
                  <td className="px-4 py-3 text-sm text-muted-foreground">{formatDate(u.created_at)}</td>
                </tr>
              ))}
              {users.length === 0 && (
                <tr><td colSpan={5} className="px-4 py-8 text-center text-sm text-muted-foreground">No users yet</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'assessments' && (
        <div className="space-y-4">
          <div className="rounded-lg border border-navy-border bg-card p-4 flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Average Compliance Score</span>
            <span className="text-lg font-bold text-electric">{avgScore}/110</span>
          </div>
          <div className="rounded-lg border border-navy-border bg-card overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-navy-border">
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Company</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Score</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Status</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Completed</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-navy-border">
                {assessments.map(a => (
                  <tr key={a.id} className="hover:bg-navy-light/50 transition-colors">
                    <td className="px-4 py-3 text-sm text-white">{a.company_id}</td>
                    <td className="px-4 py-3 text-sm font-medium text-electric">{a.score ?? '--'}/110</td>
                    <td className="px-4 py-3">
                      <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                        a.status === 'completed' ? 'bg-score-green/10 text-score-green' : 'bg-score-yellow/10 text-score-yellow'
                      }`}>
                        {a.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">
                      {a.completed_at ? formatDate(a.completed_at) : '--'}
                    </td>
                  </tr>
                ))}
                {assessments.length === 0 && (
                  <tr><td colSpan={4} className="px-4 py-8 text-center text-sm text-muted-foreground">No completed assessments yet</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'revenue' && (
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-4">
            <div className="rounded-lg border border-navy-border bg-card p-6 text-center">
              <TrendingUp className="h-5 w-5 text-score-green mx-auto mb-2" />
              <p className="text-2xl font-bold text-white">${stats.mrr.toLocaleString()}</p>
              <p className="text-xs text-muted-foreground">Monthly Recurring Revenue</p>
            </div>
            <div className="rounded-lg border border-navy-border bg-card p-6 text-center">
              <Users className="h-5 w-5 text-electric mx-auto mb-2" />
              <p className="text-2xl font-bold text-white">{totalSubs}</p>
              <p className="text-xs text-muted-foreground">Active Subscriptions</p>
            </div>
            <div className="rounded-lg border border-navy-border bg-card p-6 text-center">
              <DollarSign className="h-5 w-5 text-score-yellow mx-auto mb-2" />
              <p className="text-2xl font-bold text-white">
                ${totalSubs > 0 ? Math.round(stats.mrr / totalSubs) : 0}
              </p>
              <p className="text-xs text-muted-foreground">Avg Revenue Per User</p>
            </div>
          </div>
          <div className="rounded-lg border border-navy-border bg-card p-8 text-center">
            <BarChart3 className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
            <p className="text-sm text-muted-foreground">Revenue chart will appear here once you have payment data.</p>
          </div>
        </div>
      )}

      {activeTab === 'documents' && (
        <div className="rounded-lg border border-navy-border bg-card p-8 text-center">
          <FileText className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
          <p className="text-lg font-semibold text-white mb-2">{stats.documentsThisMonth} Documents This Month</p>
          <p className="text-sm text-muted-foreground">Document generation log will populate as users generate SSPs and POA&Ms.</p>
        </div>
      )}
    </div>
  )
}
