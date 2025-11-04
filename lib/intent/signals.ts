// Custom Intent Signal Detection for Lending/Real Estate/Investments
// This is YOUR competitive advantage - detecting signals THEY care about

export interface IntentSignal {
  type: string
  detected: boolean
  score: number
  confidence: 'high' | 'medium' | 'low'
  reasoning: string
  detected_at: string
  data: any
}

export interface IntentAnalysis {
  total_score: number
  urgency: 'critical' | 'high' | 'medium' | 'low'
  signals: IntentSignal[]
  recommended_products: string[]
  talking_points: string[]
  best_contact_time: string
}

// LENDING-SPECIFIC SIGNALS
export function detectFinanceHiring(jobPostings: any[]): IntentSignal {
  const financeRoles = [
    'CFO', 'Chief Financial Officer',
    'Controller', 'Finance Manager', 'Finance Director',
    'VP Finance', 'Head of Finance', 'Treasurer',
    'Accounting Manager', 'FP&A'
  ]
  
  const matches = jobPostings.filter(job => 
    financeRoles.some(role => 
      job.title?.toLowerCase().includes(role.toLowerCase())
    )
  )
  
  const detected = matches.length > 0
  const score = Math.min(30, matches.length * 10) // Max 30 points
  
  return {
    type: 'finance_team_expansion',
    detected,
    score: detected ? score : 0,
    confidence: matches.length >= 2 ? 'high' : matches.length === 1 ? 'medium' : 'low',
    reasoning: detected 
      ? `Hiring ${matches.length} finance role(s): ${matches.map(m => m.title).join(', ')}. Indicates need for capital management/growth funding.`
      : 'No finance hiring detected',
    detected_at: new Date().toISOString(),
    data: { roles: matches.map(m => m.title), count: matches.length }
  }
}

// REAL ESTATE SIGNALS
export function detectRealEstateExpansion(companyData: any, jobPostings: any[]): IntentSignal {
  const indicators = []
  let score = 0
  
  // Check for office/facility roles
  const facilityRoles = ['Facility Manager', 'Real Estate Manager', 'Lease Manager', 'Operations Manager']
  const facilityHiring = jobPostings.filter(job =>
    facilityRoles.some(role => job.title?.toLowerCase().includes(role.toLowerCase()))
  )
  
  if (facilityHiring.length > 0) {
    indicators.push('Hiring facility/operations staff')
    score += 15
  }
  
  // Check for multiple office locations (expansion)
  if (companyData.office_locations?.length > 1) {
    indicators.push(`Operating in ${companyData.office_locations.length} locations`)
    score += 10
  }
  
  // Check for growth in employee count
  if (companyData.employee_growth_rate && parseFloat(companyData.employee_growth_rate) > 20) {
    indicators.push(`${companyData.employee_growth_rate} employee growth`)
    score += 15
  }
  
  const detected = indicators.length > 0
  
  return {
    type: 'real_estate_expansion',
    detected,
    score,
    confidence: score >= 25 ? 'high' : score >= 15 ? 'medium' : 'low',
    reasoning: detected
      ? `Real estate expansion signals: ${indicators.join(', ')}. Likely need for commercial real estate financing.`
      : 'No real estate expansion signals detected',
    detected_at: new Date().toISOString(),
    data: { indicators, office_count: companyData.office_locations?.length || 0 }
  }
}

// EQUIPMENT/TECHNOLOGY INVESTMENT SIGNALS
export function detectTechnologyInvestment(companyData: any): IntentSignal {
  const recentTech = companyData.technologies || []
  const expensiveTech = [
    'Salesforce', 'SAP', 'Oracle', 'Microsoft Dynamics',
    'NetSuite', 'Workday', 'ServiceNow', 'Tableau',
    'AWS', 'Azure', 'Google Cloud Platform'
  ]
  
  const matches = recentTech.filter((tech: string) =>
    expensiveTech.some(expensive => tech.toLowerCase().includes(expensive.toLowerCase()))
  )
  
  const detected = matches.length > 0
  const score = Math.min(25, matches.length * 8)
  
  return {
    type: 'technology_investment',
    detected,
    score: detected ? score : 0,
    confidence: matches.length >= 3 ? 'high' : matches.length >= 1 ? 'medium' : 'low',
    reasoning: detected
      ? `Using ${matches.length} enterprise tech platforms: ${matches.join(', ')}. Indicates capital allocation for technology/equipment.`
      : 'No major technology investments detected',
    detected_at: new Date().toISOString(),
    data: { technologies: matches, count: matches.length }
  }
}

// GROWTH/FUNDING SIGNALS
export function detectGrowthPhase(companyData: any): IntentSignal {
  const indicators = []
  let score = 0
  
  // Recent funding
  if (companyData.latest_funding_round) {
    indicators.push(`Raised ${companyData.latest_funding_round}`)
    score += 25
  }
  
  // Revenue growth
  const revenue = companyData.estimated_annual_revenue
  if (revenue && parseInt(revenue.replace(/[^0-9]/g, '')) > 1000000) {
    indicators.push(`$${Math.round(parseInt(revenue.replace(/[^0-9]/g, '')) / 1000000)}M+ revenue`)
    score += 15
  }
  
  // Company age (sweet spot: 2-7 years)
  const age = companyData.founded_year ? new Date().getFullYear() - companyData.founded_year : 0
  if (age >= 2 && age <= 7) {
    indicators.push(`${age} years old (growth phase)`)
    score += 15
  }
  
  const detected = indicators.length > 0
  
  return {
    type: 'growth_phase',
    detected,
    score,
    confidence: score >= 30 ? 'high' : score >= 15 ? 'medium' : 'low',
    reasoning: detected
      ? `Growth indicators: ${indicators.join(', ')}. Prime candidate for growth capital/working capital lines.`
      : 'No strong growth signals detected',
    detected_at: new Date().toISOString(),
    data: { indicators, age, revenue }
  }
}

// INDUSTRY-SPECIFIC TARGETING
export function detectIndustryFit(companyData: any): IntentSignal {
  // HIGH-VALUE industries for your services
  const premiumIndustries = [
    'Construction', 'Manufacturing', 'Real Estate',
    'Healthcare', 'Transportation', 'Logistics',
    'Wholesale', 'Distribution', 'Professional Services',
    'Technology', 'SaaS', 'E-commerce'
  ]
  
  const industry = companyData.industry || ''
  const match = premiumIndustries.find(premium =>
    industry.toLowerCase().includes(premium.toLowerCase())
  )
  
  const detected = !!match
  const score = detected ? 20 : 0
  
  return {
    type: 'industry_fit',
    detected,
    score,
    confidence: detected ? 'high' : 'low',
    reasoning: detected
      ? `${match} industry - high-value sector for commercial lending, equipment financing, and real estate capital.`
      : `${industry} - lower priority industry`,
    detected_at: new Date().toISOString(),
    data: { industry, match }
  }
}

// CREDITWORTHINESS INDICATORS
export function detectCreditworthiness(companyData: any): IntentSignal {
  const indicators = []
  let score = 0
  
  // Years in business (stability)
  const age = companyData.founded_year ? new Date().getFullYear() - companyData.founded_year : 0
  if (age >= 2) {
    indicators.push(`${age} years established`)
    score += 10
  }
  
  // Employee count (size/stability)
  const employees = companyData.employee_count || 0
  if (employees >= 10 && employees <= 500) {
    indicators.push(`${employees} employees (ideal size)`)
    score += 15
  }
  
  // Revenue range
  const revenue = companyData.estimated_annual_revenue
  if (revenue) {
    indicators.push(`Revenue: ${revenue}`)
    score += 10
  }
  
  const detected = indicators.length >= 2
  
  return {
    type: 'creditworthy_profile',
    detected,
    score,
    confidence: score >= 25 ? 'high' : score >= 15 ? 'medium' : 'low',
    reasoning: detected
      ? `Creditworthy profile: ${indicators.join(', ')}. Qualifies for commercial lending products.`
      : 'Insufficient creditworthiness data',
    detected_at: new Date().toISOString(),
    data: { indicators, age, employees, revenue }
  }
}

// MASTER ANALYSIS FUNCTION
export function analyzeIntent(apolloData: any, jobPostings: any[]): IntentAnalysis {
  // Run all signal detectors
  const signals = [
    detectFinanceHiring(jobPostings),
    detectRealEstateExpansion(apolloData, jobPostings),
    detectTechnologyInvestment(apolloData),
    detectGrowthPhase(apolloData),
    detectIndustryFit(apolloData),
    detectCreditworthiness(apolloData)
  ]
  
  // Calculate total score (weighted)
  const weights: { [key: string]: number } = {
    finance_team_expansion: 2.0,     // HIGHEST priority
    growth_phase: 1.8,
    real_estate_expansion: 1.6,
    technology_investment: 1.4,
    industry_fit: 1.2,
    creditworthy_profile: 1.0
  }
  
  let totalScore = 0
  signals.forEach(signal => {
    const weight = weights[signal.type] || 1.0
    totalScore += signal.score * weight
  })
  
  // Normalize to 0-100
  totalScore = Math.min(100, Math.round(totalScore))
  
  // Determine urgency
  let urgency: 'critical' | 'high' | 'medium' | 'low' = 'low'
  if (totalScore >= 85) urgency = 'critical'
  else if (totalScore >= 70) urgency = 'high'
  else if (totalScore >= 50) urgency = 'medium'
  
  // Recommend products based on signals
  const products = []
  if (signals.find(s => s.type === 'growth_phase' && s.detected)) {
    products.push('Working Capital Line of Credit', 'SBA 7(a) Loan')
  }
  if (signals.find(s => s.type === 'real_estate_expansion' && s.detected)) {
    products.push('Commercial Real Estate Loan', 'SBA 504 Loan')
  }
  if (signals.find(s => s.type === 'technology_investment' && s.detected)) {
    products.push('Equipment Financing', 'Technology Lease')
  }
  if (signals.find(s => s.type === 'finance_team_expansion' && s.detected)) {
    products.push('Bridge Financing', 'Merchant Cash Advance')
  }
  
  // Generate talking points
  const talkingPoints = signals
    .filter(s => s.detected && s.confidence !== 'low')
    .map(s => s.reasoning)
    .slice(0, 4)
  
  // Best contact time (based on urgency)
  const bestTime = urgency === 'critical' ? 'ASAP - within 24 hours' :
                   urgency === 'high' ? 'Within 2-3 business days' :
                   urgency === 'medium' ? 'Within 1 week' :
                   'Within 2 weeks'
  
  return {
    total_score: totalScore,
    urgency,
    signals,
    recommended_products: products,
    talking_points: talkingPoints,
    best_contact_time: bestTime
  }
}
