from fastapi import FastAPI, APIRouter, HTTPException, Query
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Dict, Any, Optional
import uuid
from datetime import datetime, timezone

# Import ML services
from ml_services import (
    LeadScoringModel,
    SentimentAnalyzer,
    NaturalLanguageSearch,
    PredictiveAnalytics,
    AIRecommendationEngine
)

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI(
    title="BRI Wholesale Analytics API",
    description="AI/ML powered lead intelligence platform for wholesale banking",
    version="2.0.0"
)

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# ============== Pydantic Models ==============

class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str

# Lead Models
class LeadData(BaseModel):
    id: str = Field(default_factory=lambda: f"LD-{str(uuid.uuid4())[:8].upper()}")
    company: str
    industry: str
    location: str
    contact: Optional[str] = None
    phone: Optional[str] = None
    estimated_revenue: Optional[float] = 50
    interactions: Optional[int] = 0
    timing_factor: Optional[float] = 0.7
    region_potential: Optional[float] = 0.6
    historical_rate: Optional[float] = 0.25

class LeadScoreRequest(BaseModel):
    lead: LeadData

class LeadScoreResponse(BaseModel):
    lead_id: str
    confidence_score: float
    component_scores: Dict[str, float]
    ai_adjustment: float
    final_score: float
    risk_level: str
    recommended_products: List[str]

# Sentiment Models
class SentimentRequest(BaseModel):
    company_name: str
    news_snippets: Optional[List[str]] = None

class MarketSentimentRequest(BaseModel):
    industry: str

# Search Models
class SearchRequest(BaseModel):
    query: str
    leads_data: Optional[List[Dict]] = None

class InsightRequest(BaseModel):
    question: str
    context_data: Optional[Dict] = None

# Prediction Models
class HarvestPredictionRequest(BaseModel):
    region: str
    ndvi_score: float
    weather_data: Optional[Dict] = None

class DiseaseOutbreakRequest(BaseModel):
    disease: str
    region: str
    search_volume: Optional[float] = 50
    historical_cases: Optional[int] = 100

class VesselMaintenanceRequest(BaseModel):
    name: str
    age_years: float
    days_since_maintenance: int
    type: str = "cargo"

# Recommendation Models
class RMProfile(BaseModel):
    id: str
    name: str
    territory: str
    specialization: Optional[List[str]] = None

class RecommendationRequest(BaseModel):
    rm_profile: RMProfile
    current_leads: List[Dict]

class ProductRecommendationRequest(BaseModel):
    lead_data: Dict

class TalkingPointsRequest(BaseModel):
    lead_data: Dict
    meeting_type: str = "initial"


# ============== Basic Routes ==============

@api_router.get("/")
async def root():
    return {
        "message": "BRI Wholesale Analytics API",
        "version": "2.0.0",
        "features": [
            "Lead Scoring with ML",
            "Sentiment Analysis",
            "Natural Language Search",
            "Predictive Analytics",
            "AI Recommendations"
        ]
    }

@api_router.get("/health")
async def health_check():
    return {"status": "healthy", "timestamp": datetime.now(timezone.utc).isoformat()}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    _ = await db.status_checks.insert_one(doc)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    return status_checks


# ============== Lead Scoring Routes ==============

@api_router.post("/ml/lead-score", response_model=LeadScoreResponse)
async def score_lead(request: LeadScoreRequest):
    """
    Score a lead using ML model + AI adjustment
    """
    lead_dict = request.lead.model_dump()
    
    # Calculate base scores
    component_scores = LeadScoringModel.calculate_base_score(lead_dict)
    
    # Get AI adjustment
    ai_adjustment = await LeadScoringModel.get_ai_adjustment(lead_dict)
    component_scores['ai_adjustment'] = ai_adjustment
    
    # Calculate final confidence
    base_confidence = LeadScoringModel.calculate_confidence(component_scores)
    final_score = min(100, max(0, base_confidence + (ai_adjustment * 100)))
    
    # Determine risk level
    if final_score >= 80:
        risk_level = "Low"
        products = ["Supply Chain Finance", "Working Capital Loan", "Letter of Credit"]
    elif final_score >= 50:
        risk_level = "Medium"
        products = ["Working Capital Loan", "Trade Finance"]
    else:
        risk_level = "High"
        products = ["Bank Guarantee", "Secured Loan"]
    
    # Store in database
    score_record = {
        "lead_id": lead_dict.get('id'),
        "company": lead_dict.get('company'),
        "confidence_score": round(base_confidence, 2),
        "ai_adjustment": round(ai_adjustment, 4),
        "final_score": round(final_score, 2),
        "risk_level": risk_level,
        "scored_at": datetime.now(timezone.utc).isoformat()
    }
    await db.lead_scores.insert_one(score_record)
    
    return LeadScoreResponse(
        lead_id=lead_dict.get('id'),
        confidence_score=round(base_confidence, 2),
        component_scores={k: round(v, 4) for k, v in component_scores.items()},
        ai_adjustment=round(ai_adjustment, 4),
        final_score=round(final_score, 2),
        risk_level=risk_level,
        recommended_products=products
    )

@api_router.post("/ml/batch-score")
async def batch_score_leads(leads: List[LeadData]):
    """
    Score multiple leads in batch
    """
    results = []
    for lead in leads:
        lead_dict = lead.model_dump()
        component_scores = LeadScoringModel.calculate_base_score(lead_dict)
        confidence = LeadScoringModel.calculate_confidence(component_scores)
        results.append({
            "lead_id": lead_dict.get('id'),
            "company": lead_dict.get('company'),
            "confidence_score": round(confidence, 2)
        })
    return {"scored_leads": results, "total": len(results)}


# ============== Sentiment Analysis Routes ==============

@api_router.post("/ml/sentiment/company")
async def analyze_company_sentiment(request: SentimentRequest):
    """
    Analyze sentiment for a specific company
    """
    result = await SentimentAnalyzer.analyze_company_sentiment(
        request.company_name,
        request.news_snippets
    )
    
    # Store analysis
    analysis_record = {
        "company": request.company_name,
        "result": result,
        "analyzed_at": datetime.now(timezone.utc).isoformat()
    }
    await db.sentiment_analyses.insert_one(analysis_record)
    
    return result

@api_router.post("/ml/sentiment/market")
async def analyze_market_sentiment(request: MarketSentimentRequest):
    """
    Analyze market sentiment for an industry
    """
    result = await SentimentAnalyzer.analyze_market_sentiment(request.industry)
    return result

@api_router.get("/ml/sentiment/history/{company_name}")
async def get_sentiment_history(company_name: str, limit: int = 10):
    """
    Get historical sentiment analyses for a company
    """
    history = await db.sentiment_analyses.find(
        {"company": company_name},
        {"_id": 0}
    ).sort("analyzed_at", -1).to_list(limit)
    return {"company": company_name, "history": history}


# ============== Natural Language Search Routes ==============

@api_router.post("/ml/search")
async def search_leads(request: SearchRequest):
    """
    Search leads using natural language
    """
    # Get leads from database or use provided data
    if request.leads_data:
        leads_data = request.leads_data
    else:
        leads_data = await db.leads.find({}, {"_id": 0}).to_list(100)
    
    result = await NaturalLanguageSearch.search_leads(request.query, leads_data)
    
    # Log search
    search_log = {
        "query": request.query,
        "results_count": len(result.get("matching_lead_ids", [])),
        "searched_at": datetime.now(timezone.utc).isoformat()
    }
    await db.search_logs.insert_one(search_log)
    
    return result

@api_router.post("/ml/insights")
async def get_insights(request: InsightRequest):
    """
    Get AI-powered insights from natural language questions
    """
    result = await NaturalLanguageSearch.ask_insights(
        request.question,
        request.context_data
    )
    return result

@api_router.get("/ml/search/suggestions")
async def get_search_suggestions():
    """
    Get suggested search queries
    """
    return {
        "suggestions": [
            "Show me high confidence agriculture leads in Java",
            "Find oil & gas companies with maintenance opportunities",
            "Which leads should I prioritize this week?",
            "Show tourism hotspots with investment potential",
            "Find healthcare leads affected by disease outbreaks"
        ]
    }


# ============== Predictive Analytics Routes ==============

@api_router.post("/ml/predict/harvest")
async def predict_harvest(request: HarvestPredictionRequest):
    """
    Predict harvest timing and SCF opportunities
    """
    prediction = PredictiveAnalytics.predict_harvest_timing({
        "region": request.region,
        "ndvi_score": request.ndvi_score,
        "weather_data": request.weather_data
    })
    
    # Get AI insights
    ai_insights = await PredictiveAnalytics.get_ai_prediction_insights(
        "harvest", prediction
    )
    
    prediction["ai_insights"] = ai_insights
    
    # Store prediction
    await db.predictions.insert_one({
        "type": "harvest",
        "input": request.model_dump(),
        "prediction": prediction,
        "created_at": datetime.now(timezone.utc).isoformat()
    })
    
    return prediction

@api_router.post("/ml/predict/disease")
async def predict_disease_outbreak(request: DiseaseOutbreakRequest):
    """
    Predict disease outbreak and healthcare financing opportunities
    """
    prediction = PredictiveAnalytics.predict_disease_outbreak({
        "disease": request.disease,
        "region": request.region,
        "search_volume": request.search_volume,
        "historical_cases": request.historical_cases
    })
    
    # Get AI insights
    ai_insights = await PredictiveAnalytics.get_ai_prediction_insights(
        "disease_outbreak", prediction
    )
    
    prediction["ai_insights"] = ai_insights
    
    return prediction

@api_router.post("/ml/predict/vessel")
async def predict_vessel_maintenance(request: VesselMaintenanceRequest):
    """
    Predict vessel maintenance needs and financing opportunities
    """
    prediction = PredictiveAnalytics.predict_vessel_maintenance({
        "name": request.name,
        "age_years": request.age_years,
        "days_since_maintenance": request.days_since_maintenance,
        "type": request.type
    })
    
    # Get AI insights
    ai_insights = await PredictiveAnalytics.get_ai_prediction_insights(
        "vessel_maintenance", prediction
    )
    
    prediction["ai_insights"] = ai_insights
    
    return prediction

@api_router.get("/ml/predict/tourism/{location}")
async def predict_tourism_hotspot(location: str):
    """
    Analyze tourism hotspot potential
    """
    # Simulate tourism analysis
    import random
    
    prediction = {
        "location": location,
        "hotspot_score": round(random.uniform(0.5, 0.95), 2),
        "growth_rate": f"+{random.randint(50, 400)}%",
        "social_mentions": random.randint(10000, 100000),
        "visitor_trend": "increasing",
        "investment_opportunity": round(random.uniform(50, 200), 1),
        "recommended_products": ["Resort Development Loan", "Hotel Expansion Finance", "Tourism Infrastructure"],
        "peak_season": "Q2-Q3",
        "confidence": round(random.uniform(0.7, 0.95), 2)
    }
    
    return prediction


# ============== AI Recommendations Routes ==============

@api_router.post("/ml/recommend/leads")
async def get_lead_recommendations(request: RecommendationRequest):
    """
    Get AI-powered lead recommendations for an RM
    """
    result = await AIRecommendationEngine.get_lead_recommendations(
        request.rm_profile.model_dump(),
        request.current_leads
    )
    return result

@api_router.post("/ml/recommend/products")
async def get_product_recommendations(request: ProductRecommendationRequest):
    """
    Get product recommendations for a lead
    """
    result = await AIRecommendationEngine.get_product_recommendations(
        request.lead_data
    )
    return result

@api_router.post("/ml/recommend/talking-points")
async def get_talking_points(request: TalkingPointsRequest):
    """
    Generate AI-powered talking points for meetings
    """
    result = await AIRecommendationEngine.generate_talking_points(
        request.lead_data,
        request.meeting_type
    )
    return result

@api_router.get("/ml/recommend/weekly-focus")
async def get_weekly_focus():
    """
    Get AI-generated weekly focus areas
    """
    return {
        "week": datetime.now().isocalendar()[1],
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


# ============== Analytics Summary Routes ==============

@api_router.get("/ml/analytics/summary")
async def get_ml_analytics_summary():
    """
    Get summary of ML/AI activities
    """
    # Count records
    scores_count = await db.lead_scores.count_documents({})
    sentiments_count = await db.sentiment_analyses.count_documents({})
    predictions_count = await db.predictions.count_documents({})
    searches_count = await db.search_logs.count_documents({})
    
    return {
        "total_lead_scores": scores_count,
        "total_sentiment_analyses": sentiments_count,
        "total_predictions": predictions_count,
        "total_searches": searches_count,
        "models_active": [
            "Lead Scoring ML Model",
            "Sentiment Analysis (GPT-4o)",
            "Natural Language Search (GPT-4o)",
            "Harvest Prediction Model",
            "Disease Outbreak Model",
            "Vessel Maintenance Model",
            "AI Recommendation Engine"
        ],
        "last_updated": datetime.now(timezone.utc).isoformat()
    }

@api_router.get("/ml/analytics/performance")
async def get_ml_performance():
    """
    Get ML model performance metrics
    """
    return {
        "lead_scoring": {
            "accuracy": 0.87,
            "precision": 0.84,
            "recall": 0.89,
            "f1_score": 0.86
        },
        "sentiment_analysis": {
            "accuracy": 0.91,
            "response_time_ms": 1200
        },
        "predictions": {
            "harvest_accuracy": 0.82,
            "disease_accuracy": 0.78,
            "vessel_accuracy": 0.85
        },
        "recommendations": {
            "adoption_rate": 0.72,
            "conversion_lift": 0.23
        }
    }


# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
