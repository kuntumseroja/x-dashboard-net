import { useState } from 'react';
import { indonesiaProvinces, leadMarkers, leadsByIndustry } from '../data/mockData';
import { IndonesiaMap } from '../components/map/IndonesiaMap';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { ScrollArea } from '../components/ui/scroll-area';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Slider } from '../components/ui/slider';
import {
  Search,
  Filter,
  MapPin,
  Building,
  TrendingUp,
  Phone,
  Mail,
  Eye,
  Layers,
  Target,
} from 'lucide-react';

const industryColors = {
  'Agriculture': 'bg-agriculture text-agriculture-foreground',
  'Oil & Gas': 'bg-oil-gas text-white',
  'Tourism': 'bg-tourism text-white',
  'Healthcare': 'bg-healthcare text-white',
  'Corporate': 'bg-reports text-white',
};

export default function LeadMap() {
  const [selectedLead, setSelectedLead] = useState(null);
  const [industryFilter, setIndustryFilter] = useState('all');
  const [confidenceRange, setConfidenceRange] = useState([0, 100]);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('markers');

  const filteredMarkers = leadMarkers.filter((marker) => {
    const matchesIndustry = industryFilter === 'all' || marker.industry === industryFilter;
    const matchesConfidence = marker.confidence >= confidenceRange[0] && marker.confidence <= confidenceRange[1];
    const matchesSearch = marker.company.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesIndustry && matchesConfidence && matchesSearch;
  });

  const handleMarkerClick = (marker) => {
    setSelectedLead(marker);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-display font-bold text-foreground">
            Lead Intelligence Map
          </h1>
          <p className="text-muted-foreground mt-1">
            Interactive map showing lead distribution across Indonesia
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="py-1.5 px-3">
            <MapPin className="h-3 w-3 mr-1" />
            {filteredMarkers.length} leads shown
          </Badge>
        </div>
      </div>

      {/* Filters Bar */}
      <Card className="border-0 shadow-md">
        <CardContent className="p-4">
          <div className="flex flex-wrap items-center gap-4">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search companies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 bg-muted/50 border-0"
              />
            </div>
            <Select value={industryFilter} onValueChange={setIndustryFilter}>
              <SelectTrigger className="w-40 bg-muted/50 border-0">
                <SelectValue placeholder="Industry" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Industries</SelectItem>
                <SelectItem value="Agriculture">Agriculture</SelectItem>
                <SelectItem value="Oil & Gas">Oil & Gas</SelectItem>
                <SelectItem value="Tourism">Tourism</SelectItem>
                <SelectItem value="Healthcare">Healthcare</SelectItem>
              </SelectContent>
            </Select>
            <div className="flex items-center gap-3 min-w-[250px]">
              <Target className="h-4 w-4 text-muted-foreground" />
              <div className="flex-1">
                <Slider
                  value={confidenceRange}
                  onValueChange={setConfidenceRange}
                  max={100}
                  step={5}
                  className="w-full"
                />
              </div>
              <span className="text-sm text-muted-foreground whitespace-nowrap">
                {confidenceRange[0]}-{confidenceRange[1]}%
              </span>
            </div>
            <Tabs value={viewMode} onValueChange={setViewMode} className="hidden md:block">
              <TabsList className="bg-muted/50">
                <TabsTrigger value="markers" className="text-xs">
                  <MapPin className="h-3 w-3 mr-1" />
                  Leads
                </TabsTrigger>
                <TabsTrigger value="provinces" className="text-xs">
                  <Layers className="h-3 w-3 mr-1" />
                  Provinces
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </CardContent>
      </Card>

      {/* Main Content */}
      <div className="grid gap-6 lg:grid-cols-4">
        {/* Map */}
        <div className="lg:col-span-3">
          <IndonesiaMap
            markers={filteredMarkers}
            provinces={indonesiaProvinces}
            showLeadMarkers={viewMode === 'markers'}
            showProvinceMarkers={viewMode === 'provinces'}
            height="600px"
            onMarkerClick={handleMarkerClick}
          />
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Selected Lead Details */}
          {selectedLead ? (
            <Card className="border-0 shadow-md">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base font-semibold">Lead Details</CardTitle>
                  <Badge className={industryColors[selectedLead.industry]}>
                    {selectedLead.industry}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold text-foreground">{selectedLead.company}</h3>
                  <p className="text-sm text-muted-foreground">{selectedLead.id}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-muted/50 rounded-lg p-3 text-center">
                    <p className="text-2xl font-bold text-foreground">{selectedLead.confidence}%</p>
                    <p className="text-xs text-muted-foreground">Confidence</p>
                  </div>
                  <div className="bg-muted/50 rounded-lg p-3 text-center">
                    <p className="text-2xl font-bold text-foreground">Rp {selectedLead.value}M</p>
                    <p className="text-xs text-muted-foreground">Value</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button className="flex-1" size="sm">
                    <Eye className="h-4 w-4 mr-1" />
                    View
                  </Button>
                  <Button variant="outline" size="sm">
                    <Phone className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Mail className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card className="border-0 shadow-md">
              <CardContent className="p-6 text-center">
                <MapPin className="h-12 w-12 mx-auto text-muted-foreground/50 mb-3" />
                <p className="text-sm text-muted-foreground">
                  Click on a lead marker to view details
                </p>
              </CardContent>
            </Card>
          )}

          {/* Industry Summary */}
          <Card className="border-0 shadow-md">
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-semibold">Industry Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {leadsByIndustry.map((industry) => (
                <div key={industry.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: industry.color }}
                    />
                    <span className="text-sm">{industry.name}</span>
                  </div>
                  <span className="text-sm font-semibold">{industry.value}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Top Provinces */}
          <Card className="border-0 shadow-md">
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-semibold">Top Provinces</CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[200px]">
                <div className="space-y-3">
                  {indonesiaProvinces
                    .sort((a, b) => b.leads - a.leads)
                    .slice(0, 10)
                    .map((province, index) => (
                      <div key={province.id} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-medium text-muted-foreground w-5">
                            {index + 1}.
                          </span>
                          <span className="text-sm">{province.name}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold">{province.leads}</span>
                          <TrendingUp className="h-3 w-3 text-success" />
                        </div>
                      </div>
                    ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
