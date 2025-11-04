// Apollo.io API Client
// Using Apollo's infrastructure with CUSTOM signals for lending/real estate/investments

const APOLLO_API_URL = 'https://api.apollo.io/v1'

export interface ApolloCompanyData {
  name: string
  domain: string
  industry: string
  employee_count: number
  revenue: string
  phone: string
  founded_year: number
  city: string
  state: string
  country: string
  technologies: string[]
  linkedin_url: string
  twitter_url: string
  facebook_url: string
}

export interface ApolloPerson {
  first_name: string
  last_name: string
  title: string
  email: string
  phone: string
  linkedin_url: string
  organization: ApolloCompanyData
}

export interface ApolloJobPosting {
  title: string
  department: string
  posted_date: string
  location: string
}

// Enrich company data from Apollo
export async function enrichCompany(companyName: string, domain?: string): Promise<any> {
  const apiKey = process.env.APOLLO_API_KEY
  
  if (!apiKey) {
    throw new Error('APOLLO_API_KEY not configured')
  }

  try {
    const response = await fetch(`${APOLLO_API_URL}/organizations/enrich`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-cache',
      },
      body: JSON.stringify({
        api_key: apiKey,
        name: companyName,
        domain: domain || undefined,
      }),
    })

    if (!response.ok) {
      throw new Error(`Apollo API error: ${response.statusText}`)
    }

    const data = await response.json()
    return data.organization
  } catch (error) {
    console.error('Apollo enrichment error:', error)
    throw error
  }
}

// Search for people at a company
export async function findPeople(companyName: string, titles?: string[]): Promise<ApolloPerson[]> {
  const apiKey = process.env.APOLLO_API_KEY
  
  if (!apiKey) {
    throw new Error('APOLLO_API_KEY not configured')
  }

  try {
    const response = await fetch(`${APOLLO_API_URL}/mixed_people/search`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-cache',
      },
      body: JSON.stringify({
        api_key: apiKey,
        q_organization_name: companyName,
        person_titles: titles || ['CEO', 'CFO', 'President', 'Owner', 'Founder'],
        page: 1,
        per_page: 10,
      }),
    })

    if (!response.ok) {
      throw new Error(`Apollo API error: ${response.statusText}`)
    }

    const data = await response.json()
    return data.people || []
  } catch (error) {
    console.error('Apollo people search error:', error)
    throw error
  }
}

// Get job postings for a company
export async function getJobPostings(companyName: string, domain?: string): Promise<ApolloJobPosting[]> {
  const apiKey = process.env.APOLLO_API_KEY
  
  if (!apiKey) {
    throw new Error('APOLLO_API_KEY not configured')
  }

  try {
    const response = await fetch(`${APOLLO_API_URL}/organizations/job_postings`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-cache',
      },
      body: JSON.stringify({
        api_key: apiKey,
        organization_name: companyName,
        domain: domain || undefined,
      }),
    })

    if (!response.ok) {
      throw new Error(`Apollo API error: ${response.statusText}`)
    }

    const data = await response.json()
    return data.job_postings || []
  } catch (error) {
    console.error('Apollo job postings error:', error)
    return []
  }
}

// Search for companies with CUSTOM filters for lending/real estate
export async function searchTargetedCompanies(filters: {
  industries?: string[]
  employee_range?: { min: number; max: number }
  revenue_range?: { min: number; max: number }
  location?: string
  keywords?: string[]
  limit?: number
}): Promise<ApolloCompanyData[]> {
  const apiKey = process.env.APOLLO_API_KEY
  
  if (!apiKey) {
    throw new Error('APOLLO_API_KEY not configured')
  }

  try {
    const response = await fetch(`${APOLLO_API_URL}/mixed_companies/search`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-cache',
      },
      body: JSON.stringify({
        api_key: apiKey,
        organization_industry_tag_ids: filters.industries || [],
        organization_num_employees_ranges: filters.employee_range ? [
          `${filters.employee_range.min},${filters.employee_range.max}`
        ] : undefined,
        revenue_range: filters.revenue_range || undefined,
        organization_locations: filters.location ? [filters.location] : undefined,
        q_keywords: filters.keywords?.join(' OR ') || undefined,
        page: 1,
        per_page: filters.limit || 50,
      }),
    })

    if (!response.ok) {
      throw new Error(`Apollo API error: ${response.statusText}`)
    }

    const data = await response.json()
    return data.organizations || []
  } catch (error) {
    console.error('Apollo company search error:', error)
    throw error
  }
}
