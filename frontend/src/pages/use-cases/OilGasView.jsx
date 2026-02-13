import { oilGasData } from '../../data/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../../components/ui/table';
import {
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
  Ship,
  Anchor,
  MapPin,
  Clock,
  DollarSign,
  TrendingUp,
  AlertCircle,
  ArrowLeft,
  Wrench,
} from 'lucide-react';
import { Link } from 'react-router-dom';

const statusColors = {
  Maintenance: 'bg-warning/10 text-warning border-warning/20',
  Moored: 'bg-primary/10 text-primary border-primary/20',
  NUC: 'bg-destructive/10 text-destructive border-destructive/20',
  'Dry-docked': 'bg-accent/10 text-accent border-accent/20',
};

export default function OilGasView() {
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
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-oil-gas/10">
              <Ship className="h-6 w-6 text-oil-gas" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-display font-bold text-foreground">
                Oil & Gas Vessel Tracking
              </h1>
              <p className="text-muted-foreground">
                AIS monitoring for vessel maintenance financing opportunities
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
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-oil-gas/10">
                <Ship className="h-6 w-6 text-oil-gas" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Tracked Vessels</p>
                <p className="text-2xl font-bold">634</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-md">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-warning/10">
                <Wrench className="h-6 w-6 text-warning" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">In Maintenance</p>
                <p className="text-2xl font-bold">35</p>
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
                <p className="text-sm text-muted-foreground">Opportunities</p>
                <p className="text-2xl font-bold">52</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-md">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <DollarSign className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Value</p>
                <p className="text-2xl font-bold">Rp 245.2M</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Vessel Maintenance Table */}
      <Card className="border-0 shadow-md">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <Anchor className="h-5 w-5 text-primary" />
              Vessels in Maintenance
            </CardTitle>
            <Badge variant="outline" className="bg-success/10 text-success">
              Live AIS Data
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/30 hover:bg-muted/30">
                <TableHead>Vessel Name</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Days</TableHead>
                <TableHead>Opportunity</TableHead>
                <TableHead className="text-right">Value (Rp M)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {oilGasData.vessels.map((vessel) => (
                <TableRow key={vessel.name} className="hover:bg-muted/30">
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Ship className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">{vessel.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={statusColors[vessel.status]}>
                      {vessel.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <MapPin className="h-3 w-3 text-muted-foreground" />
                      {vessel.location}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3 text-muted-foreground" />
                      {vessel.days} days
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="font-normal">
                      {vessel.opportunity}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right font-semibold">
                    {vessel.value.toFixed(1)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Charts Row */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Port Activity */}
        <Card className="border-0 shadow-md">
          <CardHeader>
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <Anchor className="h-5 w-5 text-primary" />
              Port Activity Summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={oilGasData.portActivity} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis type="number" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
                <YAxis dataKey="port" type="category" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} width={80} />
                <Tooltip />
                <Legend />
                <Bar dataKey="vessels" name="Total Vessels" fill="hsl(217, 91%, 32%)" radius={[0, 4, 4, 0]} />
                <Bar dataKey="maintenance" name="In Maintenance" fill="hsl(38, 92%, 50%)" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Maintenance Trend */}
        <Card className="border-0 shadow-md">
          <CardHeader>
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <Wrench className="h-5 w-5 text-warning" />
              Maintenance Trend
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={oilGasData.maintenanceTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
                <YAxis tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="scheduled" name="Scheduled" fill="hsl(217, 91%, 32%)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="unscheduled" name="Unscheduled" fill="hsl(0, 84%, 60%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Financing Products */}
      <Card className="border-0 shadow-md">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Available Financing Products</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {[
              { name: 'Working Capital Loan', code: 'WCL', value: '85.2', opportunities: 12 },
              { name: 'Letter of Credit', code: 'LC', value: '42.5', opportunities: 8 },
              { name: 'Supply Chain Finance', code: 'SCF', value: '68.4', opportunities: 15 },
              { name: 'Investment Loan', code: 'INV', value: '125.0', opportunities: 5 },
              { name: 'Bank Guarantee', code: 'BG', value: '34.1', opportunities: 7 },
            ].map((product) => (
              <div key={product.code} className="p-4 rounded-lg border bg-card hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="outline" className="font-mono text-xs">
                    {product.code}
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    {product.opportunities} leads
                  </span>
                </div>
                <h4 className="font-medium text-sm mb-1">{product.name}</h4>
                <p className="text-xl font-bold text-primary">Rp {product.value}M</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
