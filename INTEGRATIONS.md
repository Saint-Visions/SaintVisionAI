# Integration Setup Guide

This document provides step-by-step instructions for completing the external service integrations.

## 1. Google Calendar Integration

### Current Status
- ✅ Google Calendar connector connected and authorized
- ⚠️ API implementation needs completion

### Steps to Complete

1. **Install Google Calendar Client Library**
```bash
npm install googleapis
```

2. **Update `/app/api/calendar/events/route.ts`**

Replace the placeholder section with actual Google Calendar API calls:

```typescript
import { google } from 'googleapis'

// Initialize Google Calendar client
const calendar = google.calendar({ version: 'v3', auth: oAuth2Client })

// In the POST endpoint, replace the placeholder with:
const googleEvent = await calendar.events.insert({
  calendarId: 'primary',
  requestBody: {
    summary: title,
    description,
    start: { dateTime: start_time },
    end: { dateTime: end_time },
    location,
    attendees: attendees?.map((email: string) => ({ email }))
  }
})
googleEventId = googleEvent.data.id
```

3. **OAuth Token Management**
- Store refresh tokens in database or environment variables
- Implement token refresh logic
- Handle authorization errors gracefully

## 2. ElevenLabs AI Agent Integration

### Current Status
- ✅ Twilio connector connected (949-997-2097)
- ⚠️ ElevenLabs handoff needs implementation

### Steps to Complete

1. **Get ElevenLabs Agent Configuration**
- Log into ElevenLabs dashboard
- Get your agent ID and API key
- Configure webhook URL for conversation events

2. **Install ElevenLabs SDK**
```bash
npm install elevenlabs
```

3. **Update Twilio Webhook**

Option A: Use ElevenLabs WebSocket (Recommended)
```typescript
const twiml = `<?xml version="1.0" encoding="UTF-8"?>
<Response>
    <Connect>
        <Stream url="wss://your-elevenlabs-agent-url">
            <Parameter name="agentId" value="YOUR_AGENT_ID"/>
        </Stream>
    </Connect>
</Response>`
```

Option B: Use ElevenLabs Phone Number Integration
```typescript
const twiml = `<?xml version="1.0" encoding="UTF-8"?>
<Response>
    <Dial>
        <Number>ELEVENLABS_PHONE_NUMBER</Number>
    </Dial>
</Response>`
```

4. **Add Webhook Signature Verification**
```typescript
import twilio from 'twilio'

const validateTwilioSignature = (req: Request) => {
  const signature = req.headers.get('X-Twilio-Signature')
  const url = req.url
  const params = {} // Parse form data
  
  return twilio.validateRequest(
    process.env.TWILIO_AUTH_TOKEN,
    signature,
    url,
    params
  )
}
```

## 3. Anthropic Claude AI

### Current Status
- ✅ Anthropic SDK installed
- ✅ Chat endpoint implemented
- ⚠️ API key needs to be added

### Steps to Complete

1. **Add API Key to Environment**
```bash
# Add to Replit Secrets
ANTHROPIC_API_KEY=sk-ant-...
```

2. **Update the AI Chat Endpoint**
The endpoint at `/app/api/ai/chat/route.ts` is ready to use once the API key is configured.

## 4. Lead Data Providers (Future)

### Recommended Providers

**Apollo.io**
- Best for B2B lead data
- API: https://apolloio.github.io/apollo-api-docs/
- Use for company and contact enrichment

**ZoomInfo**
- Enterprise-grade data
- API: https://api-docs.zoominfo.com/
- Use for intent data and technographics

**Clearbit**
- Real-time enrichment
- API: https://clearbit.com/docs
- Use for instant company lookups

### Implementation Pattern

```typescript
// app/api/leads/enrich/route.ts
export async function POST(request: Request) {
  const { company_name, domain } = await request.json()
  
  // Call Apollo.io API
  const enrichedData = await apolloClient.searchCompanies({
    name: company_name,
    domain
  })
  
  // Store in database
  await pool.query(`
    UPDATE leads SET enriched_data = $1 WHERE id = $2
  `, [JSON.stringify(enrichedData), leadId])
  
  return NextResponse.json({ success: true })
}
```

## 5. Credit Bureau Integration (Future)

### Recommended Services

**Experian**
- Consumer and business credit
- API: https://developer.experian.com/

**Equifax**
- Business credit reports
- API: https://www.equifax.com/business/

### Implementation Example

```typescript
// app/api/credit/pull/route.ts
export async function POST(request: Request) {
  const { client_id, ssn, business_ein } = await request.json()
  
  const creditReport = await experianClient.getCreditReport({
    ssn,
    business_ein
  })
  
  await pool.query(`
    INSERT INTO applications (client_id, credit_score, credit_pulled_at, credit_bureau)
    VALUES ($1, $2, NOW(), 'Experian')
  `, [client_id, creditReport.score])
  
  return NextResponse.json(creditReport)
}
```

## Environment Variables Checklist

Add these to Replit Secrets:

- [x] `DATABASE_URL` - Already configured
- [x] `TWILIO_ACCOUNT_SID` - Connected via connector
- [x] `TWILIO_AUTH_TOKEN` - Connected via connector
- [ ] `ANTHROPIC_API_KEY` - Needs to be added
- [ ] `ELEVENLABS_API_KEY` - Needs to be added
- [ ] `ELEVENLABS_AGENT_ID` - Needs to be added
- [ ] `GOOGLE_CLIENT_ID` - For Calendar OAuth
- [ ] `GOOGLE_CLIENT_SECRET` - For Calendar OAuth
- [ ] `APOLLO_API_KEY` - Future lead enrichment
- [ ] `ZOOMINFO_API_KEY` - Future lead enrichment

## Testing the Integrations

### Test Twilio Voice
```bash
curl -X POST https://your-app.replit.dev/api/twilio/voice \
  -d "From=+15555551234&To=+19499972097&CallSid=CAxxxxx"
```

### Test AI Chat
```bash
curl -X POST https://your-app.replit.dev/api/ai/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "Tell me about commercial lending options"}'
```

### Test Calendar Event
```bash
curl -X POST https://your-app.replit.dev/api/calendar/events \
  -H "Content-Type: application/json" \
  -d '{
    "client_id": 1,
    "title": "Loan Review Meeting",
    "start_time": "2025-11-15T10:00:00Z",
    "end_time": "2025-11-15T11:00:00Z"
  }'
```

## Next Steps

1. **Immediate** (to complete MVP):
   - Add `ANTHROPIC_API_KEY` to Replit Secrets
   - Get ElevenLabs agent credentials
   - Complete Google Calendar OAuth flow

2. **Short-term** (enhance functionality):
   - Add webhook signature validation for Twilio
   - Implement Google Calendar token refresh
   - Set up ElevenLabs conversation logging

3. **Long-term** (scale the platform):
   - Integrate Apollo.io or ZoomInfo for lead enrichment
   - Add credit bureau integration
   - Build custom analytics dashboards
   - Implement multi-user authentication

## Support

For integration questions:
- Twilio: https://www.twilio.com/docs
- ElevenLabs: https://elevenlabs.io/docs
- Google Calendar: https://developers.google.com/calendar
- Anthropic: https://docs.anthropic.com/
