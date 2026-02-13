/**
 * AI/ML API Service for BRI Wholesale Analytics
 */

const API_BASE = process.env.REACT_APP_BACKEND_URL || '';

/**
 * Generic API call helper
 */
async function apiCall(endpoint, options = {}) {
  const url = `${API_BASE}${endpoint}`;
  const defaultOptions = {
    headers: {
      'Content-Type': 'application/json',
    },
  };
  
  const response = await fetch(url, { ...defaultOptions, ...options });
  
  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: 'API Error' }));
    throw new Error(error.detail || 'API request failed');
  }
  
  return response.json();
}

/**
 * Lead Scoring API
 */
export const LeadScoringAPI = {
  /**
   * Score a single lead
   */
  scoreLead: async (leadData) => {
    return apiCall('/api/ml/lead-score', {
      method: 'POST',
      body: JSON.stringify({ lead: leadData }),
    });
  },

  /**
   * Batch score multiple leads
   */
  batchScore: async (leads) => {
    return apiCall('/api/ml/batch-score', {
      method: 'POST',
      body: JSON.stringify(leads),
    });
  },
};

/**
 * Sentiment Analysis API
 */
export const SentimentAPI = {
  /**
   * Analyze company sentiment
   */
  analyzeCompany: async (companyName, newsSnippets = null) => {
    return apiCall('/api/ml/sentiment/company', {
      method: 'POST',
      body: JSON.stringify({
        company_name: companyName,
        news_snippets: newsSnippets,
      }),
    });
  },

  /**
   * Analyze market sentiment for an industry
   */
  analyzeMarket: async (industry) => {
    return apiCall('/api/ml/sentiment/market', {
      method: 'POST',
      body: JSON.stringify({ industry }),
    });
  },

  /**
   * Get sentiment history for a company
   */
  getHistory: async (companyName, limit = 10) => {
    return apiCall(`/api/ml/sentiment/history/${encodeURIComponent(companyName)}?limit=${limit}`);
  },
};

/**
 * Natural Language Search API
 */
export const SearchAPI = {
  /**
   * Search leads with natural language
   */
  searchLeads: async (query, leadsData = null) => {
    return apiCall('/api/ml/search', {
      method: 'POST',
      body: JSON.stringify({
        query,
        leads_data: leadsData,
      }),
    });
  },

  /**
   * Get AI insights from a question
   */
  askInsights: async (question, contextData = null) => {
    return apiCall('/api/ml/insights', {
      method: 'POST',
      body: JSON.stringify({
        question,
        context_data: contextData,
      }),
    });
  },

  /**
   * Get search suggestions
   */
  getSuggestions: async () => {
    return apiCall('/api/ml/search/suggestions');
  },
};

/**
 * Predictive Analytics API
 */
export const PredictionsAPI = {
  /**
   * Predict harvest timing
   */
  predictHarvest: async (region, ndviScore, weatherData = null) => {
    return apiCall('/api/ml/predict/harvest', {
      method: 'POST',
      body: JSON.stringify({
        region,
        ndvi_score: ndviScore,
        weather_data: weatherData,
      }),
    });
  },

  /**
   * Predict disease outbreak
   */
  predictDisease: async (disease, region, searchVolume = 50, historicalCases = 100) => {
    return apiCall('/api/ml/predict/disease', {
      method: 'POST',
      body: JSON.stringify({
        disease,
        region,
        search_volume: searchVolume,
        historical_cases: historicalCases,
      }),
    });
  },

  /**
   * Predict vessel maintenance
   */
  predictVessel: async (name, ageYears, daysSinceMaintenance, type = 'cargo') => {
    return apiCall('/api/ml/predict/vessel', {
      method: 'POST',
      body: JSON.stringify({
        name,
        age_years: ageYears,
        days_since_maintenance: daysSinceMaintenance,
        type,
      }),
    });
  },

  /**
   * Analyze tourism hotspot
   */
  analyzeTourism: async (location) => {
    return apiCall(`/api/ml/predict/tourism/${encodeURIComponent(location)}`);
  },
};

/**
 * AI Recommendations API
 */
export const RecommendationsAPI = {
  /**
   * Get lead recommendations for an RM
   */
  getLeadRecommendations: async (rmProfile, currentLeads) => {
    return apiCall('/api/ml/recommend/leads', {
      method: 'POST',
      body: JSON.stringify({
        rm_profile: rmProfile,
        current_leads: currentLeads,
      }),
    });
  },

  /**
   * Get product recommendations for a lead
   */
  getProductRecommendations: async (leadData) => {
    return apiCall('/api/ml/recommend/products', {
      method: 'POST',
      body: JSON.stringify({ lead_data: leadData }),
    });
  },

  /**
   * Generate talking points for a meeting
   */
  getTalkingPoints: async (leadData, meetingType = 'initial') => {
    return apiCall('/api/ml/recommend/talking-points', {
      method: 'POST',
      body: JSON.stringify({
        lead_data: leadData,
        meeting_type: meetingType,
      }),
    });
  },

  /**
   * Get weekly focus areas
   */
  getWeeklyFocus: async () => {
    return apiCall('/api/ml/recommend/weekly-focus');
  },
};

/**
 * ML Analytics API
 */
export const MLAnalyticsAPI = {
  /**
   * Get ML analytics summary
   */
  getSummary: async () => {
    return apiCall('/api/ml/analytics/summary');
  },

  /**
   * Get ML model performance metrics
   */
  getPerformance: async () => {
    return apiCall('/api/ml/analytics/performance');
  },
};

/**
 * Health check
 */
export const healthCheck = async () => {
  return apiCall('/api/health');
};

export default {
  LeadScoringAPI,
  SentimentAPI,
  SearchAPI,
  PredictionsAPI,
  RecommendationsAPI,
  MLAnalyticsAPI,
  healthCheck,
};
