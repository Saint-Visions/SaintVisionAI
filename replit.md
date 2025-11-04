# Saint Vision Group - Fully Automated AI Brokerage Platform

## Overview
This is a comprehensive, AI-powered brokerage platform built with Next.js 14, featuring automated commercial lending, real estate financing, investments, and complete CRM capabilities. The platform leverages cutting-edge AI technology (ElevenLabs + Claude) for autonomous client handling and PartnerTech.ai for intelligent lead generation.

## Project Status
**Current Phase**: MVP Development - Core features implemented
**Last Updated**: November 4, 2025

## Core Features

### 1. Next.js Frontend
- **Design System**: Deep charcoal (#1a1a1a) + gold (#D4AF37) + neon accents (#00D4FF, #00FF87)
- **Aesthetic**: Apple meets JP Morgan - premium, modern, professional
- **Pages**:
  - Home page with services overview
  - Dashboard with pipeline visualization
  - PartnerTech.ai leads database
  - Services pages
  - Client portal (in development)

### 2. PartnerTech.ai Lead Database
- Advanced intent search for commercial lending, real estate, and investment prospects
- AI-powered lead scoring (0-100 intent score)
- Full-text search capabilities
- Lead enrichment and tracking
- Convert leads to clients with one click

### 3. Complete CRM System
- **Clients**: Manage client relationships and company information
- **Deals**: Full pipeline management with stages (Qualification → Proposal → Negotiation → Closing → Won)
- **Applications**: Track loan applications, credit pulls, and approvals
- **Communications**: Log all interactions (calls, emails, meetings)
- **Documents**: Store and manage client documents
- **Calendar**: Integrated scheduling with Google Calendar

### 4. AI Automation
- **SaintSal™ AI Agent**: ElevenLabs voice agent (949-997-2097)
- **Claude/Anthropic**: Backend AI for intelligent processing
- **Twilio Integration**: Voice and SMS automation
- **24/7 Availability**: Autonomous client handling

### 5. Services Offered
- Commercial Lending (business loans, lines of credit, working capital)
- Real Estate Financing (commercial property, development loans)
- Investment Solutions (9-12% fixed returns)
- Merchant Services (payment processing)
- Payroll Services
- Technology Solutions

## Tech Stack

### Frontend
- **Framework**: Next.js 14.2+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: Custom components + Lucide React icons
- **Animations**: Framer Motion

### Backend
- **API**: Next.js API Routes
- **Database**: PostgreSQL (Replit hosted)
- **ORM**: Raw SQL queries with pg
- **File Storage**: Replit Object Storage (configured)

### Integrations
- **Twilio**: Voice/SMS automation (connected)
- **Google Calendar**: Scheduling automation (connected)
- **Anthropic Claude**: AI processing
- **ElevenLabs**: Voice AI agent

### Database Schema
```
Tables:
- clients (CRM client records)
- leads (PartnerTech.ai prospects)
- deals (sales pipeline)
- applications (loan applications)
- communications (interaction history)
- documents (file management)
- calendar_events (scheduling)
- ai_interactions (AI usage tracking)
```

## Environment Variables
```
DATABASE_URL - PostgreSQL connection
PGHOST, PGPORT, PGUSER, PGPASSWORD, PGDATABASE - DB credentials
ANTHROPIC_API_KEY - Claude AI access
SESSION_SECRET - Session security
DEFAULT_OBJECT_STORAGE_BUCKET_ID - File storage
```

## Development

### Running Locally
```bash
npm run dev
```
Application runs on port 5000 (configured for Replit webview)

### Key Directories
```
/app - Next.js pages and API routes
  /api - Backend API endpoints
  /dashboard - CRM dashboard
  /leads - PartnerTech.ai interface
  /services - Service pages
/components - Reusable React components
/lib - Utilities and database connection
/public - Static assets
```

## API Endpoints

### CRM
- `GET /api/clients` - List all clients
- `POST /api/clients` - Create new client
- `GET /api/deals` - List all deals with client info
- `POST /api/deals` - Create new deal
- `GET /api/stats` - Dashboard statistics

### Leads (PartnerTech.ai)
- `GET /api/leads?search=X&intent_type=Y` - Search leads with filters
- `POST /api/leads` - Add new lead

### AI & Automation
- `POST /api/ai/chat` - Claude AI chat endpoint
- `POST /api/twilio/voice` - Twilio webhook for voice calls
- `GET /api/calendar/events` - Upcoming calendar events
- `POST /api/calendar/events` - Create calendar event

## User Preferences

### Design Philosophy
- Clean, modern, premium aesthetic
- Deep charcoal background for sophistication
- Gold accents for luxury branding
- Neon highlights for modern tech feel
- Apple-like attention to detail

### Automation Priority
- Everything should be AI-powered where possible
- Minimize manual data entry
- Automated lead qualification and scoring
- Intelligent client communication
- Pipeline automation

## Recent Changes
- **Nov 4, 2025**: Initial MVP implementation
  - Set up Next.js 14 project structure
  - Implemented PostgreSQL database with full schema
  - Created homepage, dashboard, and PartnerTech.ai pages
  - Built API routes for clients, deals, leads, and stats
  - Integrated Twilio and Google Calendar connectors
  - Added Claude AI chat endpoint
  - Created services overview page
  - Added sample data for testing
  - Fixed lead search query (intent filtering now works correctly)
  - Implemented Twilio webhook with database logging
  - Added Google Calendar event creation with sync preparation
  - Created comprehensive integration documentation (INTEGRATIONS.md)

## Next Phase Features

### Immediate Priority (To Complete Full Integration)
1. **Add Anthropic API Key**: Configure ANTHROPIC_API_KEY in Replit Secrets
2. **Complete ElevenLabs Integration**: Get agent credentials and implement WebSocket/phone handoff
3. **Finish Google Calendar OAuth**: Implement full OAuth flow and token management
4. **Add Webhook Security**: Implement Twilio signature validation

### Near-Term Features
1. **Client Portal**: Document uploads, deal tracking, secure client login
2. **Credit Pull Integration**: Experian/Equifax API integration
3. **Advanced Analytics**: Conversion metrics, ROI tracking, predictive scoring
4. **Email Automation**: Personalized outreach campaigns

### Future Enhancements
1. **Data Provider Integration**: Apollo.io, ZoomInfo for lead enrichment
2. **Multi-Channel AI**: SMS, email, voice unified conversations
3. **Lender API Integration**: Automated loan submissions
4. **White-Label Portals**: Client investment tracking and reporting

## Contact Information
- **Phone**: 949-997-2097 (AI Agent)
- **Email**: support@saintvisiongroup.com
- **Website**: saintvisiongroup.com

## Notes
- Application designed for fully autonomous operation
- AI agent handles initial client interactions
- PartnerTech.ai provides competitive advantage in lead generation
- All sensitive operations require proper authentication (to be implemented)
- Database uses development environment (production DB separate)
