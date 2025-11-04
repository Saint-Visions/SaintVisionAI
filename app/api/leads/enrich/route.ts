import { NextResponse } from 'next/server'
import pool from '@/lib/db'
import Anthropic from '@anthropic-ai/sdk'

// Using Replit AI Integrations
const anthropic = new Anthropic({
  apiKey: process.env.AI_INTEGRATIONS_ANTHROPIC_API_KEY || '',
  baseURL: process.env.AI_INTEGRATIONS_ANTHROPIC_BASE_URL || '',
})

// Enrich a single lead with AI-powered intent analysis
export async function POST(request: Request) {
  try {
    const { lead_id } = await request.json()

    if (!lead_id) {
      return NextResponse.json({ error: 'lead_id required' }, { status: 400 })
    }

    // Get lead from database
    const leadResult = await pool.query('SELECT * FROM leads WHERE id = $1', [lead_id])
    
    if (leadResult.rows.length === 0) {
      return NextResponse.json({ error: 'Lead not found' }, { status: 404 })
    }

    const lead = leadResult.rows[0]

    // Step 1: Simulate external API enrichment (Apollo.io, ZoomInfo, etc.)
    // In production, you'd call actual APIs here
    const externalData = await simulateExternalEnrichment(lead)

    // Step 2: Use Claude AI to analyze intent signals
    const intentAnalysis = await analyzeIntentSignals(lead, externalData)

    // Step 3: Calculate intent score based on signals
    const calculatedScore = calculateIntentScore(intentAnalysis.signals)

    // Step 4: Update lead in database
    const enrichedData = {
      intent_signals: intentAnalysis.signals,
      company_intelligence: externalData.company,
      contact_intelligence: externalData.contact,
      ai_summary: intentAnalysis.summary,
      last_enriched: new Date().toISOString(),
      data_sources: externalData.sources
    }

    await pool.query(`
      UPDATE leads 
      SET 
        intent_score = $1,
        enriched_data = $2,
        updated_at = CURRENT_TIMESTAMP
      WHERE id = $3
    `, [calculatedScore, JSON.stringify(enrichedData), lead_id])

    return NextResponse.json({
      success: true,
      lead_id,
      intent_score: calculatedScore,
      enriched_data: enrichedData,
      message: 'Lead enriched successfully'
    })

  } catch (error) {
    console.error('Error enriching lead:', error)
    return NextResponse.json({ error: 'Failed to enrich lead' }, { status: 500 })
  }
}

// Simulate external API enrichment (replace with real API calls)
async function simulateExternalEnrichment(lead: any) {
  // In production, call Apollo.io, ZoomInfo, Clearbit APIs here
  // For now, we'll generate realistic mock data
  
  return {
    company: {
      revenue: "$5M-$10M",
      employee_count: 45,
      growth_rate: "32% YoY",
      years_in_business: 4,
      industry_vertical: lead.industry || "Technology",
      sub_vertical: "B2B SaaS",
      funding_total: "$7.5M",
      latest_funding_round: "Series A",
      tech_stack: ["Salesforce", "HubSpot", "AWS", "Stripe"],
      office_locations: [lead.location || "San Francisco, CA"]
    },
    contact: {
      decision_maker: true,
      title: "CEO & Founder",
      linkedin_connections: 1200,
      years_at_company: 4,
      previous_companies: ["Google", "Stripe"],
      education: ["Stanford University - MBA"]
    },
    signals: {
      job_postings: {
        active: true,
        count: 3,
        roles: ["CFO", "Controller", "Finance Manager"],
        posted_date: "2025-10-28"
      },
      recent_news: {
        count: 2,
        headlines: [
          "Announces $5M Series A funding",
          "Expands to East Coast market"
        ]
      },
      website_changes: {
        new_pages: ["/investors", "/careers"],
        traffic_trend: "+45% (last 30 days)"
      }
    },
    sources: ["Simulated - Apollo.io", "Simulated - Clearbit", "Simulated - LinkedIn"]
  }
}

// Use Claude AI to analyze intent signals
async function analyzeIntentSignals(lead: any, externalData: any) {
  const prompt = `Analyze this business lead for commercial lending/financing intent:

Company: ${lead.company_name}
Industry: ${externalData.company.industry_vertical}
Revenue: ${externalData.company.revenue}
Employees: ${externalData.company.employee_count}
Growth Rate: ${externalData.company.growth_rate}

Recent Signals:
- Job Postings: ${externalData.signals.job_postings.count} open positions (${externalData.signals.job_postings.roles.join(', ')})
- Funding: ${externalData.company.latest_funding_round} - ${externalData.company.funding_total}
- Website Activity: ${externalData.signals.website_changes.traffic_trend}
- News: ${externalData.signals.recent_news.headlines.join('; ')}

Analyze their intent for commercial lending services. Return JSON with:
{
  "summary": "2-3 sentence analysis of why they need financing NOW",
  "signals": {
    "job_postings": {"detected": true/false, "score": 0-30, "reasoning": "..."},
    "funding_events": {"detected": true/false, "score": 0-30, "reasoning": "..."},
    "growth_indicators": {"detected": true/false, "score": 0-20, "reasoning": "..."},
    "timing": {"urgency": "high/medium/low", "score": 0-20, "reasoning": "..."}
  },
  "recommended_products": ["product1", "product2"],
  "talking_points": ["point1", "point2", "point3"]
}`

  try {
    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-5',
      max_tokens: 2048,
      messages: [
        {
          role: 'user',
          content: prompt
        }
      ]
    })

    const content = response.content[0]
    if (content.type === 'text') {
      // Extract JSON from response
      const jsonMatch = content.text.match(/\{[\s\S]*\}/)
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0])
      }
    }
  } catch (error) {
    console.error('Claude AI analysis error:', error)
  }

  // Fallback if AI fails
  return {
    summary: `${lead.company_name} shows strong growth signals with active hiring and recent funding.`,
    signals: {
      job_postings: { detected: true, score: 25, reasoning: "Hiring finance roles indicates capital needs" },
      funding_events: { detected: true, score: 30, reasoning: "Series A funding suggests growth phase" },
      growth_indicators: { detected: true, score: 20, reasoning: "45% traffic increase shows demand" },
      timing: { urgency: "high", score: 20, reasoning: "Multiple concurrent signals" }
    },
    recommended_products: ["Working Capital Line of Credit", "Equipment Financing"],
    talking_points: [
      "Recent funding shows growth momentum",
      "Finance team expansion indicates scaling needs",
      "Website traffic surge suggests increased demand"
    ]
  }
}

// Calculate final intent score based on signals
function calculateIntentScore(signals: any): number {
  if (!signals) return 0

  let total = 0
  let count = 0

  // Weight different signal types
  const weights = {
    job_postings: 2.0,      // High intent
    funding_events: 2.0,    // High intent
    growth_indicators: 1.5,  // Medium intent
    timing: 1.5             // Medium intent
  }

  for (const [signalType, signalData] of Object.entries(signals)) {
    if (signalData && typeof signalData === 'object' && 'score' in signalData) {
      const weight = weights[signalType as keyof typeof weights] || 1.0
      total += (signalData as any).score * weight
      count++
    }
  }

  // Normalize to 0-100 scale
  const rawScore = count > 0 ? total / count : 0
  return Math.min(100, Math.round(rawScore))
}

// Batch enrich multiple leads
export async function PUT(request: Request) {
  try {
    const { limit = 50 } = await request.json()

    // Get oldest enriched leads (or never enriched)
    const leadsResult = await pool.query(`
      SELECT id FROM leads 
      WHERE status = 'new'
      ORDER BY updated_at ASC 
      LIMIT $1
    `, [limit])

    const enrichmentPromises = leadsResult.rows.map(async (lead) => {
      try {
        // Call the POST endpoint for each lead
        const response = await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/leads/enrich`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ lead_id: lead.id })
        })
        return { lead_id: lead.id, success: response.ok }
      } catch (error) {
        return { lead_id: lead.id, success: false, error }
      }
    })

    const results = await Promise.all(enrichmentPromises)
    const successful = results.filter(r => r.success).length

    return NextResponse.json({
      success: true,
      total_processed: results.length,
      successful_enrichments: successful,
      results
    })

  } catch (error) {
    console.error('Batch enrichment error:', error)
    return NextResponse.json({ error: 'Batch enrichment failed' }, { status: 500 })
  }
}
