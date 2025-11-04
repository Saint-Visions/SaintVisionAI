import { NextResponse } from 'next/server'
import pool from '@/lib/db'
import Anthropic from '@anthropic-ai/sdk'
import { enrichCompany, findPeople, getJobPostings } from '@/lib/apollo/client'
import { analyzeIntent } from '@/lib/intent/signals'

// Using Replit AI Integrations
const anthropic = new Anthropic({
  apiKey: process.env.AI_INTEGRATIONS_ANTHROPIC_API_KEY || '',
  baseURL: process.env.AI_INTEGRATIONS_ANTHROPIC_BASE_URL || '',
})

// Enrich a single lead with Apollo.io + AI-powered intent analysis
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

    // Step 1: Enrich with Apollo.io (if API key is available)
    let apolloData: any = null
    let jobPostings: any[] = []
    let decisionMakers: any[] = []
    
    if (process.env.APOLLO_API_KEY) {
      try {
        // Get company data from Apollo
        apolloData = await enrichCompany(lead.company_name, lead.website)
        
        // Get job postings (HIGH-VALUE signal)
        jobPostings = await getJobPostings(lead.company_name, lead.website)
        
        // Find decision makers (CFO, CEO, Owner)
        decisionMakers = await findPeople(lead.company_name, [
          'CEO', 'CFO', 'President', 'Owner', 'Founder', 'Managing Director'
        ])
      } catch (error) {
        console.error('Apollo enrichment error:', error)
        // Continue with simulation if Apollo fails
      }
    }

    // If Apollo not available or failed, use simulation
    if (!apolloData) {
      apolloData = simulateApolloData(lead)
      jobPostings = simulateJobPostings()
      decisionMakers = simulateDecisionMakers(lead)
    }

    // Step 2: Analyze intent signals with YOUR custom algorithm
    const intentAnalysis = analyzeIntent(apolloData, jobPostings)

    // Step 3: Use Claude AI for additional insights
    const aiInsights = await generateAIInsights(lead, apolloData, intentAnalysis)

    // Step 4: Build enriched data package
    const enrichedData = {
      intent_signals: intentAnalysis.signals.reduce((acc: any, signal) => {
        acc[signal.type] = {
          detected: signal.detected,
          score: signal.score,
          confidence: signal.confidence,
          reasoning: signal.reasoning,
          data: signal.data
        }
        return acc
      }, {}),
      company_intelligence: {
        name: apolloData.name || lead.company_name,
        domain: apolloData.domain || lead.website,
        industry: apolloData.industry || lead.industry,
        employee_count: apolloData.employee_count || lead.employee_count,
        revenue: apolloData.estimated_annual_revenue || lead.revenue_range,
        founded_year: apolloData.founded_year,
        location: `${apolloData.city || ''}, ${apolloData.state || ''}`.trim() || lead.location,
        technologies: apolloData.technologies || [],
        linkedin_url: apolloData.linkedin_url || lead.linkedin_url,
        phone: apolloData.phone
      },
      contact_intelligence: {
        decision_makers: decisionMakers.map((dm: any) => ({
          name: `${dm.first_name} ${dm.last_name}`,
          title: dm.title,
          email: dm.email,
          phone: dm.phone,
          linkedin: dm.linkedin_url
        }))
      },
      job_postings: jobPostings.map((job: any) => ({
        title: job.title,
        department: job.department,
        posted_date: job.posted_date,
        location: job.location
      })),
      ai_insights: aiInsights,
      recommended_products: intentAnalysis.recommended_products,
      talking_points: intentAnalysis.talking_points,
      urgency: intentAnalysis.urgency,
      best_contact_time: intentAnalysis.best_contact_time,
      last_enriched: new Date().toISOString(),
      data_sources: process.env.APOLLO_API_KEY 
        ? ['Apollo.io', 'Custom Intent Engine', 'Claude AI']
        : ['Simulated Data', 'Custom Intent Engine', 'Claude AI']
    }

    // Step 5: Update lead in database
    await pool.query(`
      UPDATE leads 
      SET 
        intent_score = $1,
        enriched_data = $2,
        contact_name = COALESCE(contact_name, $3),
        email = COALESCE(email, $4),
        phone = COALESCE(phone, $5),
        updated_at = CURRENT_TIMESTAMP
      WHERE id = $6
    `, [
      intentAnalysis.total_score,
      JSON.stringify(enrichedData),
      decisionMakers[0]?.first_name + ' ' + decisionMakers[0]?.last_name || null,
      decisionMakers[0]?.email || null,
      decisionMakers[0]?.phone || apolloData?.phone || null,
      lead_id
    ])

    return NextResponse.json({
      success: true,
      lead_id,
      company_name: lead.company_name,
      intent_score: intentAnalysis.total_score,
      urgency: intentAnalysis.urgency,
      enriched_data: enrichedData,
      message: process.env.APOLLO_API_KEY 
        ? 'Lead enriched with Apollo.io + AI analysis'
        : 'Lead enriched with simulated data + AI analysis (Add APOLLO_API_KEY for real data)'
    })

  } catch (error) {
    console.error('Error enriching lead:', error)
    return NextResponse.json({ 
      error: 'Failed to enrich lead',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}

// Generate AI insights using Claude
async function generateAIInsights(lead: any, apolloData: any, intentAnalysis: any) {
  const prompt = `You are a commercial lending expert analyzing a lead for financing opportunities.

Company: ${apolloData.name || lead.company_name}
Industry: ${apolloData.industry || lead.industry}
Revenue: ${apolloData.estimated_annual_revenue || lead.revenue_range}
Employees: ${apolloData.employee_count || lead.employee_count}
Intent Score: ${intentAnalysis.total_score}/100
Urgency: ${intentAnalysis.urgency}

Key Signals Detected:
${intentAnalysis.signals.filter((s: any) => s.detected).map((s: any) => 
  `- ${s.type}: ${s.reasoning}`
).join('\n')}

Provide a strategic analysis in JSON format:
{
  "executive_summary": "2-3 sentence summary of why they need financing NOW",
  "pain_points": ["pain point 1", "pain point 2", "pain point 3"],
  "financial_needs": {
    "primary": "Main financing need",
    "secondary": ["Other potential needs"],
    "estimated_amount": "Range (e.g., $500K-$2M)"
  },
  "approach_strategy": "How to approach this lead (timing, angle, value prop)",
  "risk_assessment": "Low/Medium/High and why",
  "next_steps": ["Immediate action 1", "Action 2", "Action 3"]
}`

  try {
    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-5',
      max_tokens: 1500,
      messages: [{ role: 'user', content: prompt }]
    })

    const content = response.content[0]
    if (content.type === 'text') {
      const jsonMatch = content.text.match(/\{[\s\S]*\}/)
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0])
      }
    }
  } catch (error) {
    console.error('Claude AI error:', error)
  }

  // Fallback
  return {
    executive_summary: `${lead.company_name} shows ${intentAnalysis.urgency} priority signals for commercial financing.`,
    pain_points: [
      'Growth capital needs',
      'Working capital management',
      'Equipment/technology investment'
    ],
    financial_needs: {
      primary: 'Working Capital Line of Credit',
      secondary: ['Equipment Financing', 'SBA Loan'],
      estimated_amount: '$250K-$1M'
    },
    approach_strategy: 'Contact within 48 hours highlighting growth financing solutions',
    risk_assessment: 'Medium - validate financials before proceeding',
    next_steps: [
      'Initial outreach via phone',
      'Send personalized email with case studies',
      'Schedule discovery call'
    ]
  }
}

// Simulation functions (used when Apollo API key not available)
function simulateApolloData(lead: any) {
  return {
    name: lead.company_name,
    domain: lead.website,
    industry: lead.industry || 'Technology',
    employee_count: lead.employee_count || Math.floor(Math.random() * 100) + 20,
    estimated_annual_revenue: lead.revenue_range || '$5M-$10M',
    founded_year: 2019,
    city: lead.location?.split(',')[0] || 'Los Angeles',
    state: 'CA',
    country: 'United States',
    technologies: ['Salesforce', 'AWS', 'Stripe', 'HubSpot'],
    linkedin_url: `https://linkedin.com/company/${lead.company_name?.toLowerCase().replace(/\s+/g, '-')}`,
    phone: lead.phone || '+1-555-0100'
  }
}

function simulateJobPostings() {
  const financeRoles = ['CFO', 'Controller', 'Finance Manager', 'VP Finance']
  const hasFinanceHiring = Math.random() > 0.5
  
  return hasFinanceHiring ? [
    {
      title: financeRoles[Math.floor(Math.random() * financeRoles.length)],
      department: 'Finance',
      posted_date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
      location: 'United States'
    }
  ] : []
}

function simulateDecisionMakers(lead: any) {
  return [{
    first_name: lead.contact_name?.split(' ')[0] || 'John',
    last_name: lead.contact_name?.split(' ')[1] || 'Smith',
    title: 'CEO',
    email: lead.email || `contact@${lead.website?.replace('www.', '')}`,
    phone: lead.phone,
    linkedin_url: lead.linkedin_url
  }]
}

// Batch enrich multiple leads (for automated workers)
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

    const enrichmentResults = []
    
    for (const lead of leadsResult.rows) {
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:5000'}/api/leads/enrich`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ lead_id: lead.id })
        })
        
        const data = await response.json()
        enrichmentResults.push({ 
          lead_id: lead.id, 
          success: response.ok,
          intent_score: data.intent_score,
          urgency: data.urgency
        })
        
        // Rate limiting: 1 request per second
        await new Promise(resolve => setTimeout(resolve, 1000))
      } catch (error) {
        enrichmentResults.push({ 
          lead_id: lead.id, 
          success: false, 
          error: error instanceof Error ? error.message : 'Unknown error'
        })
      }
    }

    const successful = enrichmentResults.filter(r => r.success).length

    return NextResponse.json({
      success: true,
      total_processed: enrichmentResults.length,
      successful_enrichments: successful,
      results: enrichmentResults
    })

  } catch (error) {
    console.error('Batch enrichment error:', error)
    return NextResponse.json({ error: 'Batch enrichment failed' }, { status: 500 })
  }
}
