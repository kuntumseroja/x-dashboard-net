"""
AI/ML Services for BRI Wholesale Analytics Platform
- Lead Scoring with ML models
- Sentiment Analysis with OpenAI
- Natural Language Search
- Predictive Analytics
- AI Recommendations
"""

import os
import json
import random
import numpy as np
from datetime import datetime, timedelta
from typing import List, Dict, Any, Optional
from dotenv import load_dotenv

load_dotenv()

# Optional LLM integration (emergentintegrations may not be installed)
try:
    from emergentintegrations.llm.chat import LlmChat, UserMessage
    _LLM_AVAILABLE = True
except ImportError:
    LlmChat = UserMessage = None
    _LLM_AVAILABLE = False

# Get API key
EMERGENT_LLM_KEY = os.environ.get('EMERGENT_LLM_KEY')


class LeadScoringModel:
    """
    ML-based Lead Scoring Model
    Combines rule-based scoring with AI-powered insights
    """
    
    # Feature weights for rule-based scoring
    WEIGHTS = {
        'industry_match': 0.15,
        'financial_health': 0.20,
        'engagement_level': 0.15,
        'timing_score': 0.15,
        'location_score': 0.10,
        'historical_conversion': 0.15,
        'ai_adjustment': 0.10
    }
    
    # Industry priority scores
    INDUSTRY_SCORES = {
        'Agriculture': 0.85,
        'Oil & Gas': 0.90,
        'Tourism': 0.75,
        'Healthcare': 0.80,
        'Corporate': 0.70
    }
    
    @classmethod
    def calculate_base_score(cls, lead_data: Dict) -> Dict[str, float]:
        """Calculate rule-based component scores"""
        scores = {}
        
        # Industry match score
        industry = lead_data.get('industry', 'Corporate')
        scores['industry_match'] = cls.INDUSTRY_SCORES.get(industry, 0.5)
        
        # Financial health score (based on company size, revenue indicators)
        revenue_indicator = lead_data.get('estimated_revenue', 50)
        scores['financial_health'] = min(1.0, revenue_indicator / 100)
        
        # Engagement level (based on interactions, response rate)
        interactions = lead_data.get('interactions', 0)
        scores['engagement_level'] = min(1.0, interactions / 10)
        
        # Timing score (seasonality, market conditions)
        timing_factor = lead_data.get('timing_factor', 0.7)
        scores['timing_score'] = timing_factor
        
        # Location score (based on region potential)
        region_potential = lead_data.get('region_potential', 0.6)
        scores['location_score'] = region_potential
        
        # Historical conversion rate for similar leads
        historical = lead_data.get('historical_rate', 0.25)
        scores['historical_conversion'] = historical
        
        return scores
    
    @classmethod
    def calculate_confidence(cls, scores: Dict[str, float]) -> float:
        """Calculate final confidence score"""
        weighted_sum = sum(
            scores.get(key, 0) * weight 
            for key, weight in cls.WEIGHTS.items()
            if key != 'ai_adjustment'
        )
        # Normalize to 0-100 scale
        return min(100, max(0, weighted_sum * 100))
    
    @classmethod
    async def get_ai_adjustment(cls, lead_data: Dict) -> float:
        """Get AI-powered score adjustment based on qualitative factors"""
        if not _LLM_AVAILABLE or not EMERGENT_LLM_KEY:
            return 0.0
        try:
            chat = LlmChat(
                api_key=EMERGENT_LLM_KEY,
                session_id=f"lead-scoring-{lead_data.get('id', 'unknown')}",
                system_message="""You are an expert lead scoring analyst for a wholesale banking platform.
                Analyze the lead data and provide a score adjustment between -0.2 and +0.2.
                Consider qualitative factors like industry trends, company reputation, market timing.
                Respond with ONLY a JSON object: {"adjustment": <float>, "reasoning": "<brief explanation>"}"""
            ).with_model("openai", "gpt-4o")
            
            message = UserMessage(
                text=f"Analyze this lead for BRI Wholesale Banking and provide score adjustment:\n{json.dumps(lead_data, indent=2)}"
            )
            
            response = await chat.send_message(message)
            result = json.loads(response)
            return float(result.get('adjustment', 0))
        except Exception as e:
            print(f"AI adjustment error: {e}")
            return 0.0


class SentimentAnalyzer:
    """
    AI-powered Sentiment Analysis for companies and market signals
    """
    
    @classmethod
    async def analyze_company_sentiment(cls, company_name: str, news_snippets: List[str] = None) -> Dict:
        """Analyze sentiment for a company based on news and social signals"""
        if not _LLM_AVAILABLE or not EMERGENT_LLM_KEY:
            return {"sentiment_score": 0.5, "sentiment_label": "neutral", "confidence": 0.3,
                    "key_factors": ["LLM not configured"], "risk_indicators": [], "opportunity_signals": [],
                    "recommendation": "Manual review recommended"}
        try:
            chat = LlmChat(
                api_key=EMERGENT_LLM_KEY,
                session_id=f"sentiment-{company_name}",
                system_message="""You are a financial sentiment analyst for BRI Wholesale Banking.
                Analyze company sentiment based on provided information.
                Respond with ONLY a JSON object:
                {
                    "sentiment_score": <float 0-1>,
                    "sentiment_label": "positive" | "neutral" | "negative",
                    "confidence": <float 0-1>,
                    "key_factors": ["factor1", "factor2"],
                    "risk_indicators": ["risk1", "risk2"],
                    "opportunity_signals": ["signal1", "signal2"],
                    "recommendation": "<brief recommendation>"
                }"""
            ).with_model("openai", "gpt-4o")
            
            context = f"Company: {company_name}\n"
            if news_snippets:
                context += f"Recent news/signals:\n" + "\n".join(news_snippets[:5])
            else:
                context += "No specific news provided. Analyze based on general market knowledge."
            
            message = UserMessage(text=context)
            response = await chat.send_message(message)
            return json.loads(response)
        except Exception as e:
            print(f"Sentiment analysis error: {e}")
            return {
                "sentiment_score": 0.5,
                "sentiment_label": "neutral",
                "confidence": 0.3,
                "key_factors": ["Unable to analyze"],
                "risk_indicators": [],
                "opportunity_signals": [],
                "recommendation": "Manual review recommended"
            }
    
    @classmethod
    async def analyze_market_sentiment(cls, industry: str) -> Dict:
        """Analyze overall market sentiment for an industry"""
        if not _LLM_AVAILABLE or not EMERGENT_LLM_KEY:
            return {"industry": industry, "overall_sentiment": "neutral", "sentiment_score": 0.5,
                    "growth_outlook": "medium", "key_trends": [], "risks": [], "opportunities": [],
                    "recommended_products": []}
        try:
            chat = LlmChat(
                api_key=EMERGENT_LLM_KEY,
                session_id=f"market-sentiment-{industry}",
                system_message="""You are a market analyst for Indonesian wholesale banking sector.
                Analyze industry sentiment and outlook.
                Respond with ONLY a JSON object:
                {
                    "industry": "<industry>",
                    "overall_sentiment": "bullish" | "neutral" | "bearish",
                    "sentiment_score": <float 0-1>,
                    "growth_outlook": "high" | "medium" | "low",
                    "key_trends": ["trend1", "trend2"],
                    "risks": ["risk1", "risk2"],
                    "opportunities": ["opp1", "opp2"],
                    "recommended_products": ["product1", "product2"]
                }"""
            ).with_model("openai", "gpt-4o")
            
            message = UserMessage(
                text=f"Analyze the current market sentiment and outlook for the {industry} industry in Indonesia for wholesale banking opportunities."
            )
            response = await chat.send_message(message)
            return json.loads(response)
        except Exception as e:
            print(f"Market sentiment error: {e}")
            return {
                "industry": industry,
                "overall_sentiment": "neutral",
                "sentiment_score": 0.5,
                "growth_outlook": "medium",
                "key_trends": [],
                "risks": [],
                "opportunities": [],
                "recommended_products": []
            }


class NaturalLanguageSearch:
    """
    AI-powered natural language search for leads and insights
    """
    
    @classmethod
    def extract_json(cls, text: str) -> dict:
        """Extract JSON from text that may contain markdown or extra content"""
        import re
        # Try to find JSON in markdown code blocks
        json_match = re.search(r'```(?:json)?\s*(\{.*?\})\s*```', text, re.DOTALL)
        if json_match:
            return json.loads(json_match.group(1))
        # Try to find raw JSON object
        json_match = re.search(r'\{.*\}', text, re.DOTALL)
        if json_match:
            return json.loads(json_match.group(0))
        raise ValueError("No JSON found in response")
    
    @classmethod
    async def search_leads(cls, query: str, leads_data: List[Dict]) -> Dict:
        """Search leads using natural language query"""
        if not _LLM_AVAILABLE or not EMERGENT_LLM_KEY:
            return {"interpreted_query": query, "filters_applied": {}, "matching_lead_ids": [],
                    "explanation": "Natural language search requires LLM configuration", "suggestions": []}
        try:
            chat = LlmChat(
                api_key=EMERGENT_LLM_KEY,
                session_id=f"search-{datetime.now().timestamp()}",
                system_message="""You are a search assistant for BRI Wholesale Banking lead database.
                Given a natural language query and lead data, identify the most relevant leads.
                Respond with ONLY a valid JSON object (no markdown, no extra text):
                {
                    "interpreted_query": "<what you understood from the query>",
                    "filters_applied": {"industry": [], "confidence_min": null, "location": [], "value_min": null},
                    "matching_lead_ids": ["id1", "id2"],
                    "explanation": "<brief explanation of matches>",
                    "suggestions": ["suggestion1", "suggestion2"]
                }"""
            ).with_model("openai", "gpt-4o")
            
            # Prepare context with lead summaries
            leads_summary = [
                {
                    "id": l.get("id"),
                    "company": l.get("company"),
                    "industry": l.get("industry"),
                    "location": l.get("location"),
                    "confidence": l.get("confidence"),
                    "value": l.get("value")
                }
                for l in leads_data[:50]  # Limit to 50 leads for context
            ]
            
            message = UserMessage(
                text=f"Query: {query}\n\nAvailable leads:\n{json.dumps(leads_summary, indent=2)}"
            )
            response = await chat.send_message(message)
            return cls.extract_json(response)
        except Exception as e:
            print(f"Search error: {e}")
            return {
                "interpreted_query": query,
                "filters_applied": {},
                "matching_lead_ids": [],
                "explanation": f"Search error: {str(e)}",
                "suggestions": ["Try a more specific query"]
            }
    
    @classmethod
    async def ask_insights(cls, question: str, context_data: Dict = None) -> Dict:
        """Answer questions about leads, analytics, and insights"""
        if not _LLM_AVAILABLE or not EMERGENT_LLM_KEY:
            return {"answer": "LLM not configured", "confidence": 0, "data_points": [], "recommendations": [], "follow_up_questions": []}
        try:
            chat = LlmChat(
                api_key=EMERGENT_LLM_KEY,
                session_id=f"insights-{datetime.now().timestamp()}",
                system_message="""You are an AI analytics assistant for BRI Wholesale Banking.
                Answer questions about leads, market trends, and provide actionable insights.
                Respond with ONLY a valid JSON object (no markdown, no extra text):
                {
                    "answer": "<detailed answer>",
                    "confidence": <float 0-1>,
                    "data_points": ["point1", "point2"],
                    "recommendations": ["rec1", "rec2"],
                    "follow_up_questions": ["q1", "q2"]
                }"""
            ).with_model("openai", "gpt-4o")
            
            context = f"Question: {question}\n"
            if context_data:
                context += f"Context data:\n{json.dumps(context_data, indent=2)}"
            
            message = UserMessage(text=context)
            response = await chat.send_message(message)
            return cls.extract_json(response)
        except Exception as e:
            print(f"Insights error: {e}")
            return {
                "answer": "Unable to process question",
                "confidence": 0,
                "data_points": [],
                "recommendations": [],
                "follow_up_questions": []
            }


class PredictiveAnalytics:
    """
    Predictive models for various use cases
    Combines statistical models with AI-powered reasoning
    """
    
    @classmethod
    def predict_harvest_timing(cls, ndvi_data: Dict) -> Dict:
        """
        Predict optimal harvest timing based on NDVI and weather data
        Uses statistical model with seasonal patterns
        """
        current_ndvi = ndvi_data.get('ndvi_score', 0.5)
        region = ndvi_data.get('region', 'Unknown')
        month = datetime.now().month
        
        # Seasonal adjustment factors
        seasonal_factors = {
            1: 0.7, 2: 0.75, 3: 0.85, 4: 0.9, 5: 0.85, 6: 0.8,
            7: 0.75, 8: 0.8, 9: 0.9, 10: 0.95, 11: 0.85, 12: 0.75
        }
        
        # Calculate days to harvest based on NDVI
        if current_ndvi >= 0.8:
            base_days = random.randint(5, 15)
            status = "Ready for Harvest"
            opportunity = "SCF - Immediate"
        elif current_ndvi >= 0.6:
            base_days = random.randint(20, 40)
            status = "Growing"
            opportunity = "Working Capital"
        else:
            base_days = random.randint(60, 90)
            status = "Early Growth"
            opportunity = "Cultivation Loan"
        
        # Apply seasonal adjustment
        adjusted_days = int(base_days / seasonal_factors.get(month, 0.8))
        harvest_date = datetime.now() + timedelta(days=adjusted_days)
        
        # Confidence based on NDVI clarity
        confidence = min(0.95, 0.5 + current_ndvi * 0.5)
        
        return {
            "region": region,
            "current_ndvi": current_ndvi,
            "predicted_harvest_date": harvest_date.isoformat(),
            "days_to_harvest": adjusted_days,
            "status": status,
            "confidence": round(confidence, 2),
            "recommended_product": opportunity,
            "risk_factors": cls._get_harvest_risks(current_ndvi, month)
        }
    
    @classmethod
    def _get_harvest_risks(cls, ndvi: float, month: int) -> List[str]:
        """Get risk factors for harvest prediction"""
        risks = []
        if month in [11, 12, 1, 2]:
            risks.append("Monsoon season - flooding risk")
        if month in [7, 8, 9]:
            risks.append("Dry season - drought risk")
        if ndvi < 0.5:
            risks.append("Low vegetation health - crop failure risk")
        return risks
    
    @classmethod
    def predict_disease_outbreak(cls, health_data: Dict) -> Dict:
        """
        Predict disease outbreak probability
        Uses search trend analysis and seasonal patterns
        """
        disease = health_data.get('disease', 'Unknown')
        region = health_data.get('region', 'Unknown')
        search_volume = health_data.get('search_volume', 50)
        historical_cases = health_data.get('historical_cases', 100)
        month = datetime.now().month
        
        # Seasonal disease factors (Indonesia)
        dengue_months = [1, 2, 3, 4, 11, 12]  # Rainy season
        flu_months = [6, 7, 8]  # Transition season
        
        # Base risk calculation
        base_risk = (search_volume / 100) * 0.4 + (historical_cases / 1000) * 0.3
        
        # Seasonal adjustment
        if disease.lower() == 'dengue' and month in dengue_months:
            base_risk *= 1.5
        elif disease.lower() == 'flu' and month in flu_months:
            base_risk *= 1.3
        
        risk_level = min(1.0, base_risk)
        
        # Predict cases
        predicted_cases = int(historical_cases * (1 + risk_level * 0.5))
        
        # SCF opportunity calculation
        scf_value = predicted_cases * 0.05  # Rp 50k per case in pharma supply
        
        return {
            "disease": disease,
            "region": region,
            "risk_level": round(risk_level, 2),
            "risk_category": "High" if risk_level > 0.7 else "Medium" if risk_level > 0.4 else "Low",
            "predicted_cases": predicted_cases,
            "peak_period": f"Next {random.randint(2, 4)} weeks",
            "scf_opportunity_value": round(scf_value, 1),
            "recommended_actions": cls._get_health_actions(risk_level),
            "confidence": round(0.6 + random.random() * 0.3, 2)
        }
    
    @classmethod
    def _get_health_actions(cls, risk_level: float) -> List[str]:
        """Get recommended actions based on risk level"""
        actions = ["Monitor search trends daily"]
        if risk_level > 0.5:
            actions.append("Pre-approve SCF for pharmaceutical suppliers")
        if risk_level > 0.7:
            actions.append("Contact hospital networks for equipment financing")
            actions.append("Alert medical supply chain partners")
        return actions
    
    @classmethod
    def predict_vessel_maintenance(cls, vessel_data: Dict) -> Dict:
        """
        Predict vessel maintenance needs and financing opportunities
        """
        vessel_name = vessel_data.get('name', 'Unknown')
        vessel_age = vessel_data.get('age_years', 5)
        last_maintenance = vessel_data.get('days_since_maintenance', 180)
        vessel_type = vessel_data.get('type', 'cargo')
        
        # Maintenance cycle prediction
        standard_cycle = 365 if vessel_type == 'tanker' else 300
        urgency = last_maintenance / standard_cycle
        
        if urgency > 0.9:
            status = "Urgent"
            days_to_maintenance = random.randint(0, 30)
        elif urgency > 0.7:
            status = "Due Soon"
            days_to_maintenance = random.randint(30, 60)
        else:
            status = "On Schedule"
            days_to_maintenance = int((1 - urgency) * standard_cycle)
        
        # Cost estimation based on vessel age and type
        base_cost = 50 if vessel_type == 'cargo' else 80  # Base in Rp Billion
        age_factor = 1 + (vessel_age * 0.05)
        estimated_cost = round(base_cost * age_factor, 1)
        
        return {
            "vessel_name": vessel_name,
            "maintenance_status": status,
            "days_to_maintenance": days_to_maintenance,
            "estimated_date": (datetime.now() + timedelta(days=days_to_maintenance)).isoformat(),
            "estimated_cost_billion": estimated_cost,
            "recommended_products": cls._get_vessel_products(status, estimated_cost),
            "confidence": round(0.7 + random.random() * 0.2, 2)
        }
    
    @classmethod
    def _get_vessel_products(cls, status: str, cost: float) -> List[Dict]:
        """Get recommended financing products for vessel"""
        products = []
        if status in ["Urgent", "Due Soon"]:
            products.append({"product": "Working Capital Loan", "amount": cost * 0.5})
            products.append({"product": "Letter of Credit", "amount": cost * 0.3})
        products.append({"product": "Supply Chain Finance", "amount": cost * 0.2})
        return products
    
    @classmethod
    async def get_ai_prediction_insights(cls, prediction_type: str, data: Dict) -> Dict:
        """Get AI-powered insights for predictions"""
        if not _LLM_AVAILABLE or not EMERGENT_LLM_KEY:
            return {"key_insights": [], "risk_assessment": "Unable to assess", "opportunity_score": 0.5,
                    "recommended_actions": [], "confidence_adjustment": 0}
        try:
            chat = LlmChat(
                api_key=EMERGENT_LLM_KEY,
                session_id=f"prediction-{prediction_type}-{datetime.now().timestamp()}",
                system_message=f"""You are a predictive analytics expert for BRI Wholesale Banking.
                Analyze the {prediction_type} prediction data and provide insights.
                Respond with ONLY a JSON object:
                {{
                    "key_insights": ["insight1", "insight2"],
                    "risk_assessment": "<assessment>",
                    "opportunity_score": <float 0-1>,
                    "recommended_actions": ["action1", "action2"],
                    "confidence_adjustment": <float -0.2 to 0.2>
                }}"""
            ).with_model("openai", "gpt-4o")
            
            message = UserMessage(
                text=f"Analyze this {prediction_type} prediction:\n{json.dumps(data, indent=2)}"
            )
            response = await chat.send_message(message)
            return json.loads(response)
        except Exception as e:
            print(f"AI prediction insights error: {e}")
            return {
                "key_insights": [],
                "risk_assessment": "Unable to assess",
                "opportunity_score": 0.5,
                "recommended_actions": [],
                "confidence_adjustment": 0
            }


class AIRecommendationEngine:
    """
    AI-powered recommendation engine for leads and products
    """
    
    @classmethod
    async def get_lead_recommendations(cls, rm_profile: Dict, current_leads: List[Dict]) -> Dict:
        """Get personalized lead recommendations for an RM"""
        if not _LLM_AVAILABLE or not EMERGENT_LLM_KEY:
            return {"top_leads": [], "focus_industries": [], "timing_advice": "Contact during business hours",
                    "product_suggestions": [], "weekly_targets": {"calls": 15, "meetings": 3, "conversions": 1}}
        try:
            chat = LlmChat(
                api_key=EMERGENT_LLM_KEY,
                session_id=f"recommendations-{rm_profile.get('id', 'unknown')}",
                system_message="""You are an AI recommendation engine for BRI Wholesale Banking RMs.
                Based on the RM's profile and current leads, recommend the best leads to prioritize.
                Respond with ONLY a JSON object:
                {
                    "top_leads": [
                        {"lead_id": "id", "priority_score": 0.95, "reason": "reason"},
                        ...
                    ],
                    "focus_industries": ["industry1", "industry2"],
                    "timing_advice": "<when to contact>",
                    "product_suggestions": [
                        {"lead_id": "id", "products": ["product1", "product2"]}
                    ],
                    "weekly_targets": {
                        "calls": 20,
                        "meetings": 5,
                        "conversions": 2
                    }
                }"""
            ).with_model("openai", "gpt-4o")
            
            context = {
                "rm_profile": rm_profile,
                "leads_summary": [
                    {
                        "id": l.get("id"),
                        "company": l.get("company"),
                        "industry": l.get("industry"),
                        "confidence": l.get("confidence"),
                        "value": l.get("value"),
                        "status": l.get("status")
                    }
                    for l in current_leads[:20]
                ]
            }
            
            message = UserMessage(
                text=f"Generate recommendations for this RM:\n{json.dumps(context, indent=2)}"
            )
            response = await chat.send_message(message)
            return json.loads(response)
        except Exception as e:
            print(f"Recommendations error: {e}")
            return {
                "top_leads": [],
                "focus_industries": [],
                "timing_advice": "Contact during business hours",
                "product_suggestions": [],
                "weekly_targets": {"calls": 15, "meetings": 3, "conversions": 1}
            }
    
    @classmethod
    async def get_product_recommendations(cls, lead_data: Dict) -> Dict:
        """Get product recommendations for a specific lead"""
        if not _LLM_AVAILABLE or not EMERGENT_LLM_KEY:
            return {"primary_product": {"name": "Working Capital Loan", "fit_score": 0.5, "estimated_value": 50, "reasoning": "Default"},
                    "secondary_products": [], "cross_sell_opportunities": [], "timing_recommendation": "Contact soon", "pitch_points": []}
        try:
            chat = LlmChat(
                api_key=EMERGENT_LLM_KEY,
                session_id=f"products-{lead_data.get('id', 'unknown')}",
                system_message="""You are a product recommendation engine for BRI Wholesale Banking.
                Based on the lead's profile, recommend the most suitable banking products.
                Available products: Working Capital Loan (WCL), Letter of Credit (LC), 
                Supply Chain Finance (SCF), Bank Guarantee (BG), Investment Loan, 
                Trade Finance, Foreign Exchange, Cash Management.
                Respond with ONLY a JSON object:
                {
                    "primary_product": {
                        "name": "product name",
                        "fit_score": 0.95,
                        "estimated_value": 100.5,
                        "reasoning": "why this product"
                    },
                    "secondary_products": [
                        {"name": "product", "fit_score": 0.8, "estimated_value": 50.0}
                    ],
                    "cross_sell_opportunities": ["opp1", "opp2"],
                    "timing_recommendation": "<when to pitch>",
                    "pitch_points": ["point1", "point2"]
                }"""
            ).with_model("openai", "gpt-4o")
            
            message = UserMessage(
                text=f"Recommend products for this lead:\n{json.dumps(lead_data, indent=2)}"
            )
            response = await chat.send_message(message)
            return json.loads(response)
        except Exception as e:
            print(f"Product recommendations error: {e}")
            return {
                "primary_product": {"name": "Working Capital Loan", "fit_score": 0.5, "estimated_value": 50, "reasoning": "Default recommendation"},
                "secondary_products": [],
                "cross_sell_opportunities": [],
                "timing_recommendation": "Contact soon",
                "pitch_points": []
            }
    
    @classmethod
    async def generate_talking_points(cls, lead_data: Dict, meeting_type: str = "initial") -> Dict:
        """Generate AI-powered talking points for meetings"""
        if not _LLM_AVAILABLE or not EMERGENT_LLM_KEY:
            return {"opening": "Thank you for meeting with us today.", "key_questions": ["What are your current financing needs?"],
                    "value_propositions": ["BRI offers competitive rates"], "objection_handlers": [],
                    "closing_strategy": "Schedule follow-up", "follow_up_actions": []}
        try:
            chat = LlmChat(
                api_key=EMERGENT_LLM_KEY,
                session_id=f"talking-points-{lead_data.get('id', 'unknown')}",
                system_message="""You are a sales enablement AI for BRI Wholesale Banking.
                Generate talking points for the RM's meeting with a potential client.
                Respond with ONLY a JSON object:
                {
                    "opening": "<suggested opening>",
                    "key_questions": ["q1", "q2", "q3"],
                    "value_propositions": ["prop1", "prop2"],
                    "objection_handlers": [
                        {"objection": "objection", "response": "response"}
                    ],
                    "closing_strategy": "<how to close>",
                    "follow_up_actions": ["action1", "action2"]
                }"""
            ).with_model("openai", "gpt-4o")
            
            message = UserMessage(
                text=f"Generate talking points for a {meeting_type} meeting with:\n{json.dumps(lead_data, indent=2)}"
            )
            response = await chat.send_message(message)
            return json.loads(response)
        except Exception as e:
            print(f"Talking points error: {e}")
            return {
                "opening": "Thank you for meeting with us today.",
                "key_questions": ["What are your current financing needs?"],
                "value_propositions": ["BRI offers competitive rates"],
                "objection_handlers": [],
                "closing_strategy": "Schedule follow-up meeting",
                "follow_up_actions": ["Send proposal"]
            }
