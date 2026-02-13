import { reportsData } from '../../data/mockData';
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
  FileText,
  TrendingUp,
  Building,
  Users,
  Calendar,
  DollarSign,
  ArrowLeft,
  RefreshCw,
  CreditCard,
  Briefcase,
} from 'lucide-react';
import { Link } from 'react-router-dom';

const opportunityColors = {
  Takeover: 'bg-primary/10 text-primary border-primary/20',
  Refinancing: 'bg-warning/10 text-warning border-warning/20',
};

export default function ReportsView() {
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
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-reports/10">
              <FileText className="h-6 w-6 text-reports" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-display font-bold text-foreground">
                Annual Report Analysis
              </h1>
              <p className="text-muted-foreground">
                Credit takeover & payroll migration opportunities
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
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-reports/10">
                <CreditCard className="h-6 w-6 text-reports" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Credit Takeover</p>
                <p className="text-2xl font-bold">4</p>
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
                <p className="text-sm text-muted-foreground">Payroll Migration</p>
                <p className="text-2xl font-bold">3</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-md">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-success/10">
                <DollarSign className="h-6 w-6 text-success" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Credit Value</p>
                <p className="text-2xl font-bold">Rp 3.2T</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-md">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-warning/10">
                <Briefcase className="h-6 w-6 text-warning" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Payroll Value</p>
                <p className="text-2xl font-bold">Rp 1.1T</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Credit Takeover Opportunities */}
      <Card className="border-0 shadow-md">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <RefreshCw className="h-5 w-5 text-reports" />
              Credit Takeover Opportunities
            </CardTitle>
            <Badge variant="outline" className="bg-reports/10 text-reports">
              Annual Report Analysis
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/30 hover:bg-muted/30">
                <TableHead>Company</TableHead>
                <TableHead>Current Bank</TableHead>
                <TableHead>Credit Amount</TableHead>
                <TableHead>Maturity Date</TableHead>
                <TableHead>Opportunity</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {reportsData.creditOpportunities.map((credit) => (
                <TableRow key={credit.company} className="hover:bg-muted/30">
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Building className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">{credit.company}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary">{credit.currentBank}</Badge>
                  </TableCell>
                  <TableCell className="font-semibold">Rp {credit.creditAmount}B</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3 text-muted-foreground" />
                      {credit.maturityDate}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={opportunityColors[credit.opportunity]}>
                      {credit.opportunity}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Payroll Migration */}
      <Card className="border-0 shadow-md">
        <CardHeader>
          <CardTitle className="text-lg font-semibold flex items-center gap-2">
            <Users className="h-5 w-5 text-primary" />
            Payroll Migration Opportunities
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/30 hover:bg-muted/30">
                <TableHead>Company</TableHead>
                <TableHead>Employees</TableHead>
                <TableHead>Current Payroll</TableHead>
                <TableHead>Potential Value</TableHead>
                <TableHead>Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {reportsData.payrollMigration.filter(p => p.potential > 0).map((payroll) => (
                <TableRow key={payroll.company} className="hover:bg-muted/30">
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Building className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">{payroll.company}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Users className="h-3 w-3 text-muted-foreground" />
                      {payroll.employees.toLocaleString()}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary">{payroll.currentPayroll}</Badge>
                  </TableCell>
                  <TableCell className="font-semibold text-success">
                    Rp {payroll.potential.toFixed(1)}M
                  </TableCell>
                  <TableCell>
                    <Button size="sm" variant="outline">
                      Contact
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Sentiment Analysis */}
      <Card className="border-0 shadow-md">
        <CardHeader>
          <CardTitle className="text-lg font-semibold flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-success" />
            Company Sentiment Analysis
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={reportsData.sentimentAnalysis}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="company" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
              <YAxis tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="positive" name="Positive" stackId="a" fill="hsl(142, 71%, 45%)" />
              <Bar dataKey="neutral" name="Neutral" stackId="a" fill="hsl(220, 14%, 60%)" />
              <Bar dataKey="negative" name="Negative" stackId="a" fill="hsl(0, 84%, 60%)" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Summary Cards */}
      <div className="grid gap-6 sm:grid-cols-2">
        <Card className="border-0 shadow-md bg-gradient-to-br from-reports/5 to-reports/10">
          <CardContent className="p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-reports/10">
                <CreditCard className="h-7 w-7 text-reports" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Credit Takeover Summary</h3>
                <p className="text-sm text-muted-foreground">Total identified opportunities</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-card">
                <p className="text-3xl font-bold">4</p>
                <p className="text-sm text-muted-foreground">Companies</p>
              </div>
              <div className="p-4 rounded-lg bg-card">
                <p className="text-3xl font-bold">Rp 3.2T</p>
                <p className="text-sm text-muted-foreground">Total Value</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-0 shadow-md bg-gradient-to-br from-primary/5 to-primary/10">
          <CardContent className="p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
                <Users className="h-7 w-7 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Payroll Migration Summary</h3>
                <p className="text-sm text-muted-foreground">Total identified opportunities</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-card">
                <p className="text-3xl font-bold">111.5K</p>
                <p className="text-sm text-muted-foreground">Employees</p>
              </div>
              <div className="p-4 rounded-lg bg-card">
                <p className="text-3xl font-bold">Rp 1.1T</p>
                <p className="text-sm text-muted-foreground">Total Value</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
