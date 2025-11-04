'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Search, Filter, Building2, TrendingUp, MapPin, ExternalLink, Star, Zap, Phone, Mail, MessageSquare, Sparkles, DollarSign } from 'lucide-react'
import Navbar from '@/components/Navbar'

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
  loan_amount?: string
  enrichment_status?: 'enriched' | 'pending' | 'none'
  last_activity?: string
}

// PLACEHOLDER DATA - Replace with real API when ready
const PLACEHOLDER_LEADS: Lead[] = [
  {
    id: 1,
    company_name: "TechFlow Solutions",
    contact_name: "Sarah Johnson",
    email: "sarah@techflow.com",
    phone: "+1 (555) 123-4567",
    industry: "Technology",
    revenue_range: "$5M - $10M",
    employee_count: 45,
    intent_score: 92,
    intent_type: "commercial_lending",
    location: "San Francisco, CA",
    website: "https://techflow.com",
    linkedin_url: "https://linkedin.com/company/techflow",
    status: "new",
    created_at: "2024-11-04T10:30:00Z",
    loan_amount: "$500K - $1M",
    enrichment_status: "enriched",
    last_activity: "2 hours ago"
  },
  {
    id: 2,
    company_name: "Greenfield Real Estate Group",
    contact_name: "Michael Chen",
    email: "michael@greenfield.com",
    phone: "+1 (555) 987-6543",
    industry: "Real Estate",
    revenue_range: "$10M - $25M",
    employee_count: 78,
    intent_score: 88,
    intent_type: "real_estate",
    location: "Austin, TX",
    website: "https://greenfield.com",
    linkedin_url: null,
    status: "contacted",
    created_at: "2024-11-04T09:15:00Z",
    loan_amount: "$2M - $5M",
    enrichment_status: "enriched",
    last_activity: "5 hours ago"
  },
  {
    id: 3,
    company_name: "Metro Manufacturing Inc",
    contact_name: "Lisa Rodriguez",
    email: "lisa@metromanuf.com",
    phone: "+1 (555) 456-7890",
    industry: "Manufacturing",
    revenue_range: "$25M - $50M",
    employee_count: 150,
    intent_score: 75,
    intent_type: "working_capital",
    location: "Chicago, IL",
    website: "https://metromanuf.com",
    linkedin_url: "https://linkedin.com/company/metro-manufacturing",
    status: "qualified",
    created_at: "2024-11-03T16:45:00Z",
    loan_amount: "$1M - $2M",
    enrichment_status: "enriched",
    last_activity: "1 day ago"
  },
  {
    id: 4,
    company_name: "Sunrise Healthcare Partners",
    contact_name: "Dr. James Williams",
    email: "jwilliams@sunrisehc.com",
    phone: "+1 (555) 234-5678",
    industry: "Healthcare",
    revenue_range: "$10M - $25M",
    employee_count: 95,
    intent_score: 68,
    intent_type: "commercial_lending",
    location: "Miami, FL",
    website: "https://sunrisehc.com",
    linkedin_url: null,
    status: "new",
    created_at: "2024-11-03T14:20:00Z",
    loan_amount: "$750K - $1.5M",
    enrichment_status: "pending",
    last_activity: "1 day ago"
  },
  {
    id: 5,
    company_name: "Urban Retail Ventures",
    contact_name: "Amanda Foster",
    email: "amanda@urbanretail.com",
    phone: "+1 (555) 345-6789",
    industry: "Retail",
    revenue_range: "$2M - $5M",
    employee_count: 28,
    intent_score: 82,
    intent_type: "merchant_services",
    location: "Denver, CO",
    website: "https://urbanretail.com",
    linkedin_url: "https://linkedin.com/company/urban-retail",
    status: "new",
    created_at: "2024-11-04T11:00:00Z",
    loan_amount: "$250K - $500K",
    enrichment_status: "enriched",
    last_activity: "1 hour ago"
  },
  {
    id: 6,
    company_name: "Pacific Construction LLC",
    contact_name: "Robert Martinez",
    email: "robert@pacificconstruction.com",
    phone: "+1 (555) 567-8901",
    industry: "Construction",
    revenue_range: "$50M+",
    employee_count: 220,
    intent_score: 95,
    intent_type: "real_estate",
    location: "Seattle, WA",
    website: "https://pacificconstruction.com",
    linkedin_url: "https://linkedin.com/company/pacific-construction",
    status: "hot",
    created_at: "2024-11-04T08:00:00Z",
    loan_amount: "$5M - $10M",
    enrichment_status: "enriched",
    last_activity: "30 minutes ago"
  }
]

export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>(PLACEHOLDER_LEADS)
  const [search, setSearch] = useState('')
  const [intentFilter, setIntentFilter] = useState('')
  const [loanAmountFilter, setLoanAmountFilter] = useState('')
  const [industryFilter, setIndustryFilter] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    filterLeads()
  }, [search, intentFilter, loanAmountFilter, industryFilter])

  const filterLeads = () => {
    let filtered = [...PLACEHOLDER_LEADS]
    
    if (search) {
      filtered = filtered.filter(lead => 
        lead.company_name.toLowerCase().includes(search.toLowerCase()) ||
        lead.industry?.toLowerCase().includes(search.toLowerCase()) ||
        lead.contact_name?.toLowerCase().includes(search.toLowerCase())
      )
    }
    
    if (intentFilter) {
      filtered = filtered.filter(lead => lead.intent_type === intentFilter)
    }
    
    if (industryFilter) {
      filtered = filtered.filter(lead => lead.industry === industryFilter)
    }
    
    if (loanAmountFilter) {
      filtered = filtered.filter(lead => lead.loan_amount === loanAmountFilter)
    }
    
    setLeads(filtered)
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-neon-green'
    if (score >= 60) return 'text-neon-blue'
    if (score >= 40) return 'text-gold'
    return 'text-gray-400'
  }

  const getScoreBadge = (score: number) => {
    if (score >= 80) return { label: 'HOT', color: 'bg-neon-green/20 text-neon-green border-neon-green' }
    if (score >= 60) return { label: 'WARM', color: 'bg-neon-blue/20 text-neon-blue border-neon-blue' }
    return { label: 'COLD', color: 'bg-gray-500/20 text-gray-400 border-gray-500' }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-charcoal via-charcoal-light to-charcoal">
      <Navbar />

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
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="relative md:col-span-2">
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
                <option value="real_estate">Real Estate</option>
                <option value="working_capital">Working Capital</option>
                <option value="investment">Investments</option>
                <option value="merchant_services">Merchant Services</option>
              </select>
            </div>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <select
                value={loanAmountFilter}
                onChange={(e) => setLoanAmountFilter(e.target.value)}
                className="w-full bg-charcoal-light border border-gold/20 rounded-lg pl-10 pr-4 py-3 text-white focus:outline-none focus:border-gold transition appearance-none"
              >
                <option value="">All Loan Amounts</option>
                <option value="$250K - $500K">$250K - $500K</option>
                <option value="$500K - $1M">$500K - $1M</option>
                <option value="$1M - $2M">$1M - $2M</option>
                <option value="$2M - $5M">$2M - $5M</option>
                <option value="$5M - $10M">$5M - $10M</option>
              </select>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-4 mt-4">
            <div className="relative">
              <Building2 className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <select
                value={industryFilter}
                onChange={(e) => setIndustryFilter(e.target.value)}
                className="w-full bg-charcoal-light border border-gold/20 rounded-lg pl-10 pr-4 py-3 text-white focus:outline-none focus:border-gold transition appearance-none"
              >
                <option value="">All Industries</option>
                <option value="Technology">Technology</option>
                <option value="Real Estate">Real Estate</option>
                <option value="Manufacturing">Manufacturing</option>
                <option value="Healthcare">Healthcare</option>
                <option value="Retail">Retail</option>
                <option value="Construction">Construction</option>
              </select>
            </div>
            <div className="flex items-center justify-end">
              <button 
                onClick={() => {
                  setSearch('')
                  setIntentFilter('')
                  setLoanAmountFilter('')
                  setIndustryFilter('')
                }}
                className="text-gold hover:text-gold-light transition text-sm font-semibold"
              >
                Clear All Filters
              </button>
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
            {leads.map((lead) => {
              const scoreBadge = getScoreBadge(lead.intent_score)
              return (
                <div 
                  key={lead.id}
                  className="bg-charcoal border border-gold/20 rounded-xl p-6 hover:border-gold transition"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <h3 className="text-xl font-bold text-white">{lead.company_name}</h3>
                        <span className={`px-3 py-1 rounded-full border text-xs font-bold ${scoreBadge.color}`}>
                          {scoreBadge.label}
                        </span>
                        <span className={`text-2xl font-bold ${getScoreColor(lead.intent_score)}`}>
                          {lead.intent_score}
                        </span>
                        {lead.enrichment_status === 'enriched' && (
                          <div className="flex items-center text-neon-blue text-xs">
                            <Sparkles className="h-3 w-3 mr-1" />
                            AI Enriched
                          </div>
                        )}
                        {lead.enrichment_status === 'pending' && (
                          <div className="flex items-center text-gold text-xs">
                            <Zap className="h-3 w-3 mr-1" />
                            Enriching...
                          </div>
                        )}
                      </div>
                      
                      <div className="grid md:grid-cols-3 gap-3 mb-4">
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
                        {lead.loan_amount && (
                          <div className="text-gray-400 text-sm">
                            <span className="text-gray-500">Loan Need:</span> {lead.loan_amount}
                          </div>
                        )}
                        {lead.last_activity && (
                          <div className="text-gray-400 text-sm">
                            <span className="text-gray-500">Activity:</span> {lead.last_activity}
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        {lead.intent_type && (
                          <div className="inline-block bg-neon-blue/20 text-neon-blue px-3 py-1 rounded text-xs font-semibold">
                            {lead.intent_type.replace('_', ' ').toUpperCase()}
                          </div>
                        )}
                        {lead.email && (
                          <div className="text-gray-500 text-xs">{lead.email}</div>
                        )}
                        {lead.phone && (
                          <div className="text-gray-500 text-xs">{lead.phone}</div>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-col space-y-2 ml-4">
                      {lead.website && (
                        <a 
                          href={lead.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gold hover:text-gold-light transition"
                          title="Visit Website"
                        >
                          <ExternalLink className="h-5 w-5" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Auto-Outreach Actions */}
                  <div className="border-t border-gold/10 pt-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button 
                        className="bg-neon-green/20 text-neon-green hover:bg-neon-green hover:text-charcoal px-4 py-2 rounded-lg font-semibold text-sm transition flex items-center gap-2"
                        title="AI Call with ElevenLabs"
                      >
                        <Phone className="h-4 w-4" />
                        AI Call
                      </button>
                      <button 
                        className="bg-neon-blue/20 text-neon-blue hover:bg-neon-blue hover:text-charcoal px-4 py-2 rounded-lg font-semibold text-sm transition flex items-center gap-2"
                        title="Send Email"
                      >
                        <Mail className="h-4 w-4" />
                        Email
                      </button>
                      <button 
                        className="bg-gold/20 text-gold hover:bg-gold hover:text-charcoal px-4 py-2 rounded-lg font-semibold text-sm transition flex items-center gap-2"
                        title="Send SMS via Twilio"
                      >
                        <MessageSquare className="h-4 w-4" />
                        SMS
                      </button>
                      {lead.enrichment_status !== 'enriched' && (
                        <button 
                          className="bg-purple-500/20 text-purple-400 hover:bg-purple-500 hover:text-white px-4 py-2 rounded-lg font-semibold text-sm transition flex items-center gap-2"
                          title="Enrich with Claude AI"
                        >
                          <Sparkles className="h-4 w-4" />
                          Enrich
                        </button>
                      )}
                    </div>
                    <Link 
                      href="/clients"
                      className="bg-gold hover:bg-gold-dark text-charcoal px-6 py-2 rounded-lg font-semibold text-sm transition"
                    >
                      Convert to Client
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
