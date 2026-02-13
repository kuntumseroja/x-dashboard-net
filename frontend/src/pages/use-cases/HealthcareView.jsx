import { healthcareData } from '../../data/mockData';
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
  HeartPulse,
  TrendingUp,
  AlertTriangle,
  Activity,
  Search,
  Pill,
  Building2,
  ArrowLeft,
  ThermometerSun,
} from 'lucide-react';
import { Link } from 'react-router-dom';

const riskColors = {
  high: 'bg-destructive/10 text-destructive border-destructive/20',
  medium: 'bg-warning/10 text-warning border-warning/20',
  low: 'bg-success/10 text-success border-success/20',
};

const getRiskLevel = (risk) => {
  if (risk >= 70) return 'high';
  if (risk >= 50) return 'medium';
  return 'low';
};

export default function HealthcareView() {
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
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-healthcare/10">
              <HeartPulse className="h-6 w-6 text-healthcare" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-display font-bold text-foreground">
                Healthcare Demand Prediction
              </h1>
              <p className="text-muted-foreground">
                Disease outbreak detection & pharmaceutical SCF opportunities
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
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-healthcare/10">
                <Activity className="h-6 w-6 text-healthcare" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Active Predictions</p>
                <p className="text-2xl font-bold">4</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-md">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-destructive/10">
                <AlertTriangle className="h-6 w-6 text-destructive" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">High Risk Alerts</p>
                <p className="text-2xl font-bold">2</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-md">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-success/10">
                <Pill className="h-6 w-6 text-success" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Supplier Leads</p>
                <p className="text-2xl font-bold">523</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-md">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <TrendingUp className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">SCF Value</p>
                <p className="text-2xl font-bold">Rp 448.1M</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Outbreak Risk Table */}
      <Card className="border-0 shadow-md">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <ThermometerSun className="h-5 w-5 text-healthcare" />
              Disease Outbreak Risk Analysis
            </CardTitle>
            <Badge variant="outline" className="bg-healthcare/10 text-healthcare">
              AI Prediction Model
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/30 hover:bg-muted/30">
                <TableHead>Disease</TableHead>
                <TableHead>Region</TableHead>
                <TableHead>Risk Level</TableHead>
                <TableHead>Predicted Cases</TableHead>
                <TableHead className="text-right">SCF Opportunity (Rp M)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {healthcareData.outbreakRisks.map((risk) => (
                <TableRow key={risk.disease} className="hover:bg-muted/30">
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <HeartPulse className="h-4 w-4 text-healthcare" />
                      <span className="font-medium">{risk.disease}</span>
                    </div>
                  </TableCell>
                  <TableCell>{risk.region}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Progress value={risk.riskLevel} className="w-16 h-2" />
                      <Badge variant="outline" className={riskColors[getRiskLevel(risk.riskLevel)]}>
                        {risk.riskLevel}%
                      </Badge>
                    </div>
                  </TableCell>
                  <TableCell>{risk.predictedCases.toLocaleString()}</TableCell>
                  <TableCell className="text-right font-semibold text-healthcare">
                    {risk.opportunity.toFixed(1)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Search Trends */}
        <Card className="border-0 shadow-md">
          <CardHeader>
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <Search className="h-5 w-5 text-primary" />
              Health Search Trends (Google)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={healthcareData.searchTrends}>
                <defs>
                  <linearGradient id="colorSymptoms" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(340, 75%, 55%)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(340, 75%, 55%)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorMedicine" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(142, 71%, 45%)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(142, 71%, 45%)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorHospital" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(217, 91%, 32%)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(217, 91%, 32%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="day" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
                <YAxis tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
                <Tooltip />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="symptoms"
                  name="Symptoms"
                  stroke="hsl(340, 75%, 55%)"
                  strokeWidth={2}
                  fill="url(#colorSymptoms)"
                />
                <Area
                  type="monotone"
                  dataKey="medicine"
                  name="Medicine"
                  stroke="hsl(142, 71%, 45%)"
                  strokeWidth={2}
                  fill="url(#colorMedicine)"
                />
                <Area
                  type="monotone"
                  dataKey="hospital"
                  name="Hospital"
                  stroke="hsl(217, 91%, 32%)"
                  strokeWidth={2}
                  fill="url(#colorHospital)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Supplier Leads */}
        <Card className="border-0 shadow-md">
          <CardHeader>
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <Building2 className="h-5 w-5 text-primary" />
              Top Pharmaceutical Suppliers
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={healthcareData.supplierLeads} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis type="number" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
                <YAxis dataKey="name" type="category" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} width={100} />
                <Tooltip />
                <Bar dataKey="scfValue" name="SCF Value (Rp M)" fill="hsl(340, 75%, 55%)" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Pre-approved SCF */}
      <Card className="border-0 shadow-md">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Pre-Approved SCF Opportunities</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {healthcareData.supplierLeads.map((supplier) => (
              <div key={supplier.name} className="p-5 rounded-lg border bg-card hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <Badge variant="outline" className="bg-healthcare/10 text-healthcare border-healthcare/20">
                    {supplier.type}
                  </Badge>
                  <span className="text-xs text-muted-foreground">{supplier.region}</span>
                </div>
                <h4 className="font-semibold mb-2">{supplier.name}</h4>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">SCF Limit</span>
                  <span className="text-xl font-bold text-healthcare">Rp {supplier.scfValue}M</span>
                </div>
                <Button className="w-full mt-4" size="sm" variant="outline">
                  <Pill className="h-4 w-4 mr-2" />
                  View Details
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
