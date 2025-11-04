import { NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || '',
})

export async function POST(request: Request) {
  try {
    const { message, context } = await request.json()

    const systemPrompt = `You are SaintSal™, an AI assistant for Saint Vision Group, a premier commercial lending and investment brokerage. 

Your expertise includes:
- Commercial lending (business loans, lines of credit, working capital)
- Real estate financing and development loans
- Investment opportunities (9-12% fixed returns)
- Merchant services and payment processing
- Payroll services
- Technology solutions

You are professional, knowledgeable, and focused on helping clients find the best financing solutions. Always be helpful and guide clients through their options.

Contact: 949-997-2097 | Email: support@saintvisiongroup.com`

    const response = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20240620',
      max_tokens: 1024,
      system: systemPrompt,
      messages: [
        {
          role: 'user',
          content: message,
        },
      ],
    })

    const aiMessage = response.content[0].type === 'text' ? response.content[0].text : ''

    // Log the interaction
    console.log('AI Chat:', { message, response: aiMessage })

    return NextResponse.json({
      message: aiMessage,
      usage: response.usage,
    })
  } catch (error) {
    console.error('Error with Claude AI:', error)
    return NextResponse.json({ error: 'Failed to process AI request' }, { status: 500 })
  }
}
