'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Search, Filter, Building2, TrendingUp, MapPin, ExternalLink, Star } from 'lucide-react'

interface Lead {
  id: number
  company_name: string
  contact_name: string | null
  email: string | null
  phone: string | null
  industry: string | null
  revenue_range: string | null
  employee_count: number | null
  intent_score: number
  intent_type: string | null
  location: string | null
  website: string | null
  linkedin_url: string | null
  status: string
  created_at: string
}

export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([])
  const [search, setSearch] = useState('')
  const [intentFilter, setIntentFilter] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchLeads()
  }, [search, intentFilter])

  const fetchLeads = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (search) params.append('search', search)
      if (intentFilter) params.append('intent_type', intentFilter)
      
      const response = await fetch(`/api/leads?${params}`)
      const data = await response.json()
      setLeads(data)
    } catch (error) {
      console.error('Error fetching leads:', error)
    } finally {
      setLoading(false)
    }
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-neon-green'
    if (score >= 60) return 'text-neon-blue'
    if (score >= 40) return 'text-gold'
    return 'text-gray-400'
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-charcoal via-charcoal-light to-charcoal">
      {/* Header */}
      <header className="bg-charcoal/80 backdrop-blur-lg border-b border-neon-blue/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gradient-gold">PartnerTech.ai</h1>
              <p className="text-gray-400 text-sm">Advanced Lead Intelligence Database</p>
            </div>
            <div className="flex space-x-4">
              <Link 
                href="/dashboard"
                className="text-gray-300 hover:text-gold transition px-4 py-2"
              >
                Dashboard
              </Link>
              <Link 
                href="/"
                className="text-gray-300 hover:text-gold transition px-4 py-2"
              >
                Home
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-charcoal-light to-charcoal border border-neon-blue/30 rounded-2xl p-8 mb-8 glow-neon">
          <h2 className="text-3xl font-bold text-white mb-4">
            <span className="text-neon-blue">Intent-Driven</span> Lead Discovery
          </h2>
          <p className="text-gray-300 text-lg mb-6">
            Find businesses actively searching for commercial lending, real estate financing, and investment opportunities in real-time.
          </p>
          <div className="grid md:grid-cols-3 gap-4 text-sm">
            <div className="flex items-center text-gray-300">
              <Star className="h-4 w-4 text-neon-blue mr-2" />
              AI-Powered Intent Scoring
            </div>
            <div className="flex items-center text-gray-300">
              <TrendingUp className="h-4 w-4 text-neon-blue mr-2" />
              Real-Time Market Data
            </div>
            <div className="flex items-center text-gray-300">
              <Building2 className="h-4 w-4 text-neon-blue mr-2" />
              Comprehensive Company Profiles
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-charcoal border border-gold/20 rounded-xl p-6 mb-6">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search companies, industries, or keywords..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-charcoal-light border border-gold/20 rounded-lg pl-10 pr-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-gold transition"
              />
            </div>
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <select
                value={intentFilter}
                onChange={(e) => setIntentFilter(e.target.value)}
                className="w-full bg-charcoal-light border border-gold/20 rounded-lg pl-10 pr-4 py-3 text-white focus:outline-none focus:border-gold transition appearance-none"
              >
                <option value="">All Intent Types</option>
                <option value="commercial_lending">Commercial Lending</option>
                <option value="real_estate">Real Estate Financing</option>
                <option value="working_capital">Working Capital</option>
                <option value="investment">Investment Opportunities</option>
                <option value="merchant_services">Merchant Services</option>
              </select>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-charcoal border border-gold/20 rounded-lg p-4">
            <p className="text-gray-400 text-sm mb-1">Total Leads</p>
            <p className="text-2xl font-bold text-white">{leads.length}</p>
          </div>
          <div className="bg-charcoal border border-neon-blue/20 rounded-lg p-4">
            <p className="text-gray-400 text-sm mb-1">High Intent (80+)</p>
            <p className="text-2xl font-bold text-neon-blue">
              {leads.filter(l => l.intent_score >= 80).length}
            </p>
          </div>
          <div className="bg-charcoal border border-neon-green/20 rounded-lg p-4">
            <p className="text-gray-400 text-sm mb-1">Medium Intent (60-79)</p>
            <p className="text-2xl font-bold text-neon-green">
              {leads.filter(l => l.intent_score >= 60 && l.intent_score < 80).length}
            </p>
          </div>
          <div className="bg-charcoal border border-gold/20 rounded-lg p-4">
            <p className="text-gray-400 text-sm mb-1">New Today</p>
            <p className="text-2xl font-bold text-gold">0</p>
          </div>
        </div>

        {/* Leads Grid */}
        {loading ? (
          <div className="text-center py-12">
            <div className="text-gold text-xl">Searching database...</div>
          </div>
        ) : leads.length === 0 ? (
          <div className="bg-charcoal border border-gold/20 rounded-xl p-12 text-center">
            <Building2 className="h-16 w-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">No leads found</h3>
            <p className="text-gray-400">Try adjusting your search criteria or filters</p>
          </div>
        ) : (
          <div className="space-y-4">
            {leads.map((lead) => (
              <div 
                key={lead.id}
                className="bg-charcoal border border-gold/20 rounded-xl p-6 hover:border-gold transition"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center mb-2">
                      <h3 className="text-xl font-bold text-white mr-3">{lead.company_name}</h3>
                      <span className={`text-2xl font-bold ${getScoreColor(lead.intent_score)}`}>
                        {lead.intent_score}
                      </span>
                      <span className="text-gray-500 text-sm ml-2">intent score</span>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-3 mb-4">
                      {lead.contact_name && (
                        <div className="text-gray-400 text-sm">
                          <span className="text-gray-500">Contact:</span> {lead.contact_name}
                        </div>
                      )}
                      {lead.industry && (
                        <div className="text-gray-400 text-sm">
                          <span className="text-gray-500">Industry:</span> {lead.industry}
                        </div>
                      )}
                      {lead.location && (
                        <div className="flex items-center text-gray-400 text-sm">
                          <MapPin className="h-3 w-3 mr-1" />
                          {lead.location}
                        </div>
                      )}
                      {lead.revenue_range && (
                        <div className="text-gray-400 text-sm">
                          <span className="text-gray-500">Revenue:</span> {lead.revenue_range}
                        </div>
                      )}
                    </div>

                    {lead.intent_type && (
                      <div className="inline-block bg-neon-blue/20 text-neon-blue px-3 py-1 rounded text-xs font-semibold">
                        {lead.intent_type.replace('_', ' ').toUpperCase()}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col space-y-2 ml-4">
                    {lead.website && (
                      <a 
                        href={lead.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gold hover:text-gold-light transition"
                      >
                        <ExternalLink className="h-5 w-5" />
                      </a>
                    )}
                    <button className="bg-gold hover:bg-gold-dark text-charcoal px-4 py-2 rounded-lg font-semibold text-sm transition">
                      Convert to Client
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
