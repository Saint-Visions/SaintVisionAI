import { NextResponse } from 'next/server'
import pool from '@/lib/db'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const search = searchParams.get('search')
    const type = searchParams.get('type')
    const direction = searchParams.get('direction')

    let query = `
      SELECT * FROM communications 
      WHERE 1=1
    `
    const params: any[] = []
    let paramIndex = 1

    if (search) {
      query += ` AND (subject ILIKE $${paramIndex} OR body ILIKE $${paramIndex} OR from_address ILIKE $${paramIndex} OR to_address ILIKE $${paramIndex})`
      params.push(`%${search}%`)
      paramIndex++
    }

    if (type) {
      query += ` AND communication_type = $${paramIndex}`
      params.push(type)
      paramIndex++
    }

    if (direction) {
      query += ` AND direction = $${paramIndex}`
      params.push(direction)
      paramIndex++
    }

    query += ` ORDER BY created_at DESC LIMIT 200`

    const result = await pool.query(query, params)
    return NextResponse.json(result.rows)
  } catch (error) {
    console.error('Error fetching communications:', error)
    return NextResponse.json({ error: 'Failed to fetch communications' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const {
      client_id,
      lead_id,
      deal_id,
      communication_type,
      direction,
      subject,
      body: messageBody,
      from_address,
      to_address,
      ai_generated,
      metadata
    } = body

    const result = await pool.query(`
      INSERT INTO communications (
        client_id, lead_id, deal_id, communication_type,
        direction, subject, body, from_address, to_address,
        ai_generated, metadata
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
      RETURNING *
    `, [
      client_id, lead_id, deal_id, communication_type,
      direction, subject, messageBody, from_address, to_address,
      ai_generated || false, metadata
    ])

    return NextResponse.json(result.rows[0], { status: 201 })
  } catch (error) {
    console.error('Error creating communication:', error)
    return NextResponse.json({ error: 'Failed to create communication' }, { status: 500 })
  }
}
