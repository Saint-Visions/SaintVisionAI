'use client'

import { useState, useEffect } from 'react'
import { Search, Filter, User, Phone, Mail, Building2, Calendar, TrendingUp, DollarSign } from 'lucide-react'
import Navbar from '@/components/Navbar'

interface Client {
  id: number
  first_name: string
  last_name: string
  email: string
  phone: string | null
  company_name: string | null
  company_type: string | null
  industry: string | null
  status: string
  source: string | null
  assigned_to: string | null
  created_at: string
  updated_at: string
}

export default function ClientsPage() {
  const [clients, setClients] = useState<Client[]>([])
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchClients()
  }, [search, statusFilter])

  const fetchClients = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (search) params.append('search', search)
      if (statusFilter) params.append('status', statusFilter)
      
      const response = await fetch(`/api/clients?${params}`)
      const data = await response.json()
      setClients(data)
    } catch (error) {
      console.error('Error fetching clients:', error)
    } finally {
      setLoading(false)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-neon-green/20 text-neon-green'
      case 'pending': return 'bg-gold/20 text-gold'
      case 'inactive': return 'bg-gray-600/20 text-gray-400'
      default: return 'bg-neon-blue/20 text-neon-blue'
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-charcoal via-charcoal-light to-charcoal">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-charcoal-light to-charcoal border border-gold/30 rounded-2xl p-8 mb-8 glow-gold">
          <h2 className="text-3xl font-bold text-white mb-4">
            <span className="text-gold">Client</span> Relationship Management
          </h2>
          <p className="text-gray-300 text-lg mb-6">
            Manage active clients, track applications, monitor deals, and maintain relationships.
          </p>
          <div className="grid md:grid-cols-3 gap-4 text-sm">
            <div className="flex items-center text-gray-300">
              <User className="h-4 w-4 text-gold mr-2" />
              Complete Client Profiles
            </div>
            <div className="flex items-center text-gray-300">
              <TrendingUp className="h-4 w-4 text-gold mr-2" />
              Application Tracking
            </div>
            <div className="flex items-center text-gray-300">
              <DollarSign className="h-4 w-4 text-gold mr-2" />
              Deal Management
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-charcoal border border-gold/20 rounded-xl p-6 mb-6">
          <div className="grid md:grid-cols-3 gap-4">
            <div className="relative col-span-2">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search clients by name, email, company..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-charcoal-light border border-gold/20 rounded-lg pl-10 pr-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-gold transition"
              />
            </div>
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full bg-charcoal-light border border-gold/20 rounded-lg pl-10 pr-4 py-3 text-white focus:outline-none focus:border-gold transition appearance-none"
              >
                <option value="">All Statuses</option>
                <option value="active">Active</option>
                <option value="pending">Pending</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-charcoal border border-gold/20 rounded-lg p-4">
            <p className="text-gray-400 text-sm mb-1">Total Clients</p>
            <p className="text-2xl font-bold text-white">{clients.length}</p>
          </div>
          <div className="bg-charcoal border border-neon-green/20 rounded-lg p-4">
            <p className="text-gray-400 text-sm mb-1">Active</p>
            <p className="text-2xl font-bold text-neon-green">
              {clients.filter(c => c.status === 'active').length}
            </p>
          </div>
          <div className="bg-charcoal border border-gold/20 rounded-lg p-4">
            <p className="text-gray-400 text-sm mb-1">Pending</p>
            <p className="text-2xl font-bold text-gold">
              {clients.filter(c => c.status === 'pending').length}
            </p>
          </div>
          <div className="bg-charcoal border border-gray-600/20 rounded-lg p-4">
            <p className="text-gray-400 text-sm mb-1">New This Week</p>
            <p className="text-2xl font-bold text-white">0</p>
          </div>
        </div>

        {/* Clients Grid */}
        {loading ? (
          <div className="text-center py-12">
            <div className="text-gold text-xl">Loading clients...</div>
          </div>
        ) : clients.length === 0 ? (
          <div className="bg-charcoal border border-gold/20 rounded-xl p-12 text-center">
            <User className="h-16 w-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">No clients found</h3>
            <p className="text-gray-400 mb-4">Convert leads to clients to get started</p>
            <Link 
              href="/leads"
              className="inline-block bg-gold hover:bg-gold-dark text-charcoal px-6 py-3 rounded-lg font-semibold transition"
            >
              Browse Leads
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {clients.map((client) => (
              <div 
                key={client.id}
                className="bg-charcoal border border-gold/20 rounded-xl p-6 hover:border-gold transition"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center mb-3">
                      <div className="bg-gold/20 rounded-full p-2 mr-3">
                        <User className="h-5 w-5 text-gold" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white">
                          {client.first_name} {client.last_name}
                        </h3>
                        {client.company_name && (
                          <p className="text-gray-400 text-sm flex items-center">
                            <Building2 className="h-3 w-3 mr-1" />
                            {client.company_name}
                          </p>
                        )}
                      </div>
                      <span className={`ml-4 px-3 py-1 rounded text-xs font-semibold ${getStatusColor(client.status)}`}>
                        {client.status.toUpperCase()}
                      </span>
                    </div>
                    
                    <div className="grid md:grid-cols-3 gap-3 mb-4">
                      {client.email && (
                        <div className="flex items-center text-gray-400 text-sm">
                          <Mail className="h-3 w-3 mr-2 text-gold" />
                          {client.email}
                        </div>
                      )}
                      {client.phone && (
                        <div className="flex items-center text-gray-400 text-sm">
                          <Phone className="h-3 w-3 mr-2 text-gold" />
                          {client.phone}
                        </div>
                      )}
                      {client.industry && (
                        <div className="text-gray-400 text-sm">
                          <span className="text-gray-500">Industry:</span> {client.industry}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center text-xs text-gray-500">
                      <Calendar className="h-3 w-3 mr-1" />
                      Client since {new Date(client.created_at).toLocaleDateString()}
                      {client.source && (
                        <span className="ml-4">
                          Source: <span className="text-neon-blue">{client.source}</span>
                        </span>
                      )}
                      {client.assigned_to && (
                        <span className="ml-4">
                          Agent: <span className="text-gold">{client.assigned_to}</span>
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col space-y-2 ml-4">
                    <button className="bg-gold hover:bg-gold-dark text-charcoal px-4 py-2 rounded-lg font-semibold text-sm transition">
                      View Details
                    </button>
                    <button className="bg-neon-blue/20 hover:bg-neon-blue/30 text-neon-blue px-4 py-2 rounded-lg font-semibold text-sm transition">
                      Message Client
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
