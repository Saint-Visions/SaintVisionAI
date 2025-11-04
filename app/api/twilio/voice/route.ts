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

    // Connect to ElevenLabs Conversational AI Agent
    const elevenLabsAgentId = process.env.ELEVENLABS_AGENT_ID
    
    let twiml: string
    
    if (elevenLabsAgentId) {
      // Production: Connect to ElevenLabs AI Agent via WebSocket
      twiml = `<?xml version="1.0" encoding="UTF-8"?>
<Response>
    <Connect>
        <Stream url="wss://api.elevenlabs.io/v1/convai/conversation?agent_id=${elevenLabsAgentId}">
            <Parameter name="api_key" value="${process.env.ELEVENLABS_API_KEY}"/>
            <Parameter name="agent_id" value="${elevenLabsAgentId}"/>
        </Stream>
    </Connect>
</Response>`
    } else {
      // Fallback: Professional greeting if ElevenLabs agent not configured
      twiml = `<?xml version="1.0" encoding="UTF-8"?>
<Response>
    <Say voice="Polly.Matthew">Thank you for calling Saint Vision Group, your premier AI-powered brokerage platform. We specialize in commercial lending, real estate financing, investments, merchant services, payroll, and technology solutions.</Say>
    <Pause length="1"/>
    <Say voice="Polly.Matthew">Please add your ElevenLabs Agent ID to enable our AI assistant. For now, please visit saintvisiongroup dot com or call back later.</Say>
</Response>`
    }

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
