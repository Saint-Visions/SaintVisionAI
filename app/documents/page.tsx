'use client'

import { useState, useEffect } from 'react'
import { Search, Filter, FileText, Download, CheckCircle, Clock, XCircle, User, Calendar } from 'lucide-react'
import Navbar from '@/components/Navbar'

interface Document {
  id: number
  client_id: number | null
  deal_id: number | null
  application_id: number | null
  document_type: string
  file_name: string
  file_path: string
  file_size: number | null
  mime_type: string | null
  uploaded_by: string | null
  uploaded_at: string
  status: string
}

const DOCUMENT_TYPES = [
  'tax_return',
  'bank_statement',
  'financial_statement',
  'business_plan',
  'articles_of_incorporation',
  'operating_agreement',
  'credit_report',
  'property_appraisal',
  'title_report',
  'contract',
  'invoice',
  'other'
]

export default function DocumentsPage() {
  const [documents, setDocuments] = useState<Document[]>([])
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDocuments()
  }, [search, typeFilter, statusFilter])

  const fetchDocuments = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (search) params.append('search', search)
      if (typeFilter) params.append('document_type', typeFilter)
      if (statusFilter) params.append('status', statusFilter)
      
      const response = await fetch(`/api/documents?${params}`)
      if (response.ok) {
        const data = await response.json()
        setDocuments(data)
      }
    } catch (error) {
      console.error('Error fetching documents:', error)
    } finally {
      setLoading(false)
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="h-5 w-5 text-neon-green" />
      case 'pending':
        return <Clock className="h-5 w-5 text-gold" />
      case 'rejected':
        return <XCircle className="h-5 w-5 text-red-500" />
      default:
        return <FileText className="h-5 w-5 text-gray-400" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-neon-green/20 text-neon-green'
      case 'pending': return 'bg-gold/20 text-gold'
      case 'rejected': return 'bg-red-500/20 text-red-500'
      default: return 'bg-gray-600/20 text-gray-400'
    }
  }

  const formatFileSize = (bytes: number | null) => {
    if (!bytes) return 'Unknown'
    if (bytes < 1024) return bytes + ' B'
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-charcoal via-charcoal-light to-charcoal">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-charcoal-light to-charcoal border border-neon-blue/30 rounded-2xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-white mb-4">
            <span className="text-neon-blue">Document</span> Center
          </h2>
          <p className="text-gray-300 text-lg mb-6">
            Track all client documents, review uploads, and manage application paperwork.
          </p>
          <div className="flex items-center space-x-6 text-sm">
            <div className="flex items-center text-gray-300">
              <FileText className="h-4 w-4 text-neon-blue mr-2" />
              {documents.length} Total Documents
            </div>
            <div className="flex items-center text-gray-300">
              <CheckCircle className="h-4 w-4 text-neon-green mr-2" />
              {documents.filter(d => d.status === 'approved').length} Approved
            </div>
            <div className="flex items-center text-gray-300">
              <Clock className="h-4 w-4 text-gold mr-2" />
              {documents.filter(d => d.status === 'pending').length} Pending Review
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
                placeholder="Search documents..."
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
                <option value="">All Document Types</option>
                {DOCUMENT_TYPES.map(type => (
                  <option key={type} value={type}>
                    {type.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                  </option>
                ))}
              </select>
            </div>
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full bg-charcoal-light border border-gold/20 rounded-lg pl-10 pr-4 py-3 text-white focus:outline-none focus:border-gold transition appearance-none"
              >
                <option value="">All Statuses</option>
                <option value="pending">Pending Review</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-charcoal border border-gold/20 rounded-lg p-4">
            <p className="text-gray-400 text-sm mb-1">Total Documents</p>
            <p className="text-2xl font-bold text-white">{documents.length}</p>
          </div>
          <div className="bg-charcoal border border-neon-green/20 rounded-lg p-4">
            <p className="text-gray-400 text-sm mb-1">Approved</p>
            <p className="text-2xl font-bold text-neon-green">
              {documents.filter(d => d.status === 'approved').length}
            </p>
          </div>
          <div className="bg-charcoal border border-gold/20 rounded-lg p-4">
            <p className="text-gray-400 text-sm mb-1">Pending</p>
            <p className="text-2xl font-bold text-gold">
              {documents.filter(d => d.status === 'pending').length}
            </p>
          </div>
          <div className="bg-charcoal border border-red-500/20 rounded-lg p-4">
            <p className="text-gray-400 text-sm mb-1">Rejected</p>
            <p className="text-2xl font-bold text-red-500">
              {documents.filter(d => d.status === 'rejected').length}
            </p>
          </div>
        </div>

        {/* Documents List */}
        {loading ? (
          <div className="text-center py-12">
            <div className="text-gold text-xl">Loading documents...</div>
          </div>
        ) : documents.length === 0 ? (
          <div className="bg-charcoal border border-gold/20 rounded-xl p-12 text-center">
            <FileText className="h-16 w-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">No documents found</h3>
            <p className="text-gray-400">Documents will appear here as clients upload them</p>
          </div>
        ) : (
          <div className="space-y-4">
            {documents.map((doc) => (
              <div 
                key={doc.id}
                className="bg-charcoal border border-gold/20 rounded-xl p-6 hover:border-gold transition"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start flex-1">
                    <div className="mr-4">
                      {getStatusIcon(doc.status)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center mb-2">
                        <h3 className="text-lg font-bold text-white mr-3">{doc.file_name}</h3>
                        <span className={`px-3 py-1 rounded text-xs font-semibold ${getStatusColor(doc.status)}`}>
                          {doc.status.toUpperCase()}
                        </span>
                      </div>
                      
                      <div className="grid md:grid-cols-4 gap-3 mb-3">
                        <div className="text-gray-400 text-sm">
                          <span className="text-gray-500">Type:</span> {doc.document_type.replace(/_/g, ' ')}
                        </div>
                        <div className="text-gray-400 text-sm">
                          <span className="text-gray-500">Size:</span> {formatFileSize(doc.file_size)}
                        </div>
                        <div className="flex items-center text-gray-400 text-sm">
                          <Calendar className="h-3 w-3 mr-1 text-gold" />
                          {new Date(doc.uploaded_at).toLocaleDateString()}
                        </div>
                        {doc.uploaded_by && (
                          <div className="flex items-center text-gray-400 text-sm">
                            <User className="h-3 w-3 mr-1 text-gold" />
                            {doc.uploaded_by}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col space-y-2 ml-4">
                    <button className="bg-neon-blue/20 hover:bg-neon-blue/30 text-neon-blue px-4 py-2 rounded-lg font-semibold text-sm transition flex items-center">
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </button>
                    {doc.status === 'pending' && (
                      <>
                        <button className="bg-neon-green/20 hover:bg-neon-green/30 text-neon-green px-4 py-2 rounded-lg font-semibold text-sm transition">
                          Approve
                        </button>
                        <button className="bg-red-500/20 hover:bg-red-500/30 text-red-500 px-4 py-2 rounded-lg font-semibold text-sm transition">
                          Reject
                        </button>
                      </>
                    )}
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
