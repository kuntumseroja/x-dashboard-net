import { useState, useRef, useEffect } from 'react';
import { cn } from '../../lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { ScrollArea } from '../ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '../ui/sheet';
import {
  Sparkles,
  Send,
  Bot,
  User,
  Loader2,
  Search,
  TrendingUp,
  Target,
  MessageSquare,
  Lightbulb,
  X,
} from 'lucide-react';
import { SearchAPI, RecommendationsAPI } from '../../services/aiApi';

const SUGGESTED_QUERIES = [
  "Show me high confidence agriculture leads",
  "Which leads should I prioritize this week?",
  "Find oil & gas companies with maintenance opportunities",
  "What are the emerging tourism hotspots?",
  "Analyze healthcare leads affected by disease trends",
];

export function AIAssistant({ isOpen, onClose, contextData = null }) {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: "Hello! I'm your AI assistant for BRI Wholesale Analytics. I can help you search leads, get insights, and provide recommendations. What would you like to know?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('chat');
  const [weeklyFocus, setWeeklyFocus] = useState(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    // Load weekly focus on mount
    loadWeeklyFocus();
  }, []);

  useEffect(() => {
    // Scroll to bottom when messages change
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const loadWeeklyFocus = async () => {
    try {
      const focus = await RecommendationsAPI.getWeeklyFocus();
      setWeeklyFocus(focus);
    } catch (error) {
      console.error('Failed to load weekly focus:', error);
    }
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = {
      role: 'user',
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      // Determine if it's a search query or insight question
      const isSearchQuery = input.toLowerCase().includes('show') || 
                           input.toLowerCase().includes('find') ||
                           input.toLowerCase().includes('search') ||
                           input.toLowerCase().includes('list');

      let response;
      if (isSearchQuery) {
        response = await SearchAPI.searchLeads(input);
        const assistantMessage = {
          role: 'assistant',
          content: formatSearchResponse(response),
          timestamp: new Date(),
          type: 'search',
          data: response,
        };
        setMessages((prev) => [...prev, assistantMessage]);
      } else {
        response = await SearchAPI.askInsights(input, contextData);
        const assistantMessage = {
          role: 'assistant',
          content: formatInsightResponse(response),
          timestamp: new Date(),
          type: 'insight',
          data: response,
        };
        setMessages((prev) => [...prev, assistantMessage]);
      }
    } catch (error) {
      const errorMessage = {
        role: 'assistant',
        content: `I apologize, but I encountered an error: ${error.message}. Please try again.`,
        timestamp: new Date(),
        type: 'error',
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const formatSearchResponse = (response) => {
    let message = `**Query Interpretation:** ${response.interpreted_query}\n\n`;
    
    if (response.matching_lead_ids?.length > 0) {
      message += `**Found ${response.matching_lead_ids.length} matching leads:**\n`;
      message += response.matching_lead_ids.slice(0, 5).map(id => `• ${id}`).join('\n');
      if (response.matching_lead_ids.length > 5) {
        message += `\n...and ${response.matching_lead_ids.length - 5} more`;
      }
    } else {
      message += "No matching leads found.";
    }
    
    message += `\n\n**Explanation:** ${response.explanation}`;
    
    if (response.suggestions?.length > 0) {
      message += `\n\n**Suggestions:**\n${response.suggestions.map(s => `• ${s}`).join('\n')}`;
    }
    
    return message;
  };

  const formatInsightResponse = (response) => {
    let message = response.answer;
    
    if (response.data_points?.length > 0) {
      message += `\n\n**Key Data Points:**\n${response.data_points.map(p => `• ${p}`).join('\n')}`;
    }
    
    if (response.recommendations?.length > 0) {
      message += `\n\n**Recommendations:**\n${response.recommendations.map(r => `• ${r}`).join('\n')}`;
    }
    
    return message;
  };

  const handleSuggestionClick = (suggestion) => {
    setInput(suggestion);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="w-full sm:max-w-lg p-0 flex flex-col">
        <SheetHeader className="p-6 pb-4 border-b">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                <Sparkles className="h-5 w-5 text-primary" />
              </div>
              <div>
                <SheetTitle className="text-lg">AI Assistant</SheetTitle>
                <SheetDescription className="text-xs">
                  Powered by GPT-4o
                </SheetDescription>
              </div>
            </div>
            <Badge variant="outline" className="bg-success/10 text-success border-success/20">
              <span className="mr-1 h-2 w-2 rounded-full bg-success animate-pulse"></span>
              Online
            </Badge>
          </div>
        </SheetHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
          <TabsList className="mx-6 mt-4 grid w-auto grid-cols-3">
            <TabsTrigger value="chat" className="text-xs">
              <MessageSquare className="h-3 w-3 mr-1" />
              Chat
            </TabsTrigger>
            <TabsTrigger value="insights" className="text-xs">
              <Lightbulb className="h-3 w-3 mr-1" />
              Insights
            </TabsTrigger>
            <TabsTrigger value="focus" className="text-xs">
              <Target className="h-3 w-3 mr-1" />
              Focus
            </TabsTrigger>
          </TabsList>

          <TabsContent value="chat" className="flex-1 flex flex-col mt-0 px-4 pb-4">
            {/* Messages */}
            <ScrollArea className="flex-1 pr-4" ref={scrollRef}>
              <div className="space-y-4 py-4">
                {messages.map((message, index) => (
                  <div
                    key={index}
                    className={cn(
                      'flex gap-3',
                      message.role === 'user' ? 'justify-end' : 'justify-start'
                    )}
                  >
                    {message.role === 'assistant' && (
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                        <Bot className="h-4 w-4 text-primary" />
                      </div>
                    )}
                    <div
                      className={cn(
                        'max-w-[80%] rounded-lg px-4 py-3 text-sm',
                        message.role === 'user'
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted'
                      )}
                    >
                      <div className="whitespace-pre-wrap">{message.content}</div>
                      <div
                        className={cn(
                          'text-[10px] mt-2',
                          message.role === 'user'
                            ? 'text-primary-foreground/70'
                            : 'text-muted-foreground'
                        )}
                      >
                        {message.timestamp.toLocaleTimeString()}
                      </div>
                    </div>
                    {message.role === 'user' && (
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary">
                        <User className="h-4 w-4 text-primary-foreground" />
                      </div>
                    )}
                  </div>
                ))}
                {isLoading && (
                  <div className="flex gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <Bot className="h-4 w-4 text-primary" />
                    </div>
                    <div className="bg-muted rounded-lg px-4 py-3">
                      <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>

            {/* Suggestions */}
            <div className="flex flex-wrap gap-2 py-3 border-t">
              {SUGGESTED_QUERIES.slice(0, 3).map((query, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  className="text-xs h-7"
                  onClick={() => handleSuggestionClick(query)}
                >
                  {query.length > 30 ? query.slice(0, 30) + '...' : query}
                </Button>
              ))}
            </div>

            {/* Input */}
            <div className="flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask about leads, insights, or recommendations..."
                className="flex-1"
                disabled={isLoading}
              />
              <Button onClick={handleSend} disabled={isLoading || !input.trim()}>
                {isLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="insights" className="flex-1 px-6 py-4">
            <div className="space-y-4">
              <h4 className="font-semibold">Quick Insights</h4>
              <div className="space-y-3">
                {[
                  { question: "What's the conversion rate trend?", icon: TrendingUp },
                  { question: "Which industry is performing best?", icon: Target },
                  { question: "Top opportunities this week", icon: Sparkles },
                ].map((item, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    className="w-full justify-start h-auto py-3"
                    onClick={() => {
                      setActiveTab('chat');
                      setInput(item.question);
                    }}
                  >
                    <item.icon className="h-4 w-4 mr-3 text-primary" />
                    <span className="text-sm">{item.question}</span>
                  </Button>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="focus" className="flex-1 px-6 py-4">
            {weeklyFocus ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold">Week {weeklyFocus.week} Focus</h4>
                  <Button variant="ghost" size="sm" onClick={loadWeeklyFocus}>
                    Refresh
                  </Button>
                </div>
                
                <Card className="border-0 shadow-sm">
                  <CardContent className="p-4 space-y-3">
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Focus Industries</p>
                      <div className="flex gap-2">
                        {weeklyFocus.focus_industries?.map((ind, i) => (
                          <Badge key={i} variant="secondary">{ind}</Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Priority Regions</p>
                      <div className="flex gap-2 flex-wrap">
                        {weeklyFocus.priority_regions?.map((reg, i) => (
                          <Badge key={i} variant="outline">{reg}</Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Product Focus</p>
                      <Badge className="bg-primary/10 text-primary">{weeklyFocus.product_focus}</Badge>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-sm">
                  <CardHeader className="py-3 px-4">
                    <CardTitle className="text-sm">Market Insights</CardTitle>
                  </CardHeader>
                  <CardContent className="p-4 pt-0">
                    <ul className="space-y-2">
                      {weeklyFocus.market_insights?.map((insight, i) => (
                        <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                          <Lightbulb className="h-4 w-4 text-warning shrink-0 mt-0.5" />
                          {insight}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-sm">
                  <CardHeader className="py-3 px-4">
                    <CardTitle className="text-sm">Weekly Targets</CardTitle>
                  </CardHeader>
                  <CardContent className="p-4 pt-0">
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <p className="text-2xl font-bold text-primary">{weeklyFocus.targets?.new_leads}</p>
                        <p className="text-xs text-muted-foreground">New Leads</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-primary">{weeklyFocus.targets?.follow_ups}</p>
                        <p className="text-xs text-muted-foreground">Follow Ups</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-success">{weeklyFocus.targets?.conversions}</p>
                        <p className="text-xs text-muted-foreground">Conversions</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : (
              <div className="flex items-center justify-center h-40">
                <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
              </div>
            )}
          </TabsContent>
        </Tabs>
      </SheetContent>
    </Sheet>
  );
}

export function AIAssistantButton({ onClick }) {
  return (
    <Button
      onClick={onClick}
      className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg shadow-primary/25"
      style={{ zIndex: 9999 }}
    >
      <Sparkles className="h-6 w-6" />
    </Button>
  );
}
