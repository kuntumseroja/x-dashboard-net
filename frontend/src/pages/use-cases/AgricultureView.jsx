import { agricultureData } from '../../data/mockData';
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
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import {
  Wheat,
  Cloud,
  Droplets,
  Sun,
  AlertTriangle,
  TrendingUp,
  MapPin,
  Calendar,
  ArrowLeft,
} from 'lucide-react';
import { Link } from 'react-router-dom';

const statusColors = {
  Green: 'bg-success text-success-foreground',
  Yellow: 'bg-warning text-warning-foreground',
  Red: 'bg-destructive text-destructive-foreground',
};

const opportunityColors = {
  Harvesting: 'bg-success/10 text-success border-success/20',
  Growing: 'bg-warning/10 text-warning border-warning/20',
  Planting: 'bg-primary/10 text-primary border-primary/20',
};

export default function AgricultureView() {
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
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-agriculture/10">
              <Wheat className="h-6 w-6 text-agriculture" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-display font-bold text-foreground">
                Agriculture Intelligence
              </h1>
              <p className="text-muted-foreground">
                NDVI monitoring & harvest prediction for agricultural financing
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
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-agriculture/10">
                <Wheat className="h-6 w-6 text-agriculture" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Active Leads</p>
                <p className="text-2xl font-bold">892</p>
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
                <p className="text-sm text-muted-foreground">Harvest Ready</p>
                <p className="text-2xl font-bold">135</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-md">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-warning/10">
                <AlertTriangle className="h-6 w-6 text-warning" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Weather Alerts</p>
                <p className="text-2xl font-bold">3</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-md">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <MapPin className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Value</p>
                <p className="text-2xl font-bold">Rp 156.8M</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* NDVI Monitoring Table */}
      <Card className="border-0 shadow-md">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <Sun className="h-5 w-5 text-warning" />
              NDVI Monitoring by Region
            </CardTitle>
            <Badge variant="outline">Updated 2 hours ago</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/30 hover:bg-muted/30">
                <TableHead>Region</TableHead>
                <TableHead>NDVI Score</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Opportunity</TableHead>
                <TableHead className="text-right">Leads</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {agricultureData.ndviAreas.map((area) => (
                <TableRow key={area.region}>
                  <TableCell className="font-medium">{area.region}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Progress value={area.ndviScore * 100} className="w-20 h-2" />
                      <span className="text-sm">{area.ndviScore.toFixed(2)}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={statusColors[area.status]}>
                      {area.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={opportunityColors[area.opportunity]}>
                      {area.opportunity}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right font-semibold">{area.leads}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Weather Alerts & Seasonal Forecast */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Weather Alerts */}
        <Card className="border-0 shadow-md">
          <CardHeader>
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <Cloud className="h-5 w-5 text-primary" />
              Weather Alerts (BMKG)
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {agricultureData.weatherAlerts.map((alert, index) => (
              <div
                key={index}
                className={`flex items-center justify-between p-4 rounded-lg border ${
                  alert.severity === 'High'
                    ? 'bg-destructive/5 border-destructive/20'
                    : alert.severity === 'Medium'
                    ? 'bg-warning/5 border-warning/20'
                    : 'bg-muted/50 border-border'
                }`}
              >
                <div className="flex items-center gap-3">
                  {alert.type === 'Drought Risk' ? (
                    <Droplets className="h-5 w-5 text-destructive" />
                  ) : alert.type === 'Heavy Rain' ? (
                    <Cloud className="h-5 w-5 text-warning" />
                  ) : (
                    <Sun className="h-5 w-5 text-success" />
                  )}
                  <div>
                    <p className="font-medium">{alert.region}</p>
                    <p className="text-sm text-muted-foreground">{alert.type}</p>
                  </div>
                </div>
                <div className="text-right">
                  <Badge
                    variant={alert.severity === 'High' ? 'destructive' : alert.severity === 'Medium' ? 'default' : 'secondary'}
                  >
                    {alert.severity}
                  </Badge>
                  <p className="text-sm text-muted-foreground mt-1">
                    {alert.affectedLeads} leads affected
                  </p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Seasonal Forecast Chart */}
        <Card className="border-0 shadow-md">
          <CardHeader>
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <Calendar className="h-5 w-5 text-primary" />
              Seasonal Forecast
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={agricultureData.seasonalForecast}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
                <YAxis tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
                <Tooltip />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="planting"
                  name="Planting"
                  stackId="1"
                  stroke="hsl(217, 91%, 32%)"
                  fill="hsl(217, 91%, 32%)"
                  fillOpacity={0.6}
                />
                <Area
                  type="monotone"
                  dataKey="growing"
                  name="Growing"
                  stackId="1"
                  stroke="hsl(38, 92%, 50%)"
                  fill="hsl(38, 92%, 50%)"
                  fillOpacity={0.6}
                />
                <Area
                  type="monotone"
                  dataKey="harvesting"
                  name="Harvesting"
                  stackId="1"
                  stroke="hsl(142, 71%, 45%)"
                  fill="hsl(142, 71%, 45%)"
                  fillOpacity={0.6}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Opportunity Pipeline */}
      <Card className="border-0 shadow-md">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">SCF Opportunity Pipeline</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="p-6 rounded-lg bg-primary/5 border border-primary/20">
              <div className="flex items-center gap-2 mb-4">
                <div className="h-3 w-3 rounded-full bg-primary" />
                <span className="font-medium">Planting Phase</span>
              </div>
              <p className="text-3xl font-bold mb-1">28</p>
              <p className="text-sm text-muted-foreground">Capital Loan Opportunities</p>
              <p className="text-lg font-semibold text-primary mt-2">Rp 45.2M</p>
            </div>
            <div className="p-6 rounded-lg bg-warning/5 border border-warning/20">
              <div className="flex items-center gap-2 mb-4">
                <div className="h-3 w-3 rounded-full bg-warning" />
                <span className="font-medium">Growing Phase</span>
              </div>
              <p className="text-3xl font-bold mb-1">32</p>
              <p className="text-sm text-muted-foreground">Maintenance Financing</p>
              <p className="text-lg font-semibold text-warning mt-2">Rp 38.6M</p>
            </div>
            <div className="p-6 rounded-lg bg-success/5 border border-success/20">
              <div className="flex items-center gap-2 mb-4">
                <div className="h-3 w-3 rounded-full bg-success" />
                <span className="font-medium">Harvesting Phase</span>
              </div>
              <p className="text-3xl font-bold mb-1">135</p>
              <p className="text-sm text-muted-foreground">SCF Opportunities</p>
              <p className="text-lg font-semibold text-success mt-2">Rp 73.0M</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
