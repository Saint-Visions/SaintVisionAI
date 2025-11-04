# Saint Vision Group - Complete Platform Architecture
## PartnerTech.ai (Agent Side) + SaintSal Client Hub (Client Side)

---

## 🎯 **THE VISION: ONE UNIFIED PLATFORM**

**Agent Dashboard (PartnerTech.ai)** ← Real-time sync → **Client Portal (SaintSal)**

Agents see EVERYTHING in one place:
- Hot leads (intent scoring)
- Active clients (application status)
- Deal pipeline (lead → close)
- Documents needed
- Communication history
- Credit pull status
- Real-time client activity

---

## 📊 **SYSTEM ARCHITECTURE**

### **Database Layer (PostgreSQL - Shared)**

```
LEADS table (PartnerTech.ai)
    ↓ converts to ↓
CLIENTS table (SaintSal)
    ↓ submits ↓
APPLICATIONS table (Credit pulls, loans, etc.)
    ↓ creates ↓
DEALS table (Pipeline management)
    ↓ stores ↓
DOCUMENTS table (Files, signatures, etc.)
    ↓ tracks ↓
COMMUNICATIONS table (Calls, emails, SMS)
```

**Key Fields for Integration:**
- `lead_id` → `client_id` (conversion tracking)
- `application_status` (draft, submitted, in_review, approved, declined)
- `credit_pull_status` (pending, pulled, scored)
- `document_status` (needed, uploaded, reviewed, approved)
- `agent_assigned` (who's handling this client)
- `last_activity` (real-time updates)

---

## 🔗 **AGENT DASHBOARD (PartnerTech.ai) - This Replit**

### **Main Views:**

#### **1. Leads View (Prospecting)**
```
┌─────────────────────────────────────────┐
│ HOT LEADS (Intent Score 80-100)         │
│ ┌──────────────────────────────────┐    │
│ │ TechStart Inc - Score: 95        │    │
│ │ Industry: SaaS | Revenue: $10M   │    │
│ │ 🔥 Hiring CFO | Raised $5M       │    │
│ │ [Call Now] [Email] [Assign]      │    │
│ └──────────────────────────────────┘    │
│                                          │
│ MEDIUM PRIORITY (Score 60-79)           │
│ LOW PRIORITY (Score 40-59)              │
└─────────────────────────────────────────┘
```

#### **2. Active Clients View (Client Management)**
```
┌─────────────────────────────────────────┐
│ NEEDS ATTENTION (Real-time alerts)      │
│ ┌──────────────────────────────────┐    │
│ │ ⚠️ Sarah Johnson                  │    │
│ │ Status: Waiting for Documents    │    │
│ │ Missing: Tax Returns, Bank Stmts │    │
│ │ Last Activity: 2 hours ago       │    │
│ │ [View App] [Message] [Call]      │    │
│ └──────────────────────────────────┘    │
│                                          │
│ IN PROGRESS (Active applications)       │
│ PENDING CREDIT PULL                     │
│ APPROVED - CLOSING SOON                 │
└─────────────────────────────────────────┘
```

#### **3. Deal Pipeline View**
```
┌────────────────────────────────────────────────┐
│ Lead → Contact → App → Credit → Approved → Close │
│                                                │
│  [5]  →  [12]  →  [8]  →  [6]  →  [4]  →  [2]   │
│                                                │
│ STUCK DEALS (Need agent intervention)         │
│ CLOSING THIS WEEK (Urgent attention)          │
└────────────────────────────────────────────────┘
```

#### **4. Real-Time Activity Feed**
```
┌─────────────────────────────────────────┐
│ 🔔 LIVE ACTIVITY                         │
│ ┌──────────────────────────────────┐    │
│ │ 2 min ago: John Smith uploaded   │    │
│ │ tax returns → [Review Now]       │    │
│ │                                  │    │
│ │ 15 min ago: TechStart Inc        │    │
│ │ job posting detected (CFO) → 📈  │    │
│ │                                  │    │
│ │ 1 hr ago: Sarah Johnson credit   │    │
│ │ score: 720 → [View Report]       │    │
│ └──────────────────────────────────┘    │
└─────────────────────────────────────────┘
```

---

## 🔐 **CLIENT PORTAL (SaintSal) - saintvisiongroup.com/client-hub**

### **What Clients See:**

#### **1. Application Dashboard**
```
┌─────────────────────────────────────────┐
│ YOUR APPLICATIONS                        │
│ ┌──────────────────────────────────┐    │
│ │ Working Capital Loan              │    │
│ │ Status: In Review                │    │
│ │ Progress: ████████░░ 80%         │    │
│ │                                  │    │
│ │ ✅ Application submitted          │    │
│ │ ✅ Credit pulled (Score: 720)    │    │
│ │ ⏳ Awaiting final docs           │    │
│ │ ⭕ Approval decision             │    │
│ │                                  │    │
│ │ [Upload Documents] [Message Agent]│   │
│ └──────────────────────────────────┘    │
└─────────────────────────────────────────┘
```

#### **2. Document Center**
```
┌─────────────────────────────────────────┐
│ REQUIRED DOCUMENTS                       │
│ ┌──────────────────────────────────┐    │
│ │ ✅ Business Tax Returns (2023)   │    │
│ │ ✅ Bank Statements (3 months)    │    │
│ │ ⚠️ Profit & Loss Statement       │    │
│ │    [Upload File]                 │    │
│ │ ⭕ Articles of Incorporation     │    │
│ │    [Upload File]                 │    │
│ └──────────────────────────────────┘    │
└─────────────────────────────────────────┘
```

#### **3. Communication Hub**
```
┌─────────────────────────────────────────┐
│ MESSAGES                                 │
│ ┌──────────────────────────────────┐    │
│ │ Agent Ryan (Online 🟢)           │    │
│ │                                  │    │
│ │ Ryan: "Hi Sarah, I reviewed your │    │
│ │  application. We just need your  │    │
│ │  P&L statement to move forward." │    │
│ │                                  │    │
│ │ You: "Uploading now!"            │    │
│ │                                  │    │
│ │ [Type message...] [Send]         │    │
│ └──────────────────────────────────┘    │
│                                          │
│ [Call Agent] [Schedule Meeting]          │
└─────────────────────────────────────────┘
```

---

## 🤖 **AI AUTOMATION LAYER**

### **24/7 Workflows:**

#### **Workflow 1: Lead Capture**
```
New lead enters system
    ↓
Apollo enrichment (company data, job postings)
    ↓
Intent scoring (0-100)
    ↓
IF score >= 80:
    → ElevenLabs AI calls lead (949-997-2097)
    → Sends personalized email (Resend)
    → Adds to SMS drip (Twilio)
    → Assigns to best agent
    → Creates task in PartnerTech.ai
```

#### **Workflow 2: Application Submitted**
```
Client submits application in SaintSal
    ↓
Real-time alert to agent dashboard
    ↓
Auto-check: All required docs uploaded?
    ↓
IF docs missing:
    → Send client reminder (email + SMS)
    → Flag in agent dashboard
    ↓
IF docs complete:
    → Trigger credit pull workflow
    → Notify agent for review
```

#### **Workflow 3: Credit Pull**
```
Agent initiates credit pull
    ↓
Call credit bureau API
    ↓
Store credit score in database
    ↓
Update application status
    ↓
Notify client (email: "Credit check complete")
    ↓
Agent sees score in dashboard
    ↓
IF score >= 680:
    → Auto-approve pathway
    → Generate loan terms
    ↓
IF score < 680:
    → Flag for manual review
    → Agent decides next steps
```

#### **Workflow 4: Document Upload**
```
Client uploads document in SaintSal
    ↓
Real-time notification to agent (PartnerTech.ai)
    ↓
AI document analysis:
    → Extract key data (revenue, debt, etc.)
    → Flag issues (missing signatures, old dates)
    → Update application checklist
    ↓
Agent reviews and approves
    ↓
Move deal to next stage
```

---

## 📱 **COMMUNICATION CHANNELS**

### **Integrated Across Platform:**

| Channel | Agent Side (PartnerTech.ai) | Client Side (SaintSal) |
|---------|----------------------------|------------------------|
| **Voice** | Click-to-call from dashboard | Schedule calls, receive AI calls |
| **SMS** | Send from lead/client view | Receive updates, reminders |
| **Email** | Template library, bulk send | Application updates, documents |
| **Live Chat** | Real-time messaging panel | Chat with assigned agent |
| **AI Agent** | Monitor AI call transcripts | 24/7 automated assistance |

### **Phone System (Twilio + ElevenLabs):**
- **949-997-2097** = Main AI agent line
- Inbound: AI qualifies lead, routes to human if needed
- Outbound: Agents can call directly from dashboard
- Voicemail: Transcribed automatically, added to client record

---

## 🔄 **DATA SYNC (Real-Time)**

### **How PartnerTech.ai Stays Updated:**

```sql
-- Webhook listeners for SaintSal events
ON client_uploads_document:
    → Update DOCUMENTS table
    → Push notification to agent dashboard
    → Check application completeness

ON client_submits_application:
    → Create APPLICATIONS record
    → Update DEALS pipeline
    → Assign to agent
    → Trigger credit pull workflow

ON client_messages_agent:
    → Add to COMMUNICATIONS table
    → Real-time alert in agent dashboard
    → Update last_activity timestamp

ON credit_score_received:
    → Update APPLICATIONS table
    → Calculate approval likelihood
    → Notify agent + client
```

---

## 🎯 **AGENT WORKFLOW (End-to-End)**

### **Example: Lead → Close**

**Monday 9am: Lead enters system**
- TechStart Inc appears in PartnerTech.ai (Intent Score: 95)
- Agent sees: "Hiring CFO + Raised $5M + Tech stack growth"
- AI already called, CEO interested

**Monday 10am: Agent takes over**
- Reviews AI call transcript
- Sends personalized email with case studies
- Schedules discovery call

**Tuesday 2pm: Discovery call**
- Agent qualifies: $2M working capital need
- Sends application link to SaintSal client hub
- CEO creates account, starts application

**Wednesday 9am: Application submitted**
- Agent gets real-time alert in PartnerTech.ai
- Reviews application, sees docs missing
- Sends reminder SMS to CEO

**Wednesday 3pm: Documents uploaded**
- Alert in PartnerTech.ai: "TechStart uploaded tax returns"
- Agent reviews, approves
- Initiates credit pull

**Thursday 10am: Credit report ready**
- Score: 720 (approved!)
- Agent sees in dashboard, generates loan terms
- Sends offer to CEO via SaintSal portal

**Friday 1pm: CEO accepts offer**
- Deal moves to "Closing" stage
- Agent prepares final docs
- Schedules closing call

**Next Monday: Deal closed**
- $2M funded to TechStart
- Agent earns commission
- Client relationship continues in SaintSal

**Total time: Lead → Close in 7 days** 🚀

---

## 💾 **DATABASE SCHEMA (Unified)**

### **Key Tables:**

```sql
-- Leads (PartnerTech.ai)
CREATE TABLE leads (
    id SERIAL PRIMARY KEY,
    company_name VARCHAR(255),
    intent_score INT,
    enriched_data JSONB,
    converted_to_client_id INT REFERENCES clients(id),
    status VARCHAR(50) -- new, contacted, qualified, converted
);

-- Clients (SaintSal)
CREATE TABLE clients (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE,
    auth_provider VARCHAR(50), -- google, email, etc.
    created_from_lead_id INT REFERENCES leads(id),
    status VARCHAR(50) -- active, approved, declined
);

-- Applications (Credit pulls, loans, etc.)
CREATE TABLE applications (
    id SERIAL PRIMARY KEY,
    client_id INT REFERENCES clients(id),
    application_type VARCHAR(100), -- working_capital, sba_loan, etc.
    status VARCHAR(100), -- draft, submitted, in_review, approved, declined
    credit_score INT,
    credit_pulled_at TIMESTAMP,
    amount_requested DECIMAL(15, 2),
    application_data JSONB -- all form fields
);

-- Documents (File uploads)
CREATE TABLE documents (
    id SERIAL PRIMARY KEY,
    client_id INT REFERENCES clients(id),
    application_id INT REFERENCES applications(id),
    document_type VARCHAR(100), -- tax_return, bank_statement, etc.
    file_path VARCHAR(500),
    uploaded_at TIMESTAMP,
    reviewed_by VARCHAR(100), -- agent name
    status VARCHAR(50) -- pending, approved, rejected
);

-- Communications (All interactions)
CREATE TABLE communications (
    id SERIAL PRIMARY KEY,
    client_id INT REFERENCES clients(id),
    lead_id INT REFERENCES leads(id),
    communication_type VARCHAR(50), -- call, email, sms, chat
    direction VARCHAR(20), -- inbound, outbound
    body TEXT,
    ai_generated BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP,
    metadata JSONB -- call duration, email open, etc.
);

-- Deals (Pipeline management)
CREATE TABLE deals (
    id SERIAL PRIMARY KEY,
    client_id INT REFERENCES clients(id),
    lead_id INT REFERENCES leads(id),
    application_id INT REFERENCES applications(id),
    stage VARCHAR(100), -- lead, contact, app, credit, approved, closed
    amount DECIMAL(15, 2),
    probability INT, -- 0-100
    expected_close_date DATE,
    assigned_to VARCHAR(100), -- agent name
    notes TEXT
);
```

---

## 🚀 **INTEGRATION POINTS**

### **What We Need to Connect:**

1. **Auth System**
   - PartnerTech.ai: Agent login (Replit auth or custom)
   - SaintSal: Client login (existing - Google, email, etc.)
   - Shared: Admin can see both sides

2. **Real-Time Sync**
   - Webhooks from SaintSal → PartnerTech.ai
   - Database triggers for instant updates
   - WebSocket connections for live dashboard

3. **File Storage**
   - Replit Object Storage for documents
   - Shared access between both platforms
   - Secure URLs with time-limited access

4. **APIs to Build**
   - `/api/leads/*` - Lead management
   - `/api/clients/*` - Client data (read from SaintSal)
   - `/api/applications/*` - Application CRUD
   - `/api/documents/*` - File upload/download
   - `/api/communications/*` - Messaging
   - `/api/credit-pull/*` - Credit bureau integration
   - `/api/webhooks/*` - SaintSal → PartnerTech sync

---

## 🎬 **NEXT STEPS (Priority Order)**

### **Phase 1: Core Agent Dashboard (This Week)**
1. ✅ Unified view: Leads + Clients + Deals
2. ✅ Real-time activity feed
3. ✅ Click-to-call/email/SMS from dashboard
4. ✅ Document review interface
5. ✅ Application status tracking

### **Phase 2: SaintSal Integration (Week 2)**
1. ✅ Connect to existing client hub database
2. ✅ Webhook receivers for real-time sync
3. ✅ Document upload notifications
4. ✅ Application submission alerts
5. ✅ Client messaging integration

### **Phase 3: Automation (Week 3)**
1. ✅ ElevenLabs AI agent (949-997-2097)
2. ✅ Automated email sequences (Resend)
3. ✅ SMS drip campaigns (Twilio)
4. ✅ Credit pull automation
5. ✅ Document reminder workflows

### **Phase 4: Advanced Features (Week 4+)**
1. ✅ Apollo.io lead enrichment (when ready)
2. ✅ AI document extraction (Azure AI)
3. ✅ Predictive deal scoring (ML)
4. ✅ Performance analytics
5. ✅ Multi-agent support

---

## 🏆 **THE END GOAL**

**Fully Automated AI Brokerage:**
- Agents focus on HIGH-VALUE tasks (closing deals, relationships)
- AI handles EVERYTHING else (prospecting, follow-ups, documentation)
- Clients get 24/7 support and transparent process
- Real-time visibility into EVERY deal at EVERY stage
- ONE platform, ONE login, ZERO friction

**This is the future of commercial finance brokerage.** 🚀💰
