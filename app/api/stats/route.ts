import { NextResponse } from 'next/server'
import pool from '@/lib/db'

export async function GET() {
  try {
    const [clients, leads, deals, applications] = await Promise.all([
      pool.query('SELECT COUNT(*) as count FROM clients WHERE status = $1', ['active']),
      pool.query('SELECT COUNT(*) as count FROM leads WHERE status = $1', ['new']),
      pool.query('SELECT COUNT(*) as count, SUM(amount) as total_value FROM deals WHERE status = $1', ['open']),
      pool.query('SELECT COUNT(*) as count FROM applications WHERE status IN ($1, $2)', ['submitted', 'in_review'])
    ])

    const dealsByStage = await pool.query(`
      SELECT stage, COUNT(*) as count, SUM(amount) as value
      FROM deals
      WHERE status = 'open'
      GROUP BY stage
    `)

    return NextResponse.json({
      totalClients: parseInt(clients.rows[0].count),
      newLeads: parseInt(leads.rows[0].count),
      activeDeals: parseInt(deals.rows[0].count),
      pipelineValue: parseFloat(deals.rows[0].total_value || 0),
      pendingApplications: parseInt(applications.rows[0].count),
      dealsByStage: dealsByStage.rows
    })
  } catch (error) {
    console.error('Error fetching stats:', error)
    return NextResponse.json({ error: 'Failed to fetch stats' }, { status: 500 })
  }
}
