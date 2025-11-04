'use client'

import { useState, useEffect } from 'react'
import { Search, Filter, Phone, Mail, MessageSquare, Clock } from 'lucide-react'
import Navbar from '@/components/Navbar'

interface Communication {
  id: number
  client_id: number | null
  lead_id: number | null
  deal_id: number | null
  communication_type: string
  direction: string
  subject: string | null
  body: string | null
  from_address: string | null
  to_address: string | null
  status: string
  ai_generated: boolean
  created_at: string
}

const COMMUNICATION_TYPES = ['email', 'sms', 'call', 'voicemail', 'chat']
const DIRECTIONS = ['inbound', 'outbound']

export default function CommunicationsPage() {
  const [communications, setCommunications] = useState<Communication[]>([])
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('')
  const [directionFilter, setDirectionFilter] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchCommunications()
  }, [search, typeFilter, directionFilter])

  const fetchCommunications = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (search) params.append('search', search)
      if (typeFilter) params.append('type', typeFilter)
      if (directionFilter) params.append('direction', directionFilter)
      
      const response = await fetch(`/api/communications?${params}`)
      if (response.ok) {
        const data = await response.json()
        setCommunications(data)
      }
    } catch (error) {
      console.error('Error fetching communications:', error)
    } finally {
      setLoading(false)
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'email':
        return <Mail className="h-5 w-5 text-neon-blue" />
      case 'sms':
        return <MessageSquare className="h-5 w-5 text-neon-green" />
      case 'call':
      case 'voicemail':
        return <Phone className="h-5 w-5 text-gold" />
      default:
        return <MessageSquare className="h-5 w-5 text-gray-400" />
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'email': return 'bg-neon-blue/20 text-neon-blue'
      case 'sms': return 'bg-neon-green/20 text-neon-green'
      case 'call': return 'bg-gold/20 text-gold'
      case 'voicemail': return 'bg-orange-500/20 text-orange-500'
      default: return 'bg-gray-600/20 text-gray-400'
    }
  }

  const getDirectionIndicator = (direction: string) => {
    return direction === 'inbound' ? '↓' : '↑'
  }

  const formatTime = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    const hours = Math.floor(diff / (1000 * 60 * 60))
    const days = Math.floor(hours / 24)

    if (days > 7) {
      return date.toLocaleDateString()
    } else if (days > 0) {
      return `${days}d ago`
    } else if (hours > 0) {
      return `${hours}h ago`
    } else {
      const minutes = Math.floor(diff / (1000 * 60))
      return `${minutes}m ago`
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-charcoal via-charcoal-light to-charcoal">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-charcoal-light to-charcoal border border-gold/30 rounded-2xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-white mb-4">
            <span className="text-gold">Communication</span> Hub
          </h2>
          <p className="text-gray-300 text-lg mb-6">
            Track all interactions with leads and clients. Calls, emails, SMS, and AI-generated messages.
          </p>
          <div className="flex items-center space-x-6 text-sm">
            <div className="flex items-center text-gray-300">
              <MessageSquare className="h-4 w-4 text-gold mr-2" />
              {communications.length} Total Interactions
            </div>
            <div className="flex items-center text-gray-300">
              <Phone className="h-4 w-4 text-gold mr-2" />
              {communications.filter(c => c.communication_type === 'call').length} Calls
            </div>
            <div className="flex items-center text-gray-300">
              <Mail className="h-4 w-4 text-gold mr-2" />
              {communications.filter(c => c.communication_type === 'email').length} Emails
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
                placeholder="Search communications..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-charcoal-light border border-gold/20 rounded-lg pl-10 pr-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-gold transition"
              />
            </div>
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="w-full bg-charcoal-light border border-gold/20 rounded-lg pl-10 pr-4 py-3 text-white focus:outline-none focus:border-gold transition appearance-none"
              >
                <option value="">All Types</option>
                {COMMUNICATION_TYPES.map(type => (
                  <option key={type} value={type}>
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </option>
                ))}
              </select>
            </div>
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <select
                value={directionFilter}
                onChange={(e) => setDirectionFilter(e.target.value)}
                className="w-full bg-charcoal-light border border-gold/20 rounded-lg pl-10 pr-4 py-3 text-white focus:outline-none focus:border-gold transition appearance-none"
              >
                <option value="">All Directions</option>
                <option value="inbound">Inbound</option>
                <option value="outbound">Outbound</option>
              </select>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
          {COMMUNICATION_TYPES.map(type => (
            <div key={type} className="bg-charcoal border border-gold/20 rounded-lg p-4">
              <p className="text-gray-400 text-xs mb-1 uppercase">{type}</p>
              <p className="text-xl font-bold text-white">
                {communications.filter(c => c.communication_type === type).length}
              </p>
            </div>
          ))}
        </div>

        {/* Communications Timeline */}
        {loading ? (
          <div className="text-center py-12">
            <div className="text-gold text-xl">Loading communications...</div>
          </div>
        ) : communications.length === 0 ? (
          <div className="bg-charcoal border border-gold/20 rounded-xl p-12 text-center">
            <MessageSquare className="h-16 w-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">No communications found</h3>
            <p className="text-gray-400">Communication history will appear here</p>
          </div>
        ) : (
          <div className="space-y-4">
            {communications.map((comm) => (
              <div 
                key={comm.id}
                className={`bg-charcoal border rounded-xl p-6 hover:border-gold transition ${
                  comm.direction === 'inbound' ? 'border-neon-blue/20' : 'border-gold/20'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start flex-1">
                    <div className="mr-4 mt-1">
                      {getTypeIcon(comm.communication_type)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center mb-2">
                        <span className="text-2xl mr-2">
                          {getDirectionIndicator(comm.direction)}
                        </span>
                        <span className={`px-3 py-1 rounded text-xs font-semibold mr-3 ${getTypeColor(comm.communication_type)}`}>
                          {comm.communication_type.toUpperCase()}
                        </span>
                        {comm.subject && (
                          <h3 className="text-lg font-bold text-white">{comm.subject}</h3>
                        )}
                        {comm.ai_generated && (
                          <span className="ml-3 px-2 py-1 bg-purple-500/20 text-purple-400 rounded text-xs font-semibold">
                            AI
                          </span>
                        )}
                      </div>
                      
                      <div className="grid md:grid-cols-3 gap-3 mb-3">
                        {comm.from_address && (
                          <div className="text-gray-400 text-sm">
                            <span className="text-gray-500">From:</span> {comm.from_address}
                          </div>
                        )}
                        {comm.to_address && (
                          <div className="text-gray-400 text-sm">
                            <span className="text-gray-500">To:</span> {comm.to_address}
                          </div>
                        )}
                        <div className="flex items-center text-gray-400 text-sm">
                          <Clock className="h-3 w-3 mr-1 text-gold" />
                          {formatTime(comm.created_at)}
                        </div>
                      </div>

                      {comm.body && (
                        <p className="text-gray-300 text-sm bg-charcoal-light rounded-lg p-4 mt-3">
                          {comm.body.length > 200 ? comm.body.substring(0, 200) + '...' : comm.body}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col space-y-2 ml-4">
                    <button className="bg-gold/20 hover:bg-gold/30 text-gold px-4 py-2 rounded-lg font-semibold text-sm transition">
                      View Full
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
