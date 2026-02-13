import { teamPerformance, monthlyLeadTrends, leadsByIndustry, confidenceDistribution, seasonalPatterns } from '../data/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Progress } from '../components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import {
  LeadTrendsChart,
  IndustryBarChart,
  ConfidencePieChart,
  SeasonalPatternsChart,
  ValueChart,
} from '../components/dashboard/Charts';
import {
  BarChart3,
  TrendingUp,
  Users,
  Target,
  Calendar,
  Download,
  Filter,
  RefreshCw,
} from 'lucide-react';

export default function Analytics() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-display font-bold text-foreground">
            Analytics & Reports
          </h1>
          <p className="text-muted-foreground mt-1">
            Comprehensive analytics and performance insights
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Select defaultValue="7d">
            <SelectTrigger className="w-32">
              <SelectValue placeholder="Period" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
              <SelectItem value="1y">Last year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button variant="outline" size="icon">
            <RefreshCw className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Summary KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border-0 shadow-md">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Leads</p>
                <p className="text-3xl font-bold mt-1">2,847</p>
                <div className="flex items-center gap-1 mt-2 text-success text-sm">
                  <TrendingUp className="h-4 w-4" />
                  <span>+12.5% vs last period</span>
                </div>
              </div>
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
                <Users className="h-7 w-7 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-md">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Conversion Rate</p>
                <p className="text-3xl font-bold mt-1">24.7%</p>
                <div className="flex items-center gap-1 mt-2 text-success text-sm">
                  <TrendingUp className="h-4 w-4" />
                  <span>+3.1% vs last period</span>
                </div>
              </div>
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-success/10">
                <Target className="h-7 w-7 text-success" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-md">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Response Time</p>
                <p className="text-3xl font-bold mt-1">4.2h</p>
                <div className="flex items-center gap-1 mt-2 text-success text-sm">
                  <TrendingUp className="h-4 w-4" />
                  <span>-18% vs last period</span>
                </div>
              </div>
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-warning/10">
                <Calendar className="h-7 w-7 text-warning" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-md">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Value</p>
                <p className="text-3xl font-bold mt-1">Rp 425.8B</p>
                <div className="flex items-center gap-1 mt-2 text-success text-sm">
                  <TrendingUp className="h-4 w-4" />
                  <span>+8.3% vs last period</span>
                </div>
              </div>
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-accent/10">
                <BarChart3 className="h-7 w-7 text-accent" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Analytics Tabs */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="bg-muted/50">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="leads">Lead Analytics</TabsTrigger>
          <TabsTrigger value="team">Team Performance</TabsTrigger>
          <TabsTrigger value="industry">Industry Analysis</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <LeadTrendsChart data={monthlyLeadTrends} />
            <ValueChart data={monthlyLeadTrends} />
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            <IndustryBarChart data={leadsByIndustry} />
            <ConfidencePieChart data={confidenceDistribution} />
          </div>
        </TabsContent>

        <TabsContent value="leads" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <SeasonalPatternsChart data={seasonalPatterns} />
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Lead Funnel</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { stage: 'New Leads', count: 2847, percentage: 100 },
                  { stage: 'Contacted', count: 1842, percentage: 65 },
                  { stage: 'Qualified', count: 1124, percentage: 39 },
                  { stage: 'Proposal Sent', count: 856, percentage: 30 },
                  { stage: 'Converted', count: 703, percentage: 25 },
                ].map((item) => (
                  <div key={item.stage} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">{item.stage}</span>
                      <span className="text-sm text-muted-foreground">{item.count} ({item.percentage}%)</span>
                    </div>
                    <Progress value={item.percentage} className="h-2" />
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="team" className="space-y-6">
          <Card className="border-0 shadow-md">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg font-semibold">Team Performance</CardTitle>
                <Select defaultValue="all">
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Territory" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Territories</SelectItem>
                    <SelectItem value="jakarta">Jakarta</SelectItem>
                    <SelectItem value="west-java">West Java</SelectItem>
                    <SelectItem value="east-java">East Java</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/30 hover:bg-muted/30">
                    <TableHead>Name</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Territory</TableHead>
                    <TableHead className="text-center">Leads</TableHead>
                    <TableHead className="text-center">Conversions</TableHead>
                    <TableHead className="text-center">Rate</TableHead>
                    <TableHead className="text-right">Value (Rp M)</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {teamPerformance.map((member) => (
                    <TableRow key={member.name} className="hover:bg-muted/30">
                      <TableCell className="font-medium">{member.name}</TableCell>
                      <TableCell>
                        <Badge variant="secondary">{member.role}</Badge>
                      </TableCell>
                      <TableCell>{member.territory}</TableCell>
                      <TableCell className="text-center">{member.leads}</TableCell>
                      <TableCell className="text-center">{member.conversions}</TableCell>
                      <TableCell className="text-center">
                        <span className="text-success font-medium">
                          {((member.conversions / member.leads) * 100).toFixed(1)}%
                        </span>
                      </TableCell>
                      <TableCell className="text-right font-semibold">{member.value}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="industry" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <IndustryBarChart data={leadsByIndustry} />
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Industry Breakdown</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {leadsByIndustry.map((industry) => (
                  <div key={industry.name} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="h-3 w-3 rounded-full" style={{ backgroundColor: industry.color }} />
                        <span className="font-medium">{industry.name}</span>
                      </div>
                      <span className="text-sm text-muted-foreground">{industry.value} leads</span>
                    </div>
                    <Progress 
                      value={(industry.value / 892) * 100} 
                      className="h-2"
                      style={{ '--progress-color': industry.color }}
                    />
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
          <SeasonalPatternsChart data={seasonalPatterns} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
