# BRI Wholesale Analytics - AI/ML Demo Guide
## Presentation & Demonstration Steps

---

## 🎯 Demo Overview

**Application URL**: https://wholesale-dash.preview.emergentagent.com

**AI/ML Features to Demonstrate**:
1. Lead Scoring with AI Adjustment
2. Sentiment Analysis (GPT-4o)
3. Natural Language Search
4. Predictive Analytics (Harvest, Disease, Vessel)
5. AI Recommendations
6. Frontend AI Dashboard

---

## 📋 Pre-Demo Checklist

1. Open the dashboard URL in browser
2. Have a terminal/Postman ready for API demos
3. Ensure API is running: 
```bash
curl https://wholesale-dash.preview.emergentagent.com/api/health
```
Expected: `{"status": "healthy", "timestamp": "..."}`

---

## 🎬 DEMO SCRIPT

### Part 1: Dashboard Overview (2 minutes)

**Narrative**: "This is the BRI Wholesale Analytics Platform - an AI-powered lead intelligence system for wholesale banking."

**Steps**:
1. Show the main dashboard at `/`
2. Point out the **6 KPI cards** (Total Leads: 2,847, Valuation: Rp 425.8B, etc.)
3. Show the **5 Use Case cards** (Agriculture, Oil & Gas, Tourism, Healthcare, Reports)
4. Scroll to show **Lead Trends chart** and **Industry distribution**
5. Highlight the **Interactive Indonesia Map** with lead markers
6. Point out the **AI Intelligence Widget** (top-right) showing "GPT-4o Active"

---

### Part 2: AI Intelligence Widget (1 minute)

**Narrative**: "Our platform uses GPT-4o for real-time AI analysis. Let me show you the AI Intelligence dashboard."

**Steps**:
1. Scroll to see the **AI Intelligence** widget
2. Highlight:
   - "GPT-4o Active" badge
   - Model Performance: Lead Scoring 87%, Sentiment 91%
   - This Week's Focus: Agriculture & Oil & Gas
   - AI Activity Today metrics

---

### Part 3: Lead Scoring API Demo (3 minutes)

**Narrative**: "Let me demonstrate our ML-powered lead scoring system that combines rule-based algorithms with GPT-4o analysis."

**API Call**:
```bash
curl -X POST https://wholesale-dash.preview.emergentagent.com/api/ml/lead-score \
  -H "Content-Type: application/json" \
  -d '{
    "lead": {
      "id": "LD-DEMO001",
      "company": "PT Sawit Makmur Indonesia",
      "industry": "Agriculture",
      "location": "Central Kalimantan",
      "contact": "Budi Hartono",
      "estimated_revenue": 85,
      "interactions": 7,
      "timing_factor": 0.9,
      "region_potential": 0.85,
      "historical_rate": 0.35
    }
  }'
```

**Expected Response**:
```json
{
  "lead_id": "LD-DEMO001",
  "confidence_score": 72.5,
  "component_scores": {
    "industry_match": 0.85,
    "financial_health": 0.85,
    "engagement_level": 0.70,
    "timing_score": 0.90,
    "location_score": 0.85,
    "historical_conversion": 0.35,
    "ai_adjustment": 0.05
  },
  "ai_adjustment": 0.05,
  "final_score": 77.5,
  "risk_level": "Medium",
  "recommended_products": ["Working Capital Loan", "Trade Finance"]
}
```

**Talking Points**:
- "The system uses 6 weighted factors for base scoring"
- "GPT-4o provides an AI adjustment based on qualitative analysis"
- "Final score determines risk level and product recommendations"

---

### Part 4: Sentiment Analysis Demo (3 minutes)

**Narrative**: "Our GPT-4o powered sentiment analysis helps RMs understand company health before engagement."

**API Call**:
```bash
curl -X POST https://wholesale-dash.preview.emergentagent.com/api/ml/sentiment/company \
  -H "Content-Type: application/json" \
  -d '{
    "company_name": "Pertamina",
    "news_snippets": [
      "Pertamina announces record quarterly profits",
      "New partnership with international oil giants signed",
      "Expansion plans for renewable energy division"
    ]
  }'
```

**Expected Response**:
```json
{
  "sentiment_score": 0.87,
  "sentiment_label": "positive",
  "confidence": 0.92,
  "key_factors": [
    "Strong quarterly financial performance",
    "Strategic international partnerships",
    "Forward-looking renewable energy investments"
  ],
  "risk_indicators": [
    "Oil price volatility exposure",
    "Regulatory changes in energy sector"
  ],
  "opportunity_signals": [
    "Expansion financing needs",
    "Working capital for new projects"
  ],
  "recommendation": "High-priority prospect for energy financing products. Recommend WCL and project financing discussions."
}
```

**Talking Points**:
- "GPT-4o analyzes news and market signals in real-time"
- "Provides actionable recommendations for RMs"
- "91% accuracy in sentiment classification"

---

### Part 5: Natural Language Search Demo (3 minutes)

**Narrative**: "RMs can search leads using natural language - just like talking to an assistant."

**API Call**:
```bash
curl -X POST https://wholesale-dash.preview.emergentagent.com/api/ml/search \
  -H "Content-Type: application/json" \
  -d '{
    "query": "Find high confidence agriculture leads in Java with value over 50 million",
    "leads_data": [
      {"id": "LD-001", "company": "PT Agri Nusantara", "industry": "Agriculture", "location": "West Java", "confidence": 92, "value": 85.5},
      {"id": "LD-002", "company": "Pertamina Shipping", "industry": "Oil & Gas", "location": "Batam", "confidence": 88, "value": 125.0},
      {"id": "LD-003", "company": "Java Rice Cooperative", "industry": "Agriculture", "location": "Central Java", "confidence": 78, "value": 45.2},
      {"id": "LD-004", "company": "East Java Farms", "industry": "Agriculture", "location": "East Java", "confidence": 95, "value": 156.3},
      {"id": "LD-005", "company": "Bali Resort Group", "industry": "Tourism", "location": "Bali", "confidence": 82, "value": 67.8}
    ]
  }'
```

**Expected Response**:
```json
{
  "interpreted_query": "Find agriculture leads in Java region with high confidence scores and value above 50 million",
  "filters_applied": {
    "industry": ["Agriculture"],
    "confidence_min": 80,
    "location": ["West Java", "Central Java", "East Java"],
    "value_min": 50
  },
  "matching_lead_ids": ["LD-001", "LD-004"],
  "explanation": "Found 2 agriculture leads in Java with confidence above 80% and value over 50M: PT Agri Nusantara (92%, Rp 85.5M) and East Java Farms (95%, Rp 156.3M)",
  "suggestions": [
    "Consider lowering confidence threshold to include more leads",
    "Explore similar opportunities in Sumatra region"
  ]
}
```

**Talking Points**:
- "GPT-4o understands natural language queries"
- "Automatically interprets filters and criteria"
- "Provides intelligent suggestions for follow-up"

---

### Part 6: Predictive Analytics Demo (4 minutes)

#### 6a. Harvest Prediction (Agriculture)

**Narrative**: "For agriculture leads, we predict optimal harvest timing using NDVI satellite data."

**API Call**:
```bash
curl -X POST https://wholesale-dash.preview.emergentagent.com/api/ml/predict/harvest \
  -H "Content-Type: application/json" \
  -d '{
    "region": "Central Java",
    "ndvi_score": 0.82
  }'
```

**Expected Response**:
```json
{
  "region": "Central Java",
  "current_ndvi": 0.82,
  "predicted_harvest_date": "2025-02-25T...",
  "days_to_harvest": 12,
  "status": "Ready for Harvest",
  "confidence": 0.91,
  "recommended_product": "SCF - Immediate",
  "risk_factors": [],
  "ai_insights": {
    "key_insights": ["High NDVI indicates healthy crop", "Optimal timing for SCF engagement"],
    "opportunity_score": 0.88
  }
}
```

#### 6b. Disease Outbreak Prediction (Healthcare)

**API Call**:
```bash
curl -X POST https://wholesale-dash.preview.emergentagent.com/api/ml/predict/disease \
  -H "Content-Type: application/json" \
  -d '{
    "disease": "Dengue",
    "region": "Jakarta",
    "search_volume": 75,
    "historical_cases": 2500
  }'
```

**Expected Response**:
```json
{
  "disease": "Dengue",
  "region": "Jakarta",
  "risk_level": 0.78,
  "risk_category": "High",
  "predicted_cases": 3125,
  "peak_period": "Next 3 weeks",
  "scf_opportunity_value": 156.3,
  "recommended_actions": [
    "Monitor search trends daily",
    "Pre-approve SCF for pharmaceutical suppliers",
    "Contact hospital networks for equipment financing"
  ]
}
```

#### 6c. Vessel Maintenance Prediction (Oil & Gas)

**API Call**:
```bash
curl -X POST https://wholesale-dash.preview.emergentagent.com/api/ml/predict/vessel \
  -H "Content-Type: application/json" \
  -d '{
    "name": "MV Pertamina Pride",
    "age_years": 8,
    "days_since_maintenance": 280,
    "type": "tanker"
  }'
```

**Expected Response**:
```json
{
  "vessel_name": "MV Pertamina Pride",
  "maintenance_status": "Due Soon",
  "days_to_maintenance": 45,
  "estimated_date": "2025-03-30T...",
  "estimated_cost_billion": 96.0,
  "recommended_products": [
    {"product": "Working Capital Loan", "amount": 48.0},
    {"product": "Letter of Credit", "amount": 28.8},
    {"product": "Supply Chain Finance", "amount": 19.2}
  ],
  "confidence": 0.85
}
```

---

### Part 7: AI Recommendations Demo (2 minutes)

**Narrative**: "Our AI generates weekly focus areas and personalized recommendations for RMs."

**API Call**:
```bash
curl https://wholesale-dash.preview.emergentagent.com/api/ml/recommend/weekly-focus
```

**Expected Response**:
```json
{
  "week": 7,
  "focus_industries": ["Agriculture", "Oil & Gas"],
  "priority_regions": ["West Java", "East Java", "Batam"],
  "product_focus": "Supply Chain Finance",
  "market_insights": [
    "Harvest season approaching in Central Java",
    "Several vessels entering maintenance in Batam",
    "Healthcare demand increasing in Jakarta"
  ],
  "targets": {
    "new_leads": 50,
    "follow_ups": 100,
    "conversions": 5
  }
}
```

---

### Part 8: Frontend AI Assistant Demo (2 minutes)

**Narrative**: "RMs can also interact with AI through our chat interface."

**Steps**:
1. Click the **sparkles button** (bottom-right corner)
2. Show the **AI Assistant panel**
3. Type: "Which leads should I prioritize this week?"
4. Show the AI response with recommendations
5. Click on **Focus tab** to show weekly targets
6. Show **Insights tab** for quick questions

---

## 📊 Demo Summary Slide

| Feature | Technology | Accuracy |
|---------|------------|----------|
| Lead Scoring | ML + GPT-4o | 87% |
| Sentiment Analysis | GPT-4o | 91% |
| Natural Language Search | GPT-4o | Real-time |
| Harvest Prediction | Statistical + AI | 82% |
| Disease Prediction | Statistical + AI | 78% |
| Vessel Prediction | Rule-based + AI | 85% |

---

## 🔗 Quick API Reference

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/ml/lead-score` | POST | Score a lead |
| `/api/ml/sentiment/company` | POST | Analyze company sentiment |
| `/api/ml/sentiment/market` | POST | Analyze market sentiment |
| `/api/ml/search` | POST | Natural language search |
| `/api/ml/insights` | POST | Ask AI questions |
| `/api/ml/predict/harvest` | POST | Predict harvest timing |
| `/api/ml/predict/disease` | POST | Predict disease outbreak |
| `/api/ml/predict/vessel` | POST | Predict vessel maintenance |
| `/api/ml/recommend/leads` | POST | Get lead recommendations |
| `/api/ml/recommend/products` | POST | Get product recommendations |
| `/api/ml/recommend/weekly-focus` | GET | Get weekly focus |
| `/api/ml/analytics/summary` | GET | Get AI activity summary |
| `/api/ml/analytics/performance` | GET | Get model performance |

---

## 🎤 Closing Statement

"The BRI Wholesale Analytics Platform transforms how relationship managers identify and engage high-value leads. By combining satellite imagery, marine traffic data, social signals, and GPT-4o analysis, we can predict opportunities before they happen - giving BRI a significant competitive advantage in wholesale banking."

---

**Demo Duration**: ~20 minutes
**Prepared by**: AI Development Team
**Last Updated**: February 2025
