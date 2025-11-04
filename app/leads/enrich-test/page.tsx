'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function EnrichTestPage() {
  const [leadId, setLeadId] = useState('1')
  const [result, setResult] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  const enrichLead = async () => {
    setLoading(true)
    try {
      const response = await fetch('/api/leads/enrich', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lead_id: parseInt(leadId) })
      })
      const data = await response.json()
      setResult(data)
    } catch (error) {
      console.error('Enrichment error:', error)
      setResult({ error: 'Failed to enrich lead' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-charcoal via-charcoal-light to-charcoal p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <Link href="/leads" className="text-gold hover:text-neon-blue transition">
            ← Back to Leads
          </Link>
        </div>

        <div className="bg-charcoal-light border border-neon-blue/30 rounded-lg p-6 mb-6">
          <h1 className="text-3xl font-bold text-gradient-gold mb-2">
            🔬 Intent Enrichment Test Lab
          </h1>
          <p className="text-gray-400">
            Test the AI-powered intent analysis system
          </p>
        </div>

        <div className="bg-charcoal-light border border-gold/30 rounded-lg p-6 mb-6">
          <h2 className="text-xl font-bold text-gold mb-4">Enrich a Lead</h2>
          
          <div className="flex gap-4 mb-4">
            <input
              type="number"
              value={leadId}
              onChange={(e) => setLeadId(e.target.value)}
              placeholder="Lead ID"
              className="flex-1 bg-charcoal border border-gray-600 text-white px-4 py-2 rounded-lg focus:border-neon-blue focus:outline-none"
            />
            <button
              onClick={enrichLead}
              disabled={loading}
              className="bg-gradient-to-r from-gold to-neon-blue text-charcoal px-8 py-2 rounded-lg font-bold hover:shadow-neon transition disabled:opacity-50"
            >
              {loading ? 'Enriching...' : 'Enrich Lead'}
            </button>
          </div>

          <p className="text-sm text-gray-400">
            Try Lead IDs: 1, 2, 3, 4, or 5 (from your sample data)
          </p>
        </div>

        {result && (
          <div className="bg-charcoal-light border border-neon-green/30 rounded-lg p-6">
            <h2 className="text-xl font-bold text-neon-green mb-4">
              ✅ Enrichment Results
            </h2>

            {result.error ? (
              <div className="text-red-400">{result.error}</div>
            ) : (
              <div className="space-y-6">
                {/* Intent Score */}
                <div>
                  <h3 className="text-lg font-bold text-gold mb-2">Intent Score</h3>
                  <div className="text-5xl font-bold text-neon-green">
                    {result.intent_score}/100
                  </div>
                </div>

                {/* AI Summary */}
                {result.enriched_data?.ai_summary && (
                  <div>
                    <h3 className="text-lg font-bold text-gold mb-2">AI Analysis Summary</h3>
                    <p className="text-gray-300 bg-charcoal p-4 rounded-lg">
                      {result.enriched_data.ai_summary}
                    </p>
                  </div>
                )}

                {/* Intent Signals */}
                {result.enriched_data?.intent_signals && (
                  <div>
                    <h3 className="text-lg font-bold text-gold mb-2">Intent Signals Detected</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {Object.entries(result.enriched_data.intent_signals).map(([key, value]: [string, any]) => (
                        <div key={key} className="bg-charcoal p-4 rounded-lg border border-gray-700">
                          <div className="flex justify-between items-start mb-2">
                            <h4 className="font-bold text-neon-blue capitalize">
                              {key.replace(/_/g, ' ')}
                            </h4>
                            <span className={`text-lg font-bold ${
                              value.score >= 25 ? 'text-neon-green' :
                              value.score >= 15 ? 'text-gold' : 'text-gray-400'
                            }`}>
                              {value.score}pts
                            </span>
                          </div>
                          <p className="text-sm text-gray-400">{value.reasoning}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Company Intelligence */}
                {result.enriched_data?.company_intelligence && (
                  <div>
                    <h3 className="text-lg font-bold text-gold mb-2">Company Intelligence</h3>
                    <div className="bg-charcoal p-4 rounded-lg">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        {Object.entries(result.enriched_data.company_intelligence).map(([key, value]: [string, any]) => (
                          <div key={key}>
                            <span className="text-gray-400 capitalize">{key.replace(/_/g, ' ')}:</span>{' '}
                            <span className="text-white font-medium">
                              {typeof value === 'object' ? JSON.stringify(value) : value}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Recommended Products */}
                {result.enriched_data?.ai_summary && (
                  <div>
                    <h3 className="text-lg font-bold text-gold mb-2">Recommended Products</h3>
                    <div className="flex flex-wrap gap-2">
                      {['Working Capital', 'Equipment Financing', 'Commercial Loan'].map(product => (
                        <span key={product} className="bg-gold/20 text-gold px-4 py-2 rounded-full text-sm">
                          {product}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Raw Data */}
                <details className="bg-charcoal p-4 rounded-lg">
                  <summary className="cursor-pointer text-gray-400 hover:text-white">
                    View Raw JSON Data
                  </summary>
                  <pre className="mt-4 text-xs text-gray-300 overflow-auto">
                    {JSON.stringify(result, null, 2)}
                  </pre>
                </details>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
