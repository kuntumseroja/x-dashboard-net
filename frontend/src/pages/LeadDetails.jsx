import { useParams, Link } from 'react-router-dom';
import { recentLeads } from '../data/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Progress } from '../components/ui/progress';
import { MiniMap } from '../components/map/IndonesiaMap';
import {
  ArrowLeft,
  Building,
  MapPin,
  Phone,
  Mail,
  User,
  Calendar,
  TrendingUp,
  FileText,
  MessageSquare,
  Clock,
  CheckCircle,
  AlertCircle,
} from 'lucide-react';

const statusColors = {
  New: 'bg-primary/10 text-primary border-primary/20',
  Contacted: 'bg-warning/10 text-warning border-warning/20',
  Qualified: 'bg-accent/10 text-accent border-accent/20',
  Converted: 'bg-success/10 text-success border-success/20',
};

const industryColors = {
  Agriculture: 'bg-agriculture/10 text-agriculture',
  'Oil & Gas': 'bg-oil-gas/10 text-oil-gas',
  Tourism: 'bg-tourism/10 text-tourism',
  Healthcare: 'bg-healthcare/10 text-healthcare',
  Corporate: 'bg-reports/10 text-reports',
};

export default function LeadDetails() {
  const { id } = useParams();
  const lead = recentLeads.find((l) => l.id === id) || recentLeads[0];

  const mockMarker = {
    id: lead.id,
    lat: -6.2,
    lng: 106.8,
    company: lead.company,
    industry: lead.industry,
    confidence: lead.confidence,
    value: lead.value,
  };

  const activityLog = [
    { date: '2024-01-15 10:30', action: 'Lead created from Agriculture Intelligence', user: 'System' },
    { date: '2024-01-15 11:00', action: 'Assigned to Ahmad Wijaya', user: 'System' },
    { date: '2024-01-15 14:22', action: 'Initial contact attempted', user: 'Ahmad Wijaya' },
    { date: '2024-01-15 15:45', action: 'Meeting scheduled for Jan 18', user: 'Ahmad Wijaya' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link to="/">
            <ArrowLeft className="h-5 w-5" />
          </Link>
        </Button>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
              <Building className="h-6 w-6 text-primary" />
            </div>
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-2xl font-display font-bold text-foreground">
                  {lead.company}
                </h1>
                <Badge variant="outline" className={statusColors[lead.status]}>
                  {lead.status}
                </Badge>
              </div>
              <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                <span className="font-mono">{lead.id}</span>
                <Badge className={industryColors[lead.industry]}>{lead.industry}</Badge>
              </div>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Phone className="h-4 w-4 mr-2" />
            Call
          </Button>
          <Button variant="outline">
            <Mail className="h-4 w-4 mr-2" />
            Email
          </Button>
          <Button>
            <MessageSquare className="h-4 w-4 mr-2" />
            Update Status
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Key Metrics */}
          <div className="grid gap-4 sm:grid-cols-3">
            <Card className="border-0 shadow-md">
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Confidence Score</span>
                  <TrendingUp className="h-4 w-4 text-success" />
                </div>
                <div className="flex items-center gap-3">
                  <Progress value={lead.confidence} className="flex-1 h-2" />
                  <span className="text-2xl font-bold text-success">{lead.confidence}%</span>
                </div>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-md">
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Potential Value</span>
                  <TrendingUp className="h-4 w-4 text-primary" />
                </div>
                <p className="text-2xl font-bold">Rp {lead.value}M</p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-md">
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Days in Pipeline</span>
                  <Clock className="h-4 w-4 text-warning" />
                </div>
                <p className="text-2xl font-bold">4 days</p>
              </CardContent>
            </Card>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="activity">Activity</TabsTrigger>
              <TabsTrigger value="documents">Documents</TabsTrigger>
              <TabsTrigger value="notes">Notes</TabsTrigger>
            </TabsList>
            
            <TabsContent value="overview" className="mt-4">
              <Card className="border-0 shadow-md">
                <CardHeader>
                  <CardTitle className="text-lg">Lead Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Industry</p>
                      <p className="font-medium">{lead.industry}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Location</p>
                      <p className="font-medium flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {lead.location}
                      </p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Created Date</p>
                      <p className="font-medium flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {lead.date}
                      </p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Assigned RM</p>
                      <p className="font-medium flex items-center gap-1">
                        <User className="h-4 w-4" />
                        Ahmad Wijaya
                      </p>
                    </div>
                  </div>
                  <div className="pt-4 border-t">
                    <h4 className="font-medium mb-2">Opportunity Triggers</h4>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary">NDVI Score: 0.85</Badge>
                      <Badge variant="secondary">High Telco Activity</Badge>
                      <Badge variant="secondary">Harvest Season Q1</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="activity" className="mt-4">
              <Card className="border-0 shadow-md">
                <CardHeader>
                  <CardTitle className="text-lg">Activity Log</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {activityLog.map((activity, index) => (
                      <div key={index} className="flex gap-4">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10">
                          <CheckCircle className="h-4 w-4 text-primary" />
                        </div>
                        <div className="flex-1 pb-4 border-b last:border-0">
                          <p className="font-medium">{activity.action}</p>
                          <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                            <span>{activity.date}</span>
                            <span>by {activity.user}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="documents" className="mt-4">
              <Card className="border-0 shadow-md">
                <CardHeader>
                  <CardTitle className="text-lg">Documents</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { name: 'Company Profile.pdf', size: '2.4 MB', date: '2024-01-15' },
                      { name: 'Financial Statements 2023.xlsx', size: '1.8 MB', date: '2024-01-14' },
                      { name: 'NDVI Analysis Report.pdf', size: '856 KB', date: '2024-01-13' },
                    ].map((doc, index) => (
                      <div key={index} className="flex items-center justify-between p-3 rounded-lg border hover:bg-muted/50">
                        <div className="flex items-center gap-3">
                          <FileText className="h-5 w-5 text-primary" />
                          <div>
                            <p className="font-medium">{doc.name}</p>
                            <p className="text-xs text-muted-foreground">{doc.size} • {doc.date}</p>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm">Download</Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="notes" className="mt-4">
              <Card className="border-0 shadow-md">
                <CardHeader>
                  <CardTitle className="text-lg">Notes</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 rounded-lg bg-muted/50">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">Initial Assessment</span>
                        <span className="text-xs text-muted-foreground">Jan 15, 2024</span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Strong NDVI scores indicating healthy crop growth. Company has history of timely loan repayment. 
                        Recommend SCF facility for upcoming harvest season.
                      </p>
                    </div>
                    <Button variant="outline" className="w-full">
                      Add Note
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Contact Card */}
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle className="text-lg">Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <User className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="font-medium">{lead.contact}</p>
                  <p className="text-sm text-muted-foreground">Primary Contact</p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span>{lead.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span>contact@{lead.company.toLowerCase().replace(/\s+/g, '')}.com</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span>{lead.location}, Indonesia</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Location Map */}
          <Card className="border-0 shadow-md overflow-hidden">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Location</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <MiniMap markers={[mockMarker]} height="200px" />
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle className="text-lg">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button className="w-full justify-start" variant="outline">
                <CheckCircle className="h-4 w-4 mr-2" />
                Mark as Qualified
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <Calendar className="h-4 w-4 mr-2" />
                Schedule Meeting
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <FileText className="h-4 w-4 mr-2" />
                Generate Proposal
              </Button>
              <Button className="w-full justify-start text-destructive" variant="outline">
                <AlertCircle className="h-4 w-4 mr-2" />
                Flag for Review
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
