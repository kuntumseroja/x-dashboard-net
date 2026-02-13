import {
  kpiData,
  leadsByIndustry,
  confidenceDistribution,
  monthlyLeadTrends,
  seasonalPatterns,
  recentLeads,
  alerts,
  leadMarkers,
} from '../data/mockData';
import { KPICard, KPICardGrid } from '../components/dashboard/KPICard';
import { AlertWidget } from '../components/dashboard/AlertWidget';
import { LeadsTable } from '../components/dashboard/LeadsTable';
import {
  LeadTrendsChart,
  IndustryBarChart,
  ConfidencePieChart,
  SeasonalPatternsChart,
} from '../components/dashboard/Charts';
import { UseCaseCard, UseCaseGrid } from '../components/dashboard/UseCaseCard';
import { MiniMap } from '../components/map/IndonesiaMap';
import { AIInsightsWidget } from '../components/ai/AIWidgets';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Progress } from '../components/ui/progress';
import {
  Users,
  TrendingUp,
  Target,
  DollarSign,
  Zap,
  BarChart3,
  Wheat,
  Ship,
  Palmtree,
  HeartPulse,
  FileText,
  ArrowRight,
  MapPin,
  Brain,
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  return (
    <div className="space-y-8 animate-fade-in">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-display font-bold text-foreground">
            Dashboard Overview
          </h1>
          <p className="text-muted-foreground mt-1">
            Welcome back! Here's what's happening with your leads.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="py-1.5 px-3">
            <span className="mr-2 h-2 w-2 rounded-full bg-success animate-pulse"></span>
            Live Data
          </Badge>
          <Button asChild>
            <Link to="/map">
              <MapPin className="h-4 w-4 mr-2" />
              View Map
            </Link>
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <KPICardGrid>
        <KPICard
          title="Total Leads"
          value={kpiData.totalLeads.toLocaleString()}
          change={kpiData.totalLeadsChange}
          icon={Users}
        />
        <KPICard
          title="Valuation"
          value={kpiData.valuation}
          change={kpiData.valuationChange}
          prefix="Rp"
          suffix="B"
          icon={DollarSign}
        />
        <KPICard
          title="High Confidence"
          value={kpiData.highConfidenceLeads.toLocaleString()}
          change={kpiData.highConfidenceChange}
          icon={Zap}
        />
        <KPICard
          title="Conversion Rate"
          value={kpiData.conversionRate}
          change={kpiData.conversionRateChange}
          suffix="%"
          icon={Target}
        />
        <KPICard
          title="Avg Deal Size"
          value={kpiData.averageDealSize}
          change={kpiData.averageDealSizeChange}
          prefix="Rp"
          suffix="M"
          icon={TrendingUp}
        />
        <KPICard
          title="Active RMs"
          value={kpiData.activeRMs}
          change={kpiData.activeRMsChange}
          icon={BarChart3}
        />
      </KPICardGrid>

      {/* Use Case Cards */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-foreground">Use Cases</h2>
          <Button variant="ghost" asChild>
            <Link to="/use-cases" className="text-primary">
              View All <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
        </div>
        <UseCaseGrid>
          <UseCaseCard
            title="Agriculture"
            description="NDVI monitoring & harvest prediction for agricultural financing"
            type="agriculture"
            icon={Wheat}
            href="/use-cases/agriculture"
            stats={{ leads: 892, value: 156.8, change: 15 }}
          />
          <UseCaseCard
            title="Oil & Gas"
            description="Vessel tracking & maintenance financing opportunities"
            type="oil-gas"
            icon={Ship}
            href="/use-cases/oil-gas"
            stats={{ leads: 634, value: 245.2, change: 8 }}
          />
          <UseCaseCard
            title="Tourism"
            description="Emerging hotspot detection & hospitality financing"
            type="tourism"
            icon={Palmtree}
            href="/use-cases/tourism"
            stats={{ leads: 456, value: 89.7, change: 22 }}
          />
          <UseCaseCard
            title="Healthcare"
            description="Disease prediction & pharmaceutical supply chain finance"
            type="healthcare"
            icon={HeartPulse}
            href="/use-cases/healthcare"
            stats={{ leads: 523, value: 124.5, change: 12 }}
          />
          <UseCaseCard
            title="Reports"
            description="Annual report analysis & credit takeover opportunities"
            type="reports"
            icon={FileText}
            href="/use-cases/reports"
            stats={{ leads: 342, value: 185.4, change: 5 }}
          />
        </UseCaseGrid>
      </div>

      {/* Charts Section */}
      <div className="grid gap-6 lg:grid-cols-2">
        <LeadTrendsChart data={monthlyLeadTrends} />
        <IndustryBarChart data={leadsByIndustry} />
      </div>

      {/* Second Row - Map, Alerts & AI Insights */}
      <div className="grid gap-6 lg:grid-cols-4">
        <Card className="lg:col-span-2 border-0 shadow-md">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold">Lead Distribution</CardTitle>
              <Button variant="outline" size="sm" asChild>
                <Link to="/map">
                  Open Full Map <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-4">
            <MiniMap markers={leadMarkers} height="350px" />
          </CardContent>
        </Card>
        <AlertWidget alerts={alerts} />
        <AIInsightsWidget />
      </div>

      {/* More Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        <ConfidencePieChart data={confidenceDistribution} />
        <SeasonalPatternsChart data={seasonalPatterns} />
      </div>

      {/* Recent Leads Table */}
      <LeadsTable leads={recentLeads} />

      {/* Team Performance */}
      <Card className="border-0 shadow-md">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Top Performing RMs</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { name: 'Budi Santoso', territory: 'East Java', leads: 52, conversions: 15, progress: 95 },
              { name: 'Ahmad Wijaya', territory: 'Jakarta', leads: 45, conversions: 12, progress: 87 },
              { name: 'Made Sutrisna', territory: 'Bali', leads: 42, conversions: 11, progress: 82 },
              { name: 'Siti Rahayu', territory: 'West Java', leads: 38, conversions: 9, progress: 75 },
            ].map((rm, index) => (
              <div key={index} className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold">
                  {index + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <div>
                      <p className="font-medium text-foreground">{rm.name}</p>
                      <p className="text-xs text-muted-foreground">{rm.territory}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-foreground">{rm.conversions} conversions</p>
                      <p className="text-xs text-muted-foreground">{rm.leads} leads</p>
                    </div>
                  </div>
                  <Progress value={rm.progress} className="h-2" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
