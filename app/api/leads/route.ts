import { NextResponse } from 'next/server'
import pool from '@/lib/db'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const search = searchParams.get('search')
    const intentType = searchParams.get('intent_type')
    
    let query = `
      SELECT * FROM leads 
      WHERE 1=1
    `
    const params: any[] = []
    
    if (search) {
      const searchPattern = `%${search}%`
      params.push(searchPattern, searchPattern, searchPattern)
      query += ` AND (company_name ILIKE $${params.length - 2} OR contact_name ILIKE $${params.length - 1} OR industry ILIKE $${params.length})`
    }
    
    if (intentType) {
      params.push(intentType)
      query += ` AND intent_type = $${params.length}`
    }
    
    query += ` ORDER BY intent_score DESC, created_at DESC LIMIT 100`
    
    const result = await pool.query(query, params)
    return NextResponse.json(result.rows)
  } catch (error) {
    console.error('Error fetching leads:', error)
    return NextResponse.json({ error: 'Failed to fetch leads' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { 
      company_name, contact_name, email, phone, industry, 
      revenue_range, employee_count, intent_score, intent_type, 
      location, website, linkedin_url, data_source, enriched_data 
    } = body

    const result = await pool.query(`
      INSERT INTO leads (
        company_name, contact_name, email, phone, industry,
        revenue_range, employee_count, intent_score, intent_type,
        location, website, linkedin_url, data_source, enriched_data
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14)
      RETURNING *
    `, [
      company_name, contact_name, email, phone, industry,
      revenue_range, employee_count, intent_score, intent_type,
      location, website, linkedin_url, data_source, JSON.stringify(enriched_data)
    ])

    return NextResponse.json(result.rows[0], { status: 201 })
  } catch (error) {
    console.error('Error creating lead:', error)
    return NextResponse.json({ error: 'Failed to create lead' }, { status: 500 })
  }
}
