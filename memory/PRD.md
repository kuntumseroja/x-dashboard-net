# BRI Wholesale Analytics Platform - Product Requirements Document

## Overview
AI-powered lead intelligence system for Bank Rakyat Indonesia (BRI) wholesale banking operations. The platform correlates 50+ external data sources including satellite imagery, telco data, marine traffic, and social media signals to identify high-intent leads.

## Version 2.0 - AI/ML Integration

### NEW: AI/ML Backend Features

#### 1. Lead Scoring with ML (POST /api/ml/lead-score)
- **Rule-based scoring** with weighted factors:
  - Industry match (15%)
  - Financial health (20%)
  - Engagement level (15%)
  - Timing score (15%)
  - Location score (10%)
  - Historical conversion (15%)
  - AI adjustment (10%)
- **AI-powered adjustment** via GPT-4o for qualitative analysis
- Returns: confidence_score, component_scores, ai_adjustment, final_score, risk_level, recommended_products

#### 2. Sentiment Analysis (POST /api/ml/sentiment/company)
- **GPT-4o powered** company sentiment analysis
- Analyzes news snippets and market signals
- Returns: sentiment_score, sentiment_label, key_factors, risk_indicators, opportunity_signals, recommendation

#### 3. Natural Language Search (POST /api/ml/search)
- **GPT-4o powered** natural language lead search
- Query examples: "Show me high confidence agriculture leads"
- Returns: interpreted_query, filters_applied, matching_lead_ids, explanation, suggestions

#### 4. Predictive Analytics
- **Harvest Prediction** (POST /api/ml/predict/harvest)
  - Uses NDVI scores + seasonal patterns
  - Returns: predicted_harvest_date, days_to_harvest, recommended_product, risk_factors
  
- **Disease Outbreak Prediction** (POST /api/ml/predict/disease)
  - Analyzes search trends + historical data
  - Returns: risk_level, predicted_cases, scf_opportunity_value, recommended_actions

- **Vessel Maintenance Prediction** (POST /api/ml/predict/vessel)
  - Predicts maintenance needs based on vessel age and history
  - Returns: maintenance_status, estimated_cost, recommended_products

#### 5. AI Recommendations (POST /api/ml/recommend/*)
- **Lead Recommendations**: Personalized lead prioritization for RMs
- **Product Recommendations**: Best-fit banking products for each lead
- **Talking Points**: AI-generated meeting preparation
- **Weekly Focus**: AI-generated weekly priorities and market insights

#### 6. ML Analytics Dashboard
- Model performance metrics (accuracy, precision, recall)
- AI activity tracking (scores, sentiments, predictions, searches)
- Real-time model status

### Frontend AI Components

#### AI Intelligence Widget
- Displays on main dashboard
- Shows: GPT-4o Active status, Model Performance (87% Lead Scoring, 91% Sentiment)
- This Week's Focus with industries and product recommendations
- AI Activity Today metrics
- AI Market Insights

#### AI Assistant (Floating Chat)
- GPT-4o powered conversational interface
- Natural language search for leads
- Insights and recommendations
- Weekly focus and targets
- Accessible via sparkles button (bottom-right)

## Key Features Implemented

### 1. Executive Dashboard (/)
- **KPI Cards**: Total Leads (2,847), Valuation (Rp 425.8B), High Confidence (842), Conversion Rate (24.7%), Avg Deal Size (Rp 52.3M), Active RMs (156)
- **Use Case Overview**: 5 industry-specific cards with leads count, potential value, and growth rates
- **Lead Trends Chart**: Area chart showing lead and conversion trends over time
- **Industry Distribution**: Horizontal bar chart by industry
- **Interactive Mini Map**: Indonesia map with lead markers
- **Active Alerts Widget**: Real-time alerts for high-confidence leads, weather, vessels, tourism
- **Top Performing RMs**: Team performance visualization with progress bars

### 2. Lead Intelligence Map (/map)
- **Interactive Leaflet Map**: Full Indonesia view with zoom/pan controls
- **Lead Markers**: Color-coded by industry with confidence-based borders
- **Province Markers**: Sized by lead density
- **Filters**: Search, industry dropdown, confidence slider (0-100%)
- **View Toggle**: Switch between lead markers and province view
- **Sidebar**: Lead details, industry summary, top provinces list

### 3. Use Cases (/use-cases)
- **Agriculture Intelligence** (/use-cases/agriculture)
  - NDVI monitoring via Google Earth Engine
  - Weather alerts from BMKG
  - Harvest prediction
  - SCF opportunity pipeline (Planting, Growing, Harvesting phases)

- **Oil & Gas Vessel Tracking** (/use-cases/oil-gas)
  - Live AIS vessel tracking
  - Maintenance status detection (Moored, NUC, Dry-docked)
  - Port activity monitoring
  - Financing products: WCL, LC, SCF, Investment, Bank Guarantee

- **Leisure & Tourism** (/use-cases/tourism)
  - Social media trend analysis (Instagram, Twitter, TikTok)
  - Emerging hotspot detection
  - Visitor demographics
  - Investment opportunity cards

- **Healthcare Demand** (/use-cases/healthcare)
  - Disease outbreak prediction
  - Google Trends health monitoring
  - Pharmaceutical supplier leads
  - Pre-approved SCF opportunities

- **Annual Reports** (/use-cases/reports)
  - Credit takeover opportunities
  - Payroll migration detection
  - Company sentiment analysis
  - Summary dashboards

### 4. Analytics & Reports (/analytics)
- **KPI Summary**: Total Leads, Conversion Rate, Avg Response Time, Total Value
- **Tabs**: Overview, Lead Analytics, Team Performance, Industry Analysis
- **Charts**: Lead Trends, Monthly Value, Lead Funnel, Industry Breakdown
- **Team Performance Table**: RM performance metrics with conversion rates

### 5. Settings (/settings)
- **Profile**: Personal information management
- **Notifications**: Alert preferences by use case
- **Appearance**: Theme and language settings
- **Integrations**: External data source connections
- **Security**: 2FA, session timeout, API keys

## Technical Stack
- **Frontend**: React 19, Tailwind CSS, shadcn/ui components
- **Mapping**: React-Leaflet with OpenStreetMap tiles
- **Charts**: Recharts library
- **Routing**: React Router DOM v7
- **State**: React hooks (useState)

## Design System
- **Color Theme**: Navy Blue corporate banking palette (HSL 217, 91%, 32%)
- **Typography**: Inter for body, Space Grotesk for headings
- **Shadows**: Multiple elevation levels for depth
- **Animations**: Fade-in, slide-up transitions

## Data Sources (Mocked)
- Google Earth Engine (NDVI)
- MarineTraffic API (AIS)
- BMKG Weather API
- Telco Partner Data Feeds
- Social Media APIs
- LinkedIn Company Data

## Success Metrics Targets
- Lead Conversion Rate: 25%
- Cost per Acquisition: -30%
- Time to First Contact: < 48 hours
- System Uptime: 99.5%

## Notes
- **All data is MOCKED** for prototype demonstration
- No backend integration - frontend-only prototype
- Leaflet map uses free OpenStreetMap tiles
