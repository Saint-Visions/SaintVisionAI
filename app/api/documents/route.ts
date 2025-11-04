import { NextResponse } from 'next/server'
import pool from '@/lib/db'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const search = searchParams.get('search')
    const document_type = searchParams.get('document_type')
    const status = searchParams.get('status')

    let query = `
      SELECT * FROM documents 
      WHERE 1=1
    `
    const params: any[] = []
    let paramIndex = 1

    if (search) {
      query += ` AND file_name ILIKE $${paramIndex}`
      params.push(`%${search}%`)
      paramIndex++
    }

    if (document_type) {
      query += ` AND document_type = $${paramIndex}`
      params.push(document_type)
      paramIndex++
    }

    if (status) {
      query += ` AND status = $${paramIndex}`
      params.push(status)
      paramIndex++
    }

    query += ` ORDER BY uploaded_at DESC LIMIT 100`

    const result = await pool.query(query, params)
    return NextResponse.json(result.rows)
  } catch (error) {
    console.error('Error fetching documents:', error)
    return NextResponse.json({ error: 'Failed to fetch documents' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const {
      client_id,
      deal_id,
      application_id,
      document_type,
      file_name,
      file_path,
      file_size,
      mime_type,
      uploaded_by
    } = body

    const result = await pool.query(`
      INSERT INTO documents (
        client_id, deal_id, application_id, document_type,
        file_name, file_path, file_size, mime_type, uploaded_by
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
      RETURNING *
    `, [client_id, deal_id, application_id, document_type, file_name, file_path, file_size, mime_type, uploaded_by])

    return NextResponse.json(result.rows[0], { status: 201 })
  } catch (error) {
    console.error('Error creating document:', error)
    return NextResponse.json({ error: 'Failed to create document' }, { status: 500 })
  }
}
