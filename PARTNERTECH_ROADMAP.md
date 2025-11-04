# PartnerTech.ai Enhancement Roadmap
## Making Intent Data THE Competitive Advantage

---

## 🎯 **THE VISION**

PartnerTech.ai needs to track **18+ intent signals** in real-time, giving your agents laser-focused leads that are READY to buy. This is what separates you from Seamless.ai and Intent.com.

---

## 📊 **DEEP INTENT SIGNALS (What We Need to Track)**

### **Tier 1: High-Intent Buying Signals** (Score: 80-100)
1. **Active Job Postings** - Hiring CFO, Controller, Finance Manager = Need capital
2. **Funding Announcements** - Just raised Series A/B = Need growth capital
3. **New Office Lease** - Expansion = Equipment financing needs
4. **Technology Purchases** - New CRM/ERP = Cash flow needs
5. **Website Updates** - New "Careers" or "Investors" page = Growth mode
6. **LinkedIn Activity** - CEO posting about "scaling up" = Active buyer

### **Tier 2: Medium-Intent Signals** (Score: 60-79)
7. **Technographic Changes** - New tech stack = Budget allocated
8. **Executive Changes** - New CFO/CEO = New buying cycle
9. **Revenue Growth** - YoY growth >20% = Need working capital
10. **Government Contracts** - New contracts = Need invoice factoring
11. **Industry Certifications** - New licenses = Expansion mode
12. **Trade Show Attendance** - At industry events = Active buyers

### **Tier 3: Early-Stage Signals** (Score: 40-59)
13. **Company Age** - 2-5 years = Prime for first growth loan
14. **Employee Growth** - Hiring 10+ people = Payroll needs
15. **Website Traffic Spike** - 50%+ increase = Growing demand
16. **Social Media Activity** - Posting about expansion = Building awareness
17. **Local News Mentions** - PR activity = Credibility building
18. **Partnership Announcements** - New partnerships = Capital needs

### **Tier 4: Background Signals** (Score: 0-39)
- Company firmographics (revenue, employees, location)
- Industry vertical and sub-vertical
- Credit score ranges
- Years in business
- Ownership structure

---

## 🔧 **TECHNICAL ARCHITECTURE - 24/7 AGENT SYSTEM**

### **System Flow:**
```
External APIs (Apollo/ZoomInfo/Clearbit)
    ↓
Lead Enrichment Worker (runs every 15 min)
    ↓
Intent Signal Processor (Claude AI analysis)
    ↓
Intent Score Calculator (multi-signal algorithm)
    ↓
PostgreSQL Database (enriched_data JSONB)
    ↓
Agent Dashboard (prioritized leads)
    ↓
AI Agent Outreach (ElevenLabs voice + SMS + Email)
```

---

## 💾 **DATABASE SCHEMA ENHANCEMENTS**

### **Current `leads` table enriched_data field should contain:**

```json
{
  "intent_signals": {
    "job_postings": {
      "count": 5,
      "roles": ["CFO", "Controller"],
      "detected_at": "2025-11-03T10:00:00Z",
      "signal_score": 25
    },
    "funding_events": {
      "latest_round": "Series A",
      "amount": "$5M",
      "date": "2025-10-15",
      "signal_score": 30
    },
    "tech_stack_changes": {
      "new_tools": ["Salesforce", "NetSuite"],
      "detected_at": "2025-11-01T08:00:00Z",
      "signal_score": 15
    },
    "website_activity": {
      "traffic_change": "+45%",
      "new_pages": ["/investors", "/careers"],
      "signal_score": 10
    },
    "executive_changes": {
      "new_hires": [
        {
          "role": "CFO",
          "name": "John Smith",
          "hired_date": "2025-10-20",
          "linkedin": "https://linkedin.com/in/johnsmith"
        }
      ],
      "signal_score": 20
    }
  },
  "company_intelligence": {
    "revenue": "$5M-$10M",
    "employee_count": 45,
    "growth_rate": "32% YoY",
    "credit_score_range": "680-720",
    "years_in_business": 4,
    "industry_vertical": "SaaS",
    "sub_vertical": "B2B Marketing Automation"
  },
  "contact_intelligence": {
    "decision_maker": true,
    "title": "CEO & Founder",
    "linkedin_connections": 1200,
    "recent_posts": [
      {
        "platform": "LinkedIn",
        "topic": "Scaling operations",
        "date": "2025-10-28",
        "sentiment": "positive"
      }
    ]
  },
  "last_enriched": "2025-11-03T14:30:00Z",
  "data_sources": ["Apollo.io", "ZoomInfo", "Clearbit", "LinkedIn"]
}
```

### **New table: `intent_signal_history`**
Track signal changes over time for trend analysis:

```sql
CREATE TABLE intent_signal_history (
    id SERIAL PRIMARY KEY,
    lead_id INT REFERENCES leads(id) ON DELETE CASCADE,
    signal_type VARCHAR(100) NOT NULL,
    signal_value JSONB NOT NULL,
    signal_score INT NOT NULL,
    detected_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    data_source VARCHAR(100)
);

CREATE INDEX idx_signal_history_lead ON intent_signal_history(lead_id);
CREATE INDEX idx_signal_history_type ON intent_signal_history(signal_type);
CREATE INDEX idx_signal_detected ON intent_signal_history(detected_at DESC);
```

---

## 🤖 **24/7 AGENT AUTOMATION WORKFLOWS**

### **Workflow 1: Lead Enrichment Loop** (runs every 15 minutes)
```typescript
// Pseudo-code
Every 15 minutes:
  1. Get top 50 leads with oldest enrichment date
  2. For each lead:
     - Call Apollo.io for company data
     - Call ZoomInfo for contact intel
     - Call Clearbit for tech stack
     - Scrape LinkedIn for job postings
  3. Process all signals through Claude AI
  4. Calculate new intent score
  5. Update database
  6. Trigger high-priority alerts if score jumps >20 points
```

### **Workflow 2: Intent Score Recalculation** (runs every hour)
```typescript
Every hour:
  1. Recalculate intent scores based on signal age
  2. Decay old signals (job posting from 6 months ago = less valuable)
  3. Boost recent signals (funding round last week = HOT)
  4. Update lead priority rankings
```

### **Workflow 3: Automated Outreach** (runs continuously)
```typescript
Continuous monitoring:
  1. When intent_score jumps above 80:
     - Assign to best available agent
     - Send personalized email (Claude-generated)
     - Schedule AI voice call (ElevenLabs)
     - Add to SMS drip sequence
  2. Log all interactions
  3. Track response rates
  4. Adjust messaging based on performance
```

### **Workflow 4: Signal Detection** (runs every 6 hours)
```typescript
Every 6 hours:
  1. Check for new funding announcements (Crunchbase API)
  2. Monitor job boards for hiring activity
  3. Scrape company websites for changes
  4. Track LinkedIn executive movements
  5. Monitor industry news mentions
  6. Update enriched_data with new signals
```

---

## 🔌 **EXTERNAL DATA INTEGRATIONS NEEDED**

### **Tier 1 (Must Have - for MVP):**
1. **Apollo.io** - B2B contact data and company intelligence
   - Cost: ~$99/mo for 1,000 enrichments/month
   - API: https://apolloio.github.io/apollo-api-docs/

2. **Clearbit** - Real-time company enrichment
   - Cost: ~$99/mo for enrichment API
   - API: https://clearbit.com/docs

### **Tier 2 (High Value - add within 30 days):**
3. **ZoomInfo** - Deep B2B intelligence + intent data
   - Cost: ~$15k/year (enterprise)
   - API: https://api-docs.zoominfo.com/

4. **LinkedIn Sales Navigator API** - Job postings, executive moves
   - Cost: ~$99/mo per seat
   - API: Via LinkedIn integration

### **Tier 3 (Nice to Have - add later):**
5. **Crunchbase** - Funding data
6. **BuiltWith** - Tech stack detection
7. **SimilarWeb** - Website traffic data
8. **Hunter.io** - Email verification

---

## 📈 **INTENT SCORING ALGORITHM**

### **Formula:**
```
Final Intent Score = 
  (High-Intent Signals × 2.0) +
  (Medium-Intent Signals × 1.5) +
  (Early-Stage Signals × 1.0) +
  (Background Signals × 0.5) +
  (Recency Multiplier × 1.5)

Where:
- Recency Multiplier = 1.0 if signal < 7 days old
                     = 0.8 if signal < 30 days old
                     = 0.5 if signal < 90 days old
                     = 0.2 if signal > 90 days old
```

### **Example Calculation:**
```
Company: "TechStart Inc"

Signals detected:
- Posted CFO job (High-Intent, 7 days ago): 25 points × 2.0 × 1.0 = 50
- Raised $5M Series A (High-Intent, 14 days ago): 30 points × 2.0 × 0.8 = 48
- Hired 10 people (Medium-Intent, 30 days ago): 15 points × 1.5 × 0.8 = 18
- Revenue $5M-$10M (Background): 10 points × 0.5 = 5

Total Intent Score: 50 + 48 + 18 + 5 = 121 → Capped at 100

Result: HIGH PRIORITY LEAD ✅
```

---

## 🎯 **COMPETITIVE ADVANTAGES**

### **vs. Seamless.ai:**
- ❌ They: Basic contact data, static scores
- ✅ You: Multi-signal intent tracking, real-time updates

### **vs. Intent.com:**
- ❌ They: Generic intent signals
- ✅ You: Custom signals for commercial lending/real estate

### **vs. ZoomInfo:**
- ❌ They: Expensive ($15k+/year), generic
- ✅ You: Affordable, hyper-focused on your verticals

---

## 🚀 **IMPLEMENTATION PHASES**

### **Phase 1 (Week 1-2): Foundation**
- ✅ Set up Apollo.io integration
- ✅ Build lead enrichment API endpoint
- ✅ Implement intent score calculator
- ✅ Add signal tracking to database

### **Phase 2 (Week 3-4): Automation**
- ✅ Build 15-minute enrichment worker
- ✅ Create Claude AI signal analyzer
- ✅ Set up automated scoring
- ✅ Add dashboard for agents

### **Phase 3 (Week 5-6): Advanced Features**
- ✅ ZoomInfo integration
- ✅ Automated outreach workflows
- ✅ Agent performance tracking
- ✅ A/B testing for messaging

### **Phase 4 (Month 2+): Scale**
- ✅ Add LinkedIn scraping
- ✅ Website change detection
- ✅ Predictive lead scoring (ML model)
- ✅ Multi-channel attribution

---

## 💰 **ESTIMATED COSTS (Monthly)**

| Service | Cost | Value |
|---------|------|-------|
| Apollo.io (1000 enrichments) | $99 | Company data |
| Clearbit Enrichment | $99 | Real-time data |
| ZoomInfo (optional) | $1,250 | Deep intent |
| Replit AI (Claude calls) | ~$50 | Signal analysis |
| **Total Base** | **~$250/mo** | **High-quality leads** |
| **Total with ZoomInfo** | **~$1,500/mo** | **Enterprise-grade** |

**ROI:** If each high-intent lead closes at $10k commission, you only need 1 deal per month to 10x your investment.

---

## 🎬 **NEXT STEPS**

1. **Choose data provider** - Start with Apollo.io ($99/mo)
2. **Build enrichment API** - Create `/api/leads/enrich` endpoint
3. **Set up worker** - Cron job or Replit scheduled workflow
4. **Test with 100 leads** - Validate scoring accuracy
5. **Train agents** - Show them how to use intent signals
6. **Iterate based on conversions** - Adjust scoring algorithm

---

## 📊 **SUCCESS METRICS**

- **Lead Quality**: % of high-intent leads that respond
- **Conversion Rate**: % of enriched leads → closed deals
- **Time to Close**: Days from lead discovery → deal close
- **Agent Efficiency**: Deals per agent per month
- **Data Freshness**: Average age of intent signals
- **Signal Accuracy**: % of signals that predict buying behavior

---

## 🔥 **THE BOTTOM LINE**

**Current State:** Basic lead database
**Target State:** AI-powered intent engine that prints money

**The differentiator is DEPTH:**
- Not just "they visited our website" (surface-level)
- But "they just hired a CFO, raised $5M, posted finance jobs, and their CEO is posting about scaling on LinkedIn" (DEEP intent)

**This is how you WIN.** 🚀
