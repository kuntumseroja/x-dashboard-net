import { useState, useEffect } from 'react';
import { cn } from '../../lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Progress } from '../ui/progress';
import { Skeleton } from '../ui/skeleton';
import {
  Brain,
  TrendingUp,
  Target,
  Sparkles,
  AlertCircle,
  CheckCircle,
  ArrowRight,
  RefreshCw,
  Loader2,
} from 'lucide-react';
import { MLAnalyticsAPI, RecommendationsAPI } from '../../services/aiApi';

export function AIInsightsWidget({ className }) {
  const [loading, setLoading] = useState(true);
  const [mlSummary, setMlSummary] = useState(null);
  const [performance, setPerformance] = useState(null);
  const [weeklyFocus, setWeeklyFocus] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [summary, perf, focus] = await Promise.all([
        MLAnalyticsAPI.getSummary(),
        MLAnalyticsAPI.getPerformance(),
        RecommendationsAPI.getWeeklyFocus(),
      ]);
      setMlSummary(summary);
      setPerformance(perf);
      setWeeklyFocus(focus);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Card className={cn('border-0 shadow-md', className)}>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <Skeleton className="h-6 w-40" />
            <Skeleton className="h-5 w-20" />
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-20 w-full" />
          <Skeleton className="h-16 w-full" />
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className={cn('border-0 shadow-md', className)}>
        <CardContent className="p-6 text-center">
          <AlertCircle className="h-10 w-10 mx-auto text-destructive mb-3" />
          <p className="text-sm text-muted-foreground mb-3">{error}</p>
          <Button variant="outline" size="sm" onClick={loadData}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Retry
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className={cn('border-0 shadow-md overflow-hidden', className)}>
      <CardHeader className="pb-3 bg-gradient-to-r from-primary/5 to-accent/5">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold flex items-center gap-2">
            <Brain className="h-5 w-5 text-primary" />
            AI Intelligence
          </CardTitle>
          <Badge variant="outline" className="bg-success/10 text-success border-success/20">
            <Sparkles className="h-3 w-3 mr-1" />
            GPT-4o Active
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="p-4 space-y-4">
        {/* Model Performance */}
        {performance && (
          <div className="space-y-3">
            <p className="text-sm font-medium">Model Performance</p>
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-lg bg-muted/50">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-muted-foreground">Lead Scoring</span>
                  <span className="text-sm font-semibold text-success">
                    {(performance.lead_scoring?.accuracy * 100).toFixed(0)}%
                  </span>
                </div>
                <Progress value={performance.lead_scoring?.accuracy * 100} className="h-1.5" />
              </div>
              <div className="p-3 rounded-lg bg-muted/50">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-muted-foreground">Sentiment</span>
                  <span className="text-sm font-semibold text-success">
                    {(performance.sentiment_analysis?.accuracy * 100).toFixed(0)}%
                  </span>
                </div>
                <Progress value={performance.sentiment_analysis?.accuracy * 100} className="h-1.5" />
              </div>
            </div>
          </div>
        )}

        {/* Weekly Focus */}
        {weeklyFocus && (
          <div className="p-4 rounded-lg border border-primary/20 bg-primary/5">
            <div className="flex items-center gap-2 mb-3">
              <Target className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">This Week's Focus</span>
            </div>
            <div className="space-y-2">
              <div className="flex flex-wrap gap-2">
                {weeklyFocus.focus_industries?.map((ind, i) => (
                  <Badge key={i} variant="secondary" className="text-xs">
                    {ind}
                  </Badge>
                ))}
              </div>
              <p className="text-xs text-muted-foreground">
                Product: <span className="font-medium text-foreground">{weeklyFocus.product_focus}</span>
              </p>
            </div>
          </div>
        )}

        {/* AI Activity Summary */}
        {mlSummary && (
          <div className="space-y-2">
            <p className="text-sm font-medium">AI Activity Today</p>
            <div className="grid grid-cols-4 gap-2 text-center">
              <div className="p-2 rounded-lg bg-muted/50">
                <p className="text-lg font-bold">{mlSummary.total_lead_scores}</p>
                <p className="text-[10px] text-muted-foreground">Scores</p>
              </div>
              <div className="p-2 rounded-lg bg-muted/50">
                <p className="text-lg font-bold">{mlSummary.total_sentiment_analyses}</p>
                <p className="text-[10px] text-muted-foreground">Sentiments</p>
              </div>
              <div className="p-2 rounded-lg bg-muted/50">
                <p className="text-lg font-bold">{mlSummary.total_predictions}</p>
                <p className="text-[10px] text-muted-foreground">Predictions</p>
              </div>
              <div className="p-2 rounded-lg bg-muted/50">
                <p className="text-lg font-bold">{mlSummary.total_searches}</p>
                <p className="text-[10px] text-muted-foreground">Searches</p>
              </div>
            </div>
          </div>
        )}

        {/* Market Insights */}
        {weeklyFocus?.market_insights && (
          <div className="space-y-2">
            <p className="text-sm font-medium">AI Market Insights</p>
            <ul className="space-y-1.5">
              {weeklyFocus.market_insights.slice(0, 3).map((insight, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                  <CheckCircle className="h-3.5 w-3.5 text-success shrink-0 mt-0.5" />
                  {insight}
                </li>
              ))}
            </ul>
          </div>
        )}

        <Button variant="ghost" size="sm" className="w-full" onClick={loadData}>
          <RefreshCw className="h-4 w-4 mr-2" />
          Refresh Insights
        </Button>
      </CardContent>
    </Card>
  );
}

export function LeadScoreWidget({ lead, onScore }) {
  const [loading, setLoading] = useState(false);
  const [score, setScore] = useState(null);

  const handleScore = async () => {
    if (!lead) return;
    setLoading(true);
    try {
      const result = await onScore(lead);
      setScore(result);
    } catch (error) {
      console.error('Scoring error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="border-0 shadow-md">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium flex items-center gap-2">
          <Target className="h-4 w-4 text-primary" />
          AI Lead Score
        </CardTitle>
      </CardHeader>
      <CardContent>
        {score ? (
          <div className="space-y-3">
            <div className="text-center">
              <p className="text-4xl font-bold text-primary">{score.final_score.toFixed(0)}</p>
              <p className="text-xs text-muted-foreground">Confidence Score</p>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span>Risk Level</span>
              <Badge
                variant={score.risk_level === 'Low' ? 'default' : score.risk_level === 'Medium' ? 'secondary' : 'destructive'}
                className={score.risk_level === 'Low' ? 'bg-success/10 text-success' : ''}
              >
                {score.risk_level}
              </Badge>
            </div>
            {score.recommended_products && (
              <div>
                <p className="text-xs text-muted-foreground mb-1">Recommended Products</p>
                <div className="flex flex-wrap gap-1">
                  {score.recommended_products.slice(0, 3).map((product, i) => (
                    <Badge key={i} variant="outline" className="text-xs">
                      {product}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <Button onClick={handleScore} disabled={loading || !lead} className="w-full">
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin mr-2" />
            ) : (
              <Sparkles className="h-4 w-4 mr-2" />
            )}
            {loading ? 'Scoring...' : 'Score Lead with AI'}
          </Button>
        )}
      </CardContent>
    </Card>
  );
}

export function SentimentWidget({ company, onAnalyze }) {
  const [loading, setLoading] = useState(false);
  const [sentiment, setSentiment] = useState(null);

  const handleAnalyze = async () => {
    if (!company) return;
    setLoading(true);
    try {
      const result = await onAnalyze(company);
      setSentiment(result);
    } catch (error) {
      console.error('Sentiment error:', error);
    } finally {
      setLoading(false);
    }
  };

  const getSentimentColor = (label) => {
    switch (label) {
      case 'positive':
        return 'text-success';
      case 'negative':
        return 'text-destructive';
      default:
        return 'text-warning';
    }
  };

  return (
    <Card className="border-0 shadow-md">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium flex items-center gap-2">
          <TrendingUp className="h-4 w-4 text-primary" />
          AI Sentiment Analysis
        </CardTitle>
      </CardHeader>
      <CardContent>
        {sentiment ? (
          <div className="space-y-3">
            <div className="text-center">
              <p className={cn('text-2xl font-bold capitalize', getSentimentColor(sentiment.sentiment_label))}>
                {sentiment.sentiment_label}
              </p>
              <p className="text-xs text-muted-foreground">
                Score: {(sentiment.sentiment_score * 100).toFixed(0)}%
              </p>
            </div>
            {sentiment.key_factors?.length > 0 && (
              <div>
                <p className="text-xs text-muted-foreground mb-1">Key Factors</p>
                <ul className="space-y-1">
                  {sentiment.key_factors.slice(0, 3).map((factor, i) => (
                    <li key={i} className="text-xs flex items-center gap-1">
                      <CheckCircle className="h-3 w-3 text-success" />
                      {factor}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {sentiment.recommendation && (
              <p className="text-xs text-muted-foreground italic">
                "{sentiment.recommendation}"
              </p>
            )}
          </div>
        ) : (
          <Button onClick={handleAnalyze} disabled={loading || !company} className="w-full">
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin mr-2" />
            ) : (
              <Brain className="h-4 w-4 mr-2" />
            )}
            {loading ? 'Analyzing...' : 'Analyze Sentiment'}
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
