import { NextResponse } from 'next/server'
import pool from '@/lib/db'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const search = searchParams.get('search')
    const stage = searchParams.get('stage')
    const deal_type = searchParams.get('deal_type')

    let query = `
      SELECT 
        d.*,
        c.first_name,
        c.last_name,
        c.company_name
      FROM deals d
      LEFT JOIN clients c ON d.client_id = c.id
      WHERE 1=1
    `
    const params: any[] = []
    let paramIndex = 1

    if (search) {
      query += ` AND (d.title ILIKE $${paramIndex} OR c.company_name ILIKE $${paramIndex})`
      params.push(`%${search}%`)
      paramIndex++
    }

    if (stage) {
      query += ` AND d.stage = $${paramIndex}`
      params.push(stage)
      paramIndex++
    }

    if (deal_type) {
      query += ` AND d.deal_type = $${paramIndex}`
      params.push(deal_type)
      paramIndex++
    }

    query += ` ORDER BY d.created_at DESC LIMIT 100`

    const result = await pool.query(query, params)
    return NextResponse.json(result.rows)
  } catch (error) {
    console.error('Error fetching deals:', error)
    return NextResponse.json({ error: 'Failed to fetch deals' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { client_id, title, deal_type, amount, stage, probability, expected_close_date } = body

    const result = await pool.query(`
      INSERT INTO deals (client_id, title, deal_type, amount, stage, probability, expected_close_date)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING *
    `, [client_id, title, deal_type, amount, stage, probability, expected_close_date])

    return NextResponse.json(result.rows[0], { status: 201 })
  } catch (error) {
    console.error('Error creating deal:', error)
    return NextResponse.json({ error: 'Failed to create deal' }, { status: 500 })
  }
}
