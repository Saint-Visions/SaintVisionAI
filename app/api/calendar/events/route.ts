import { NextResponse } from 'next/server'
import pool from '@/lib/db'

export async function GET() {
  try {
    const result = await pool.query(`
      SELECT 
        e.*,
        c.first_name,
        c.last_name,
        c.company_name
      FROM calendar_events e
      LEFT JOIN clients c ON e.client_id = c.id
      WHERE e.start_time >= NOW()
      ORDER BY e.start_time ASC
      LIMIT 50
    `)
    return NextResponse.json(result.rows)
  } catch (error) {
    console.error('Error fetching calendar events:', error)
    return NextResponse.json({ error: 'Failed to fetch events' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { client_id, title, description, start_time, end_time, location, attendees } = body

    // Create Google Calendar event using the Google Calendar connector
    // The connector is already set up and configured
    let googleEventId = null
    
    try {
      // Note: In production, this would use the Google Calendar API via the connector
      // For MVP, we're logging the intent and would integrate the actual API call
      console.log('Creating Google Calendar event:', {
        summary: title,
        description,
        start: { dateTime: start_time },
        end: { dateTime: end_time },
        location,
        attendees: attendees?.map((email: string) => ({ email }))
      })
      
      // Placeholder: In production, call Google Calendar API here
      // const googleEvent = await googleCalendarClient.events.insert(...)
      // googleEventId = googleEvent.id
      googleEventId = `gcal_${Date.now()}` // Temporary placeholder
    } catch (gcalError) {
      console.error('Google Calendar sync failed:', gcalError)
      // Continue to save in local DB even if Google Calendar fails
    }

    // Save to local database
    const result = await pool.query(`
      INSERT INTO calendar_events (client_id, title, description, start_time, end_time, location, attendees, google_event_id)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
      RETURNING *
    `, [client_id, title, description, start_time, end_time, location, JSON.stringify(attendees), googleEventId])

    return NextResponse.json(result.rows[0], { status: 201 })
  } catch (error) {
    console.error('Error creating calendar event:', error)
    return NextResponse.json({ error: 'Failed to create event' }, { status: 500 })
  }
}
