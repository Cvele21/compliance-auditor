'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/components/layout/auth-provider'
import { createClient } from '@/lib/supabase/client'
import { formatDate } from '@/lib/utils'
import {
  Users, DollarSign, ClipboardCheck, FileText, TrendingUp,
  Shield, BarChart3, AlertCircle
} from 'lucide-react'

interface AdminMetrics {
  totalUsers: number
  activeSubscriptions: { starter: number; growth: number; agency: number }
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

export default function AdminPage() {
  const { profile, loading: authLoading } = useAuth()
  const router = useRouter()
  const supabase = createClient()
  const [metrics, setMetrics] = useState<AdminMetrics>({
    totalUsers: 0,
    activeSubscriptions: { starter: 0, growth: 0, agency: 0 },
    mrr: 0,
    assessmentsThisMonth: 0,
    documentsThisMonth: 0,
  })
  const [users, setUsers] = useState<UserRow[]>([])
  const [loading, setLoading] = useState(true)

  const loadAdminData = useCallback(async () => {
    const [profilesRes, subsRes, assessmentsRes, docsRes] = await Promise.all([
      supabase.from('profiles').select('*').order('created_at', { ascending: false }),
      supabase.from('subscriptions').select('*').eq('status', 'active'),
      supabase.from('assessments').select('*').eq('status', 'completed'),
      supabase.from('documents').select('*'),
    ])

    const profiles = profilesRes.data || []
    const subs = subsRes.data || []

    const starterCount = subs.filter(s => s.plan === 'starter').length
    const growthCount = subs.filter(s => s.plan === 'growth').length
    const agencyCount = subs.filter(s => s.plan === 'agency').length
    const mrr = starterCount * 199 + growthCount * 399 + agencyCount * 799

    const now = new Date()
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1).toISOString()
    const assessmentsThisMonth = (assessmentsRes.data || []).filter(a => a.completed_at && a.completed_at >= monthStart).length
    const documentsThisMonth = (docsRes.data || []).filter(d => d.generated_at >= monthStart).length

    setMetrics({
      totalUsers: profiles.length,
      activeSubscriptions: { starter: starterCount, growth: growthCount, agency: agencyCount },
      mrr,
      assessmentsThisMonth,
      documentsThisMonth,
    })

    setUsers(profiles)
    setLoading(false)
  }, [supabase])

  useEffect(() => {
    if (!authLoading && profile?.role !== 'admin') {
      router.push('/dashboard')
      return
    }
    if (!authLoading && profile?.role === 'admin') {
      loadAdminData()
    }
  }, [authLoading, profile, router, loadAdminData])

  if (authLoading || loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-2 border-electric border-t-transparent" />
        </div>
      </DashboardLayout>
    )
  }

  const totalPaidSubs = metrics.activeSubscriptions.starter + metrics.activeSubscriptions.growth + metrics.activeSubscriptions.agency

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Shield className="h-6 w-6 text-electric" />
            Admin Panel
          </h1>
          <p className="text-muted-foreground mt-1">Platform metrics and user management</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {[
            { label: 'Total Users', value: metrics.totalUsers, icon: Users, color: 'text-blue-400' },
            { label: 'Active Subscriptions', value: totalPaidSubs, icon: TrendingUp, color: 'text-green-400' },
            { label: 'Monthly Revenue', value: `$${metrics.mrr.toLocaleString()}`, icon: DollarSign, color: 'text-emerald-400' },
            { label: 'Assessments (Month)', value: metrics.assessmentsThisMonth, icon: ClipboardCheck, color: 'text-purple-400' },
            { label: 'Documents (Month)', value: metrics.documentsThisMonth, icon: FileText, color: 'text-orange-400' },
          ].map((stat, i) => (
            <Card key={i} className="bg-card border-navy-border">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 bg-muted rounded-lg flex items-center justify-center ${stat.color}`}>
                    <stat.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="bg-card border-navy-border">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <BarChart3 className="h-4 w-4 text-electric" />
              Subscription Breakdown
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-muted rounded-lg p-4 text-center">
                <p className="text-2xl font-bold">{metrics.activeSubscriptions.starter}</p>
                <p className="text-xs text-muted-foreground">Starter ($199/mo)</p>
              </div>
              <div className="bg-muted rounded-lg p-4 text-center">
                <p className="text-2xl font-bold">{metrics.activeSubscriptions.growth}</p>
                <p className="text-xs text-muted-foreground">Growth ($399/mo)</p>
              </div>
              <div className="bg-muted rounded-lg p-4 text-center">
                <p className="text-2xl font-bold">{metrics.activeSubscriptions.agency}</p>
                <p className="text-xs text-muted-foreground">Agency ($799/mo)</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-navy-border">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Users className="h-4 w-4 text-electric" />
              Users
            </CardTitle>
            <CardDescription>{users.length} registered users</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-navy-border">
                    <th className="text-left py-3 px-2 text-muted-foreground font-medium">Name</th>
                    <th className="text-left py-3 px-2 text-muted-foreground font-medium">Company</th>
                    <th className="text-left py-3 px-2 text-muted-foreground font-medium">Role</th>
                    <th className="text-left py-3 px-2 text-muted-foreground font-medium">Joined</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u.user_id} className="border-b border-navy-border/50 hover:bg-muted/50">
                      <td className="py-3 px-2">{u.full_name}</td>
                      <td className="py-3 px-2 text-muted-foreground">{u.company_name}</td>
                      <td className="py-3 px-2">
                        <span className={`text-xs px-2 py-0.5 rounded-full ${
                          u.role === 'admin'
                            ? 'bg-electric/20 text-electric'
                            : 'bg-muted text-muted-foreground'
                        }`}>
                          {u.role}
                        </span>
                      </td>
                      <td className="py-3 px-2 text-muted-foreground">{formatDate(u.created_at)}</td>
                    </tr>
                  ))}
                  {users.length === 0 && (
                    <tr>
                      <td colSpan={4} className="py-8 text-center text-muted-foreground">
                        No users registered yet
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
