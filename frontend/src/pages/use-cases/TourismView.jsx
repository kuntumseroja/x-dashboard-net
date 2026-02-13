import { tourismData } from '../../data/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Progress } from '../../components/ui/progress';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../../components/ui/table';
import {
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import {
  Palmtree,
  TrendingUp,
  Users,
  DollarSign,
  Instagram,
  Twitter,
  MapPin,
  ArrowLeft,
  Sparkles,
} from 'lucide-react';
import { Link } from 'react-router-dom';

const COLORS = ['hsl(280, 65%, 60%)', 'hsl(217, 91%, 32%)'];

export default function TourismView() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link to="/use-cases">
            <ArrowLeft className="h-5 w-5" />
          </Link>
        </Button>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-tourism/10">
              <Palmtree className="h-6 w-6 text-tourism" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-display font-bold text-foreground">
                Leisure & Tourism Hotspots
              </h1>
              <p className="text-muted-foreground">
                Emerging destination detection & hospitality financing
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* KPI Summary */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border-0 shadow-md">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-tourism/10">
                <Sparkles className="h-6 w-6 text-tourism" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Emerging Hotspots</p>
                <p className="text-2xl font-bold">23</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-md">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-success/10">
                <TrendingUp className="h-6 w-6 text-success" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Avg Growth Rate</p>
                <p className="text-2xl font-bold">+227%</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-md">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Visitors</p>
                <p className="text-2xl font-bold">731K</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-md">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-warning/10">
                <DollarSign className="h-6 w-6 text-warning" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">SCF Opportunity</p>
                <p className="text-2xl font-bold">Rp 612.4M</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Hotspots Table */}
      <Card className="border-0 shadow-md">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <MapPin className="h-5 w-5 text-tourism" />
              Emerging Tourism Hotspots
            </CardTitle>
            <Badge variant="outline" className="bg-tourism/10 text-tourism">
              Social Media Analysis
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/30 hover:bg-muted/30">
                <TableHead>Location</TableHead>
                <TableHead>Growth Rate</TableHead>
                <TableHead>Social Mentions</TableHead>
                <TableHead>Est. Visitors</TableHead>
                <TableHead className="text-right">Opportunity (Rp M)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tourismData.hotspots.map((hotspot) => (
                <TableRow key={hotspot.name} className="hover:bg-muted/30">
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-tourism" />
                      <span className="font-medium">{hotspot.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <TrendingUp className="h-4 w-4 text-success" />
                      <span className="font-semibold text-success">+{hotspot.growth}%</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Progress value={Math.min((hotspot.mentions / 55000) * 100, 100)} className="w-16 h-2" />
                      <span className="text-sm">{(hotspot.mentions / 1000).toFixed(1)}K</span>
                    </div>
                  </TableCell>
                  <TableCell>{(hotspot.visitors / 1000).toFixed(0)}K</TableCell>
                  <TableCell className="text-right font-semibold text-tourism">
                    {hotspot.opportunity.toFixed(1)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Social Media Trends */}
        <Card className="border-0 shadow-md">
          <CardHeader>
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <Instagram className="h-5 w-5 text-tourism" />
              Social Media Trends
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={tourismData.socialTrends}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="week" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
                <YAxis tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="instagram"
                  name="Instagram"
                  stroke="hsl(340, 75%, 55%)"
                  strokeWidth={2}
                  dot={{ fill: 'hsl(340, 75%, 55%)' }}
                />
                <Line
                  type="monotone"
                  dataKey="twitter"
                  name="Twitter/X"
                  stroke="hsl(217, 91%, 32%)"
                  strokeWidth={2}
                  dot={{ fill: 'hsl(217, 91%, 32%)' }}
                />
                <Line
                  type="monotone"
                  dataKey="tiktok"
                  name="TikTok"
                  stroke="hsl(280, 65%, 60%)"
                  strokeWidth={2}
                  dot={{ fill: 'hsl(280, 65%, 60%)' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Visitor Demographics */}
        <Card className="border-0 shadow-md">
          <CardHeader>
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <Users className="h-5 w-5 text-primary" />
              Visitor Demographics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={tourismData.visitorDemographics}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}%`}
                >
                  {tourismData.visitorDemographics.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Opportunity Cards */}
      <Card className="border-0 shadow-md">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Investment Opportunities</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { type: 'Resort Development', count: 8, value: 245.8, icon: Palmtree },
              { type: 'Hotel Expansion', count: 12, value: 186.4, icon: Users },
              { type: 'Infrastructure', count: 5, value: 125.6, icon: MapPin },
              { type: 'Tourism Services', count: 18, value: 54.6, icon: Sparkles },
            ].map((opportunity) => (
              <div key={opportunity.type} className="p-5 rounded-lg bg-gradient-to-br from-tourism/5 to-tourism/10 border border-tourism/20">
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-tourism/10">
                    <opportunity.icon className="h-5 w-5 text-tourism" />
                  </div>
                  <span className="text-sm font-medium text-muted-foreground">
                    {opportunity.count} leads
                  </span>
                </div>
                <h4 className="font-semibold mb-1">{opportunity.type}</h4>
                <p className="text-2xl font-bold text-tourism">Rp {opportunity.value}M</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
