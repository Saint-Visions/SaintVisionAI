'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { 
  Users, TrendingUp, DollarSign, FileText, 
  ArrowUpRight, Building2, Target, Award 
} from 'lucide-react'
import { formatCurrency } from '@/lib/utils'

interface Stats {
  totalClients: number
  newLeads: number
  activeDeals: number
  pipelineValue: number
  pendingApplications: number
  dealsByStage: Array<{ stage: string; count: string; value: string }>
}

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/stats')
      .then(res => res.json())
      .then(data => {
        setStats(data)
        setLoading(false)
      })
      .catch(error => {
        console.error('Error:', error)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-charcoal flex items-center justify-center">
        <div className="text-gold text-xl">Loading dashboard...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-charcoal via-charcoal-light to-charcoal">
      {/* Header */}
      <header className="bg-charcoal/80 backdrop-blur-lg border-b border-gold/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gradient-gold">Saint Vision Group</h1>
              <p className="text-gray-400 text-sm">CRM Dashboard</p>
            </div>
            <div className="flex space-x-4">
              <Link 
                href="/"
                className="text-gray-300 hover:text-gold transition px-4 py-2"
              >
                Home
              </Link>
              <Link 
                href="/leads"
                className="bg-neon-blue/20 text-neon-blue hover:bg-neon-blue/30 px-4 py-2 rounded-lg transition"
              >
                PartnerTech.ai
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Clients"
            value={stats?.totalClients || 0}
            icon={<Users className="h-8 w-8" />}
            change="+12%"
            color="gold"
          />
          <StatCard
            title="New Leads"
            value={stats?.newLeads || 0}
            icon={<Target className="h-8 w-8" />}
            change="+24%"
            color="neon-blue"
          />
          <StatCard
            title="Active Deals"
            value={stats?.activeDeals || 0}
            icon={<TrendingUp className="h-8 w-8" />}
            change="+8%"
            color="neon-green"
          />
          <StatCard
            title="Pipeline Value"
            value={formatCurrency(stats?.pipelineValue || 0)}
            icon={<DollarSign className="h-8 w-8" />}
            change="+18%"
            color="gold"
            isAmount
          />
        </div>

        {/* Pipeline Stages */}
        <div className="bg-charcoal border border-gold/20 rounded-xl p-6 mb-8">
          <h2 className="text-2xl font-bold text-white mb-6">Deal Pipeline</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {pipelineStages.map((stage, index) => {
              const stageData = stats?.dealsByStage.find(s => s.stage === stage.key)
              const count = stageData ? parseInt(stageData.count) : 0
              const value = stageData ? parseFloat(stageData.value) : 0
              
              return (
                <div 
                  key={index}
                  className="bg-charcoal-light border border-gold/10 rounded-lg p-4 hover:border-gold/30 transition"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-semibold text-gray-300">{stage.name}</h3>
                    <span className="text-xs text-gold">{count}</span>
                  </div>
                  <p className="text-2xl font-bold text-white mb-1">
                    {formatCurrency(value)}
                  </p>
                  <div className="w-full bg-charcoal rounded-full h-2">
                    <div 
                      className="bg-gold h-2 rounded-full"
                      style={{ width: `${(count / (stats?.activeDeals || 1)) * 100}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <QuickActionCard
            title="Add New Client"
            description="Create a new client record"
            icon={<Users className="h-6 w-6" />}
            href="/dashboard/clients/new"
          />
          <QuickActionCard
            title="Create Deal"
            description="Start a new deal pipeline"
            icon={<Building2 className="h-6 w-6" />}
            href="/dashboard/deals/new"
          />
          <QuickActionCard
            title="Find Leads"
            description="Search PartnerTech.ai database"
            icon={<Target className="h-6 w-6" />}
            href="/leads"
          />
        </div>

        {/* Recent Activity */}
        <div className="bg-charcoal border border-gold/20 rounded-xl p-6">
          <h2 className="text-2xl font-bold text-white mb-4">Recent Activity</h2>
          <div className="space-y-3">
            <ActivityItem
              title="New lead from PartnerTech.ai"
              description="TechCorp Inc. - Commercial Lending Intent"
              time="2 minutes ago"
              type="lead"
            />
            <ActivityItem
              title="Deal moved to Negotiation"
              description="ABC Manufacturing - $250,000 Working Capital"
              time="1 hour ago"
              type="deal"
            />
            <ActivityItem
              title="Application submitted"
              description="Real Estate Development LLC - $1.2M Commercial Loan"
              time="3 hours ago"
              type="application"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

function StatCard({ 
  title, value, icon, change, color, isAmount = false 
}: { 
  title: string
  value: number | string
  icon: React.ReactNode
  change: string
  color: string
  isAmount?: boolean
}) {
  const colorClasses = {
    'gold': 'text-gold',
    'neon-blue': 'text-neon-blue',
    'neon-green': 'text-neon-green',
  }[color]

  return (
    <div className="bg-charcoal border border-gold/20 rounded-xl p-6 hover:border-gold/40 transition">
      <div className="flex items-center justify-between mb-4">
        <div className={colorClasses}>
          {icon}
        </div>
        <span className="text-xs text-green-400 flex items-center">
          <ArrowUpRight className="h-3 w-3 mr-1" />
          {change}
        </span>
      </div>
      <h3 className="text-gray-400 text-sm mb-1">{title}</h3>
      <p className="text-3xl font-bold text-white">
        {isAmount ? value : typeof value === 'number' ? value.toLocaleString() : value}
      </p>
    </div>
  )
}

function QuickActionCard({ 
  title, description, icon, href 
}: { 
  title: string
  description: string
  icon: React.ReactNode
  href: string
}) {
  return (
    <Link 
      href={href}
      className="bg-charcoal-light border border-gold/20 rounded-lg p-6 hover:border-gold hover:bg-charcoal transition group"
    >
      <div className="text-gold mb-3 group-hover:scale-110 transition">
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-white mb-1">{title}</h3>
      <p className="text-gray-400 text-sm">{description}</p>
    </Link>
  )
}

function ActivityItem({ 
  title, description, time, type 
}: { 
  title: string
  description: string
  time: string
  type: string
}) {
  const typeColors = {
    'lead': 'bg-neon-blue/20 text-neon-blue',
    'deal': 'bg-gold/20 text-gold',
    'application': 'bg-neon-green/20 text-neon-green',
  }[type]

  return (
    <div className="flex items-start space-x-3 p-3 bg-charcoal-light rounded-lg">
      <div className={`p-2 rounded ${typeColors}`}>
        <FileText className="h-4 w-4" />
      </div>
      <div className="flex-1">
        <h4 className="text-white font-medium text-sm">{title}</h4>
        <p className="text-gray-400 text-xs">{description}</p>
      </div>
      <span className="text-gray-500 text-xs">{time}</span>
    </div>
  )
}

const pipelineStages = [
  { name: 'Qualification', key: 'qualification' },
  { name: 'Proposal', key: 'proposal' },
  { name: 'Negotiation', key: 'negotiation' },
  { name: 'Closing', key: 'closing' },
  { name: 'Won', key: 'won' },
]
