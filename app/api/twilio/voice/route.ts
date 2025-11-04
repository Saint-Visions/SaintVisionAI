import { NextResponse } from 'next/server'
import pool from '@/lib/db'

export async function POST(request: Request) {
  try {
    const formData = await request.formData()
    const from = formData.get('From') as string
    const to = formData.get('To') as string
    const callSid = formData.get('CallSid') as string

    console.log('Incoming call:', { from, to, callSid })

    // Log the interaction to database
    await pool.query(`
      INSERT INTO ai_interactions (interaction_type, input_text, model_used, metadata)
      VALUES ($1, $2, $3, $4)
    `, [
      'incoming_call',
      `Call from ${from} to ${to}`,
      'elevenlabs_agent',
      JSON.stringify({ from, to, callSid, timestamp: new Date().toISOString() })
    ])

    // TwiML response - This should be configured with your ElevenLabs agent webhook URL
    // For now, we provide a greeting and can forward to the agent
    const twiml = `<?xml version="1.0" encoding="UTF-8"?>
<Response>
    <Say voice="Polly.Matthew">Thank you for calling Saint Vision Group. Our AI agent will assist you momentarily.</Say>
    <Pause length="1"/>
    <Say voice="Polly.Matthew">This is a demonstration. In production, this call would connect to the ElevenLabs conversational AI agent configured for this number.</Say>
</Response>`

    return new NextResponse(twiml, {
      headers: {
        'Content-Type': 'text/xml',
      },
    })
  } catch (error) {
    console.error('Error handling Twilio voice webhook:', error)
    return NextResponse.json({ error: 'Failed to process call' }, { status: 500 })
  }
}
