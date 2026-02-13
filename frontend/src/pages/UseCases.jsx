import { UseCaseCard, UseCaseGrid } from '../components/dashboard/UseCaseCard';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Wheat, Ship, Palmtree, HeartPulse, FileText, ArrowRight, TrendingUp } from 'lucide-react';

const useCasesData = [
  {
    title: 'Agriculture Intelligence',
    description: 'Leverage satellite imagery (NDVI) and telco data to identify agricultural financing opportunities during harvesting and cultivation seasons.',
    type: 'agriculture',
    icon: Wheat,
    href: '/use-cases/agriculture',
    stats: { leads: 892, value: 156.8, change: 15 },
    features: [
      'NDVI monitoring via Google Earth Engine',
      'Weather risk alerts (BMKG integration)',
      'Harvest timing prediction',
      'SCF opportunity identification',
    ],
    triggers: [
      { signal: 'Green NDVI + High Activity', opportunity: 'Harvesting Season SCF' },
      { signal: 'Red NDVI', opportunity: 'Cultivation Capital Loan' },
      { signal: 'Drought Alert', opportunity: 'Early Restructuring' },
    ],
  },
  {
    title: 'Oil & Gas Vessel Tracking',
    description: 'Monitor marine traffic to identify vessels undergoing maintenance for targeted financial offerings including WCL, LC, and SCF.',
    type: 'oil-gas',
    icon: Ship,
    href: '/use-cases/oil-gas',
    stats: { leads: 634, value: 245.2, change: 8 },
    features: [
      'Real-time AIS vessel tracking',
      'Maintenance status detection',
      'Port activity monitoring',
      'Shipyard identification',
    ],
    triggers: [
      { signal: 'Moored > 10 days', opportunity: 'Working Capital Loan' },
      { signal: 'Dry-docked', opportunity: 'Letter of Credit' },
      { signal: 'Annual Survey', opportunity: 'Investment Loan' },
    ],
  },
  {
    title: 'Leisure & Tourism Hotspots',
    description: 'Detect emerging tourism destinations through social media geotags, keyword trends, and telco spending profiles.',
    type: 'tourism',
    icon: Palmtree,
    href: '/use-cases/tourism',
    stats: { leads: 456, value: 89.7, change: 22 },
    features: [
      'Social media trend analysis',
      'Geotag monitoring',
      'Visitor demographic insights',
      'Investment timing prediction',
    ],
    triggers: [
      { signal: 'Viral Location', opportunity: 'Resort Development Financing' },
      { signal: 'High-Value Visitors', opportunity: 'Premium Service SCF' },
      { signal: 'Tourism Ministry Alert', opportunity: 'Infrastructure Investment' },
    ],
  },
  {
    title: 'Healthcare Demand Prediction',
    description: 'Predict disease spikes and healthcare demand to identify pharmaceutical supply chain financing opportunities.',
    type: 'healthcare',
    icon: HeartPulse,
    href: '/use-cases/healthcare',
    stats: { leads: 523, value: 124.5, change: 12 },
    features: [
      'Google Trends health monitoring',
      'Social media symptom tracking',
      'Hospital cluster detection',
      'Outbreak prediction',
    ],
    triggers: [
      { signal: 'Symptom Spike', opportunity: 'Pharma SCF Pre-approval' },
      { signal: 'Hospital Cluster', opportunity: 'Medical Equipment Financing' },
      { signal: 'Outbreak Alert', opportunity: 'Emergency Supply Chain' },
    ],
  },
  {
    title: 'Annual Report Analysis',
    description: 'Analyze annual reports and social sentiment to identify credit takeover and payroll migration opportunities.',
    type: 'reports',
    icon: FileText,
    href: '/use-cases/reports',
    stats: { leads: 342, value: 185.4, change: 5 },
    features: [
      'Annual report parsing',
      'Credit maturity tracking',
      'Sentiment analysis',
      'Payroll migration detection',
    ],
    triggers: [
      { signal: 'Multiple Bank Credits', opportunity: 'Credit Takeover' },
      { signal: 'Credit Deadline Near', opportunity: 'Refinancing' },
      { signal: 'High Employee Count', opportunity: 'Payroll Migration' },
    ],
  },
];

export default function UseCases() {
  return (
    <div className="space-y-8 animate-fade-in">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-display font-bold text-foreground">
          Use Cases
        </h1>
        <p className="text-muted-foreground mt-1">
          AI-powered lead intelligence across five key industries
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {useCasesData.map((useCase) => (
          <Card key={useCase.type} className="border-0 shadow-md">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className={`flex h-10 w-10 items-center justify-center rounded-lg bg-${useCase.type}/10`}>
                  <useCase.icon className={`h-5 w-5 text-${useCase.type}`} />
                </div>
                <div>
                  <p className="text-2xl font-bold">{useCase.stats.leads}</p>
                  <p className="text-xs text-muted-foreground">Active Leads</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Detailed Use Case Cards */}
      <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
        {useCasesData.map((useCase) => (
          <Card key={useCase.type} className={`use-case-card ${useCase.type} border-0 shadow-md`}>
            <CardHeader className="pb-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-${useCase.type}/10`}>
                    <useCase.icon className={`h-6 w-6 text-${useCase.type}`} />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{useCase.title}</CardTitle>
                    <p className="text-sm text-muted-foreground mt-1">{useCase.description}</p>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Stats */}
              <div className="grid grid-cols-3 gap-3 p-4 bg-muted/30 rounded-lg">
                <div className="text-center">
                  <p className="text-xl font-bold">{useCase.stats.leads}</p>
                  <p className="text-xs text-muted-foreground">Leads</p>
                </div>
                <div className="text-center border-x border-border">
                  <p className="text-xl font-bold">Rp {useCase.stats.value}M</p>
                  <p className="text-xs text-muted-foreground">Value</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1">
                    <TrendingUp className="h-4 w-4 text-success" />
                    <p className="text-xl font-bold text-success">+{useCase.stats.change}%</p>
                  </div>
                  <p className="text-xs text-muted-foreground">Growth</p>
                </div>
              </div>

              {/* Features */}
              <div>
                <p className="text-sm font-medium mb-2">Key Features</p>
                <div className="flex flex-wrap gap-2">
                  {useCase.features.slice(0, 3).map((feature, i) => (
                    <Badge key={i} variant="secondary" className="text-xs font-normal">
                      {feature}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Triggers */}
              <div>
                <p className="text-sm font-medium mb-2">Opportunity Triggers</p>
                <div className="space-y-2">
                  {useCase.triggers.map((trigger, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm">
                      <ArrowRight className="h-3 w-3 text-muted-foreground" />
                      <span className="text-muted-foreground">{trigger.signal}</span>
                      <span className="text-foreground font-medium">→ {trigger.opportunity}</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
