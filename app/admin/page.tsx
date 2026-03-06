'use client'

import { useState } from 'react'
import { Users, CreditCard, ClipboardCheck, FileText, DollarSign, TrendingUp, BarChart3, AlertTriangle } from 'lucide-react'
import { AdminMetrics } from '@/components/admin/admin-metrics'
import { AdminUsersTable } from '@/components/admin/admin-users-table'
import { AdminAssessments } from '@/components/admin/admin-assessments'
import { AdminRevenue } from '@/components/admin/admin-revenue'
import { AdminDocuments } from '@/components/admin/admin-documents'

type Tab = 'overview' | 'users' | 'assessments' | 'revenue' | 'documents'

const tabs: { key: Tab; label: string; icon: typeof Users }[] = [
  { key: 'overview', label: 'Overview', icon: BarChart3 },
  { key: 'users', label: 'Users', icon: Users },
  { key: 'assessments', label: 'Assessments', icon: ClipboardCheck },
  { key: 'revenue', label: 'Revenue', icon: DollarSign },
  { key: 'documents', label: 'Documents', icon: FileText },
]

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<Tab>('overview')

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Admin Panel</h1>
        <p className="text-muted-foreground mt-1">Manage users, monitor metrics, and track growth</p>
      </div>

      <div className="flex gap-1 border-b border-border pb-0 overflow-x-auto">
        {tabs.map(tab => {
          const Icon = tab.icon
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                activeTab === tab.key
                  ? 'border-electric-500 text-electric-400'
                  : 'border-transparent text-muted-foreground hover:text-white'
              }`}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
            </button>
          )
        })}
      </div>

      {activeTab === 'overview' && <AdminMetrics />}
      {activeTab === 'users' && <AdminUsersTable />}
      {activeTab === 'assessments' && <AdminAssessments />}
      {activeTab === 'revenue' && <AdminRevenue />}
      {activeTab === 'documents' && <AdminDocuments />}
    </div>
  )
}
