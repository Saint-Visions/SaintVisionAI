'use client'

import { useState, useEffect } from 'react'
import { Search, Filter, DollarSign, Calendar, User, TrendingUp } from 'lucide-react'
import Navbar from '@/components/Navbar'

interface Deal {
  id: number
  title: string
  deal_type: string
  amount: number | null
  stage: string
  probability: number
  expected_close_date: string | null
  status: string
  assigned_to: string | null
  client_id: number | null
  lead_id: number | null
  created_at: string
  notes: string | null
}

const STAGES = [
  'qualification',
  'proposal',
  'negotiation',
  'closing',
  'won',
  'lost'
]

const DEAL_TYPES = [
  'commercial_lending',
  'sba_loan',
  'real_estate_financing',
  'working_capital',
  'merchant_services',
  'investment'
]

export default function DealsPage() {
  const [deals, setDeals] = useState<Deal[]>([])
  const [search, setSearch] = useState('')
  const [stageFilter, setStageFilter] = useState('')
  const [typeFilter, setTypeFilter] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDeals()
  }, [search, stageFilter, typeFilter])

  const fetchDeals = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (search) params.append('search', search)
      if (stageFilter) params.append('stage', stageFilter)
      if (typeFilter) params.append('deal_type', typeFilter)
      
      const response = await fetch(`/api/deals?${params}`)
      const data = await response.json()
      setDeals(data)
    } catch (error) {
      console.error('Error fetching deals:', error)
    } finally {
      setLoading(false)
    }
  }

  const getStageColor = (stage: string) => {
    switch (stage) {
      case 'qualification': return 'bg-gray-600/20 text-gray-400'
      case 'proposal': return 'bg-neon-blue/20 text-neon-blue'
      case 'negotiation': return 'bg-gold/20 text-gold'
      case 'closing': return 'bg-orange-500/20 text-orange-500'
      case 'won': return 'bg-neon-green/20 text-neon-green'
      case 'lost': return 'bg-red-500/20 text-red-500'
      default: return 'bg-gray-600/20 text-gray-400'
    }
  }

  const getProbabilityColor = (probability: number) => {
    if (probability >= 80) return 'text-neon-green'
    if (probability >= 60) return 'text-gold'
    if (probability >= 40) return 'text-neon-blue'
    return 'text-gray-400'
  }

  const dealsByStage = (stage: string) => {
    return deals.filter(d => d.stage === stage && d.status === 'open')
  }

  const totalValue = deals
    .filter(d => d.status === 'open')
    .reduce((sum, d) => sum + (d.amount || 0), 0)

  const wonDeals = deals.filter(d => d.stage === 'won')
  const wonValue = wonDeals.reduce((sum, d) => sum + (d.amount || 0), 0)

  return (
    <div className="min-h-screen bg-gradient-to-b from-charcoal via-charcoal-light to-charcoal">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-charcoal-light to-charcoal border border-neon-green/30 rounded-2xl p-8 mb-8 glow-green">
          <h2 className="text-3xl font-bold text-white mb-4">
            <span className="text-neon-green">Deal</span> Pipeline
          </h2>
          <p className="text-gray-300 text-lg mb-6">
            Track opportunities from qualification to close. Manage your sales funnel with precision.
          </p>
          <div className="grid md:grid-cols-3 gap-4 text-sm">
            <div className="flex items-center text-gray-300">
              <DollarSign className="h-4 w-4 text-neon-green mr-2" />
              Pipeline: ${totalValue.toLocaleString()}
            </div>
            <div className="flex items-center text-gray-300">
              <TrendingUp className="h-4 w-4 text-neon-green mr-2" />
              Won: ${wonValue.toLocaleString()}
            </div>
            <div className="flex items-center text-gray-300">
              <Calendar className="h-4 w-4 text-neon-green mr-2" />
              {deals.filter(d => d.status === 'open').length} Active Deals
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-charcoal border border-gold/20 rounded-xl p-6 mb-6">
          <div className="grid md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search deals..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-charcoal-light border border-gold/20 rounded-lg pl-10 pr-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-gold transition"
              />
            </div>
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <select
                value={stageFilter}
                onChange={(e) => setStageFilter(e.target.value)}
                className="w-full bg-charcoal-light border border-gold/20 rounded-lg pl-10 pr-4 py-3 text-white focus:outline-none focus:border-gold transition appearance-none"
              >
                <option value="">All Stages</option>
                {STAGES.map(stage => (
                  <option key={stage} value={stage}>
                    {stage.charAt(0).toUpperCase() + stage.slice(1)}
                  </option>
                ))}
              </select>
            </div>
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="w-full bg-charcoal-light border border-gold/20 rounded-lg pl-10 pr-4 py-3 text-white focus:outline-none focus:border-gold transition appearance-none"
              >
                <option value="">All Deal Types</option>
                {DEAL_TYPES.map(type => (
                  <option key={type} value={type}>
                    {type.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Pipeline Stats */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-6">
          {STAGES.map(stage => (
            <div 
              key={stage}
              className={`bg-charcoal border rounded-lg p-4 ${
                stage === 'won' ? 'border-neon-green/30' : 
                stage === 'lost' ? 'border-red-500/30' : 
                'border-gold/20'
              }`}
            >
              <p className="text-gray-400 text-xs mb-1 uppercase">{stage}</p>
              <p className="text-xl font-bold text-white">
                {dealsByStage(stage).length}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                ${dealsByStage(stage).reduce((sum, d) => sum + (d.amount || 0), 0).toLocaleString()}
              </p>
            </div>
          ))}
        </div>

        {/* Deals List */}
        {loading ? (
          <div className="text-center py-12">
            <div className="text-gold text-xl">Loading deals...</div>
          </div>
        ) : deals.length === 0 ? (
          <div className="bg-charcoal border border-gold/20 rounded-xl p-12 text-center">
            <DollarSign className="h-16 w-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">No deals found</h3>
            <p className="text-gray-400 mb-4">Start by converting leads to clients and creating deals</p>
            <Link 
              href="/leads"
              className="inline-block bg-gold hover:bg-gold-dark text-charcoal px-6 py-3 rounded-lg font-semibold transition"
            >
              Browse Leads
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {deals.map((deal) => (
              <div 
                key={deal.id}
                className="bg-charcoal border border-gold/20 rounded-xl p-6 hover:border-gold transition"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center mb-3">
                      <h3 className="text-xl font-bold text-white mr-3">{deal.title}</h3>
                      <span className={`px-3 py-1 rounded text-xs font-semibold ${getStageColor(deal.stage)}`}>
                        {deal.stage.toUpperCase()}
                      </span>
                    </div>
                    
                    <div className="grid md:grid-cols-4 gap-3 mb-4">
                      {deal.amount && (
                        <div className="flex items-center text-gray-300">
                          <DollarSign className="h-4 w-4 text-neon-green mr-2" />
                          <span className="font-semibold">${deal.amount.toLocaleString()}</span>
                        </div>
                      )}
                      <div className="text-gray-400 text-sm">
                        <span className="text-gray-500">Type:</span> {deal.deal_type.replace(/_/g, ' ')}
                      </div>
                      <div className="flex items-center text-gray-400 text-sm">
                        <span className="text-gray-500 mr-2">Win Probability:</span>
                        <span className={`font-bold ${getProbabilityColor(deal.probability)}`}>
                          {deal.probability}%
                        </span>
                      </div>
                      {deal.expected_close_date && (
                        <div className="flex items-center text-gray-400 text-sm">
                          <Calendar className="h-3 w-3 mr-1 text-gold" />
                          {new Date(deal.expected_close_date).toLocaleDateString()}
                        </div>
                      )}
                    </div>

                    {deal.assigned_to && (
                      <div className="flex items-center text-xs text-gray-500">
                        <User className="h-3 w-3 mr-1" />
                        Assigned to: <span className="text-gold ml-1">{deal.assigned_to}</span>
                      </div>
                    )}

                    {deal.notes && (
                      <p className="text-gray-400 text-sm mt-2">{deal.notes}</p>
                    )}
                  </div>

                  <div className="flex flex-col space-y-2 ml-4">
                    <button className="bg-gold hover:bg-gold-dark text-charcoal px-4 py-2 rounded-lg font-semibold text-sm transition">
                      View Deal
                    </button>
                    <button className="bg-neon-blue/20 hover:bg-neon-blue/30 text-neon-blue px-4 py-2 rounded-lg font-semibold text-sm transition">
                      Update Stage
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
