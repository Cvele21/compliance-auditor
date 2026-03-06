'use client'

import { Users, Search } from 'lucide-react'
import { useState } from 'react'

interface UserRow {
  id: string
  name: string
  company: string
  email: string
  plan: string
  signupDate: string
  lastActive: string
}

export function AdminUsersTable() {
  const [search, setSearch] = useState('')
  const users: UserRow[] = []

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search users by name, email, or company..."
            className="w-full pl-10 pr-4 py-2 bg-secondary border border-border rounded-lg text-sm text-white placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-electric-500"
          />
        </div>
      </div>

      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground">Name</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground">Company</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground">Email</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground">Plan</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground">Signup Date</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground">Last Active</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-12">
                    <Users className="h-8 w-8 text-muted-foreground/50 mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">No users registered yet</p>
                  </td>
                </tr>
              ) : (
                users.map(user => (
                  <tr key={user.id} className="border-b border-border hover:bg-secondary/50">
                    <td className="py-3 px-4 text-sm text-white">{user.name}</td>
                    <td className="py-3 px-4 text-sm text-muted-foreground">{user.company}</td>
                    <td className="py-3 px-4 text-sm text-muted-foreground">{user.email}</td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 text-xs rounded bg-electric-500/10 text-electric-400">
                        {user.plan}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-muted-foreground">{user.signupDate}</td>
                    <td className="py-3 px-4 text-sm text-muted-foreground">{user.lastActive}</td>
                    <td className="py-3 px-4">
                      <button className="text-xs text-electric-400 hover:text-electric-300">View</button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
