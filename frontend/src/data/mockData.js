// Mock Data for BRI Wholesale Analytics Dashboard

export const kpiData = {
  totalLeads: 2847,
  totalLeadsChange: 12.5,
  valuation: 425.8,
  valuationChange: 8.3,
  highConfidenceLeads: 842,
  highConfidenceChange: 15.2,
  conversionRate: 24.7,
  conversionRateChange: 3.1,
  averageDealSize: 52.3,
  averageDealSizeChange: 5.8,
  activeRMs: 156,
  activeRMsChange: 2.1,
};

export const leadsByIndustry = [
  { name: 'Agriculture', value: 892, color: 'hsl(142, 71%, 45%)' },
  { name: 'Oil & Gas', value: 634, color: 'hsl(217, 91%, 32%)' },
  { name: 'Tourism', value: 456, color: 'hsl(280, 65%, 60%)' },
  { name: 'Healthcare', value: 523, color: 'hsl(340, 75%, 55%)' },
  { name: 'Corporate', value: 342, color: 'hsl(38, 92%, 50%)' },
];

export const confidenceDistribution = [
  { name: 'High (80-100%)', value: 842, color: 'hsl(142, 71%, 45%)' },
  { name: 'Medium (50-79%)', value: 1203, color: 'hsl(38, 92%, 50%)' },
  { name: 'Low (0-49%)', value: 802, color: 'hsl(0, 84%, 60%)' },
];

export const monthlyLeadTrends = [
  { month: 'Jan', leads: 1820, conversions: 432, value: 298 },
  { month: 'Feb', leads: 1956, conversions: 478, value: 312 },
  { month: 'Mar', leads: 2145, conversions: 521, value: 345 },
  { month: 'Apr', leads: 2287, conversions: 548, value: 368 },
  { month: 'May', leads: 2456, conversions: 589, value: 392 },
  { month: 'Jun', leads: 2612, conversions: 634, value: 418 },
  { month: 'Jul', leads: 2847, conversions: 703, value: 425 },
];

export const seasonalPatterns = [
  { month: 'Jan', agriculture: 65, oilGas: 45, tourism: 35, healthcare: 55 },
  { month: 'Feb', agriculture: 70, oilGas: 48, tourism: 40, healthcare: 52 },
  { month: 'Mar', agriculture: 85, oilGas: 52, tourism: 55, healthcare: 48 },
  { month: 'Apr', agriculture: 95, oilGas: 58, tourism: 70, healthcare: 45 },
  { month: 'May', agriculture: 88, oilGas: 62, tourism: 85, healthcare: 50 },
  { month: 'Jun', agriculture: 75, oilGas: 68, tourism: 95, healthcare: 55 },
  { month: 'Jul', agriculture: 82, oilGas: 72, tourism: 90, healthcare: 58 },
  { month: 'Aug', agriculture: 78, oilGas: 70, tourism: 88, healthcare: 60 },
  { month: 'Sep', agriculture: 90, oilGas: 65, tourism: 75, healthcare: 62 },
  { month: 'Oct', agriculture: 92, oilGas: 60, tourism: 60, healthcare: 65 },
  { month: 'Nov', agriculture: 85, oilGas: 55, tourism: 45, healthcare: 68 },
  { month: 'Dec', agriculture: 70, oilGas: 50, tourism: 50, healthcare: 70 },
];

export const recentLeads = [
  {
    id: 'LD-001',
    company: 'PT Agri Nusantara',
    industry: 'Agriculture',
    location: 'West Java',
    confidence: 92,
    value: 85.5,
    status: 'New',
    date: '2024-01-15',
    contact: 'Budi Santoso',
    phone: '+62 812 3456 7890',
  },
  {
    id: 'LD-002',
    company: 'Pertamina Shipping',
    industry: 'Oil & Gas',
    location: 'Batam',
    confidence: 88,
    value: 125.0,
    status: 'Contacted',
    date: '2024-01-14',
    contact: 'Ahmad Wijaya',
    phone: '+62 813 2345 6789',
  },
  {
    id: 'LD-003',
    company: 'Bali Paradise Resort',
    industry: 'Tourism',
    location: 'Bali',
    confidence: 85,
    value: 45.2,
    status: 'Qualified',
    date: '2024-01-13',
    contact: 'Made Sutrisna',
    phone: '+62 814 3456 7890',
  },
  {
    id: 'LD-004',
    company: 'Kimia Farma Tbk',
    industry: 'Healthcare',
    location: 'Jakarta',
    confidence: 78,
    value: 92.8,
    status: 'New',
    date: '2024-01-12',
    contact: 'Siti Rahayu',
    phone: '+62 815 4567 8901',
  },
  {
    id: 'LD-005',
    company: 'Palm Oil Indonesia',
    industry: 'Agriculture',
    location: 'Sumatra',
    confidence: 95,
    value: 156.3,
    status: 'Converted',
    date: '2024-01-11',
    contact: 'Rudi Hartono',
    phone: '+62 816 5678 9012',
  },
];

export const alerts = [
  {
    id: 1,
    type: 'high-priority',
    title: 'High Confidence Lead Detected',
    message: 'PT Agri Nusantara shows 92% confidence score. Harvesting season predicted in 2 weeks.',
    time: '5 min ago',
    industry: 'Agriculture',
  },
  {
    id: 2,
    type: 'weather',
    title: 'BMKG Drought Alert',
    message: 'Drought risk elevated in East Java. 15 agricultural leads may need restructuring support.',
    time: '1 hour ago',
    industry: 'Agriculture',
  },
  {
    id: 3,
    type: 'vessel',
    title: 'Vessel Maintenance Detected',
    message: 'MV Pertamina Pride entering Batam shipyard. Maintenance financing opportunity.',
    time: '2 hours ago',
    industry: 'Oil & Gas',
  },
  {
    id: 4,
    type: 'tourism',
    title: 'Emerging Hotspot Detected',
    message: 'Labuan Bajo showing 340% increase in social media mentions. New resort investments expected.',
    time: '3 hours ago',
    industry: 'Tourism',
  },
];

// Indonesia Province Data for Map
export const indonesiaProvinces = [
  { id: 1, name: 'Aceh', lat: 4.695135, lng: 96.7493993, leads: 45, value: 12.5 },
  { id: 2, name: 'North Sumatra', lat: 2.1153547, lng: 99.5450974, leads: 128, value: 45.2 },
  { id: 3, name: 'West Sumatra', lat: -0.7399397, lng: 100.8000051, leads: 67, value: 23.1 },
  { id: 4, name: 'Riau', lat: 0.2933469, lng: 101.7068294, leads: 89, value: 34.8 },
  { id: 5, name: 'Jambi', lat: -1.4851831, lng: 102.4380581, leads: 54, value: 18.9 },
  { id: 6, name: 'South Sumatra', lat: -3.3194374, lng: 103.914399, leads: 112, value: 42.3 },
  { id: 7, name: 'Bengkulu', lat: -3.5778471, lng: 102.3463875, leads: 32, value: 11.2 },
  { id: 8, name: 'Lampung', lat: -4.5585849, lng: 105.4068079, leads: 78, value: 28.6 },
  { id: 9, name: 'Bangka Belitung', lat: -2.7410513, lng: 106.4405872, leads: 41, value: 15.4 },
  { id: 10, name: 'Riau Islands', lat: 3.9456514, lng: 108.1428669, leads: 156, value: 68.9 },
  { id: 11, name: 'Jakarta', lat: -6.211544, lng: 106.845172, leads: 342, value: 156.8 },
  { id: 12, name: 'West Java', lat: -7.090911, lng: 107.668887, leads: 287, value: 124.5 },
  { id: 13, name: 'Central Java', lat: -7.150975, lng: 110.1402594, leads: 198, value: 87.3 },
  { id: 14, name: 'Yogyakarta', lat: -7.8753849, lng: 110.4262088, leads: 89, value: 34.2 },
  { id: 15, name: 'East Java', lat: -7.5360639, lng: 112.2384017, leads: 245, value: 108.6 },
  { id: 16, name: 'Banten', lat: -6.4058172, lng: 106.0640179, leads: 167, value: 72.4 },
  { id: 17, name: 'Bali', lat: -8.4095178, lng: 115.188916, leads: 198, value: 89.7 },
  { id: 18, name: 'West Nusa Tenggara', lat: -8.6529334, lng: 117.3616476, leads: 67, value: 24.8 },
  { id: 19, name: 'East Nusa Tenggara', lat: -8.6573819, lng: 121.0793705, leads: 45, value: 16.3 },
  { id: 20, name: 'West Kalimantan', lat: -0.2787808, lng: 111.4752851, leads: 89, value: 38.9 },
  { id: 21, name: 'Central Kalimantan', lat: -1.6814878, lng: 113.3823545, leads: 76, value: 32.1 },
  { id: 22, name: 'South Kalimantan', lat: -3.0926415, lng: 115.2837585, leads: 98, value: 45.6 },
  { id: 23, name: 'East Kalimantan', lat: 1.6406296, lng: 116.419389, leads: 134, value: 62.8 },
  { id: 24, name: 'North Kalimantan', lat: 3.0730929, lng: 116.0413889, leads: 56, value: 24.3 },
  { id: 25, name: 'North Sulawesi', lat: 0.6246932, lng: 123.9750018, leads: 67, value: 28.9 },
  { id: 26, name: 'Central Sulawesi', lat: -1.4300254, lng: 121.4456179, leads: 54, value: 22.1 },
  { id: 27, name: 'South Sulawesi', lat: -3.6687994, lng: 119.9740534, leads: 145, value: 64.7 },
  { id: 28, name: 'Southeast Sulawesi', lat: -4.14491, lng: 122.174605, leads: 43, value: 18.6 },
  { id: 29, name: 'Gorontalo', lat: 0.6999372, lng: 122.4467238, leads: 28, value: 11.2 },
  { id: 30, name: 'West Sulawesi', lat: -2.8441371, lng: 119.2320784, leads: 34, value: 14.5 },
  { id: 31, name: 'Maluku', lat: -3.2384616, lng: 130.1452734, leads: 38, value: 15.8 },
  { id: 32, name: 'North Maluku', lat: 1.5709993, lng: 127.8087693, leads: 29, value: 12.3 },
  { id: 33, name: 'Papua', lat: -4.269928, lng: 138.0803529, leads: 67, value: 32.4 },
  { id: 34, name: 'West Papua', lat: -1.3361154, lng: 133.1747162, leads: 45, value: 21.6 },
];

// Lead markers for detailed map view
export const leadMarkers = [
  { id: 'LD-001', lat: -6.8785, lng: 107.6135, company: 'PT Agri Nusantara', industry: 'Agriculture', confidence: 92, value: 85.5 },
  { id: 'LD-002', lat: 1.0456, lng: 104.0305, company: 'Pertamina Shipping', industry: 'Oil & Gas', confidence: 88, value: 125.0 },
  { id: 'LD-003', lat: -8.4095, lng: 115.1889, company: 'Bali Paradise Resort', industry: 'Tourism', confidence: 85, value: 45.2 },
  { id: 'LD-004', lat: -6.2115, lng: 106.8451, company: 'Kimia Farma Tbk', industry: 'Healthcare', confidence: 78, value: 92.8 },
  { id: 'LD-005', lat: 2.1153, lng: 99.5451, company: 'Palm Oil Indonesia', industry: 'Agriculture', confidence: 95, value: 156.3 },
  { id: 'LD-006', lat: -7.2575, lng: 112.7521, company: 'East Java Pharma', industry: 'Healthcare', confidence: 82, value: 67.4 },
  { id: 'LD-007', lat: -0.9493, lng: 100.3543, company: 'Padang Hotels Group', industry: 'Tourism', confidence: 79, value: 38.9 },
  { id: 'LD-008', lat: 1.1214, lng: 104.0528, company: 'Batam Shipyard Co', industry: 'Oil & Gas', confidence: 91, value: 142.7 },
  { id: 'LD-009', lat: -3.3194, lng: 103.9144, company: 'South Sumatra Farms', industry: 'Agriculture', confidence: 87, value: 98.2 },
  { id: 'LD-010', lat: -5.1477, lng: 119.4327, company: 'Makassar Medical Center', industry: 'Healthcare', confidence: 74, value: 55.6 },
];

// Agriculture specific data
export const agricultureData = {
  ndviAreas: [
    { region: 'West Java', ndviScore: 0.78, status: 'Green', opportunity: 'Harvesting', leads: 45 },
    { region: 'Central Java', ndviScore: 0.65, status: 'Yellow', opportunity: 'Growing', leads: 32 },
    { region: 'East Java', ndviScore: 0.82, status: 'Green', opportunity: 'Harvesting', leads: 52 },
    { region: 'North Sumatra', ndviScore: 0.45, status: 'Red', opportunity: 'Planting', leads: 28 },
    { region: 'South Sulawesi', ndviScore: 0.72, status: 'Green', opportunity: 'Harvesting', leads: 38 },
  ],
  weatherAlerts: [
    { region: 'East Java', type: 'Drought Risk', severity: 'High', affectedLeads: 15 },
    { region: 'Central Java', type: 'Heavy Rain', severity: 'Medium', affectedLeads: 8 },
    { region: 'West Java', type: 'Normal', severity: 'Low', affectedLeads: 0 },
  ],
  seasonalForecast: [
    { month: 'Aug', planting: 25, growing: 45, harvesting: 30 },
    { month: 'Sep', planting: 20, growing: 35, harvesting: 45 },
    { month: 'Oct', planting: 30, growing: 30, harvesting: 40 },
    { month: 'Nov', planting: 40, growing: 35, harvesting: 25 },
    { month: 'Dec', planting: 45, growing: 40, harvesting: 15 },
  ],
};

// Oil & Gas specific data
export const oilGasData = {
  vessels: [
    { name: 'MV Pertamina Pride', status: 'Maintenance', location: 'Batam', days: 12, opportunity: 'WCL + SCF', value: 85.2 },
    { name: 'MT Pacific Explorer', status: 'Moored', location: 'Sekupang', days: 8, opportunity: 'LC', value: 42.5 },
    { name: 'MV Bayu Lestari', status: 'NUC', location: 'Surabaya', days: 15, opportunity: 'Investment', value: 125.0 },
    { name: 'MT Ocean Star', status: 'Dry-docked', location: 'Jakarta', days: 21, opportunity: 'Bank Guarantee', value: 68.9 },
    { name: 'MV Indo Marine', status: 'Maintenance', location: 'Batam', days: 6, opportunity: 'SCF', value: 35.4 },
  ],
  portActivity: [
    { port: 'Batam', vessels: 45, maintenance: 12, value: 325.8 },
    { port: 'Sekupang', vessels: 28, maintenance: 8, value: 186.4 },
    { port: 'Surabaya', vessels: 35, maintenance: 6, value: 245.2 },
    { port: 'Jakarta', vessels: 52, maintenance: 9, value: 412.6 },
  ],
  maintenanceTrend: [
    { month: 'Jan', scheduled: 25, unscheduled: 8 },
    { month: 'Feb', scheduled: 28, unscheduled: 12 },
    { month: 'Mar', scheduled: 32, unscheduled: 6 },
    { month: 'Apr', scheduled: 30, unscheduled: 9 },
    { month: 'May', scheduled: 35, unscheduled: 7 },
    { month: 'Jun', scheduled: 38, unscheduled: 11 },
    { month: 'Jul', scheduled: 42, unscheduled: 8 },
  ],
};

// Tourism specific data
export const tourismData = {
  hotspots: [
    { name: 'Labuan Bajo', growth: 340, mentions: 45200, visitors: 128000, opportunity: 156.8 },
    { name: 'Raja Ampat', growth: 285, mentions: 38500, visitors: 85000, opportunity: 124.5 },
    { name: 'Lake Toba', growth: 210, mentions: 28900, visitors: 145000, opportunity: 98.3 },
    { name: 'Lombok', growth: 175, mentions: 52300, visitors: 198000, opportunity: 145.2 },
    { name: 'Bromo', growth: 125, mentions: 35600, visitors: 175000, opportunity: 87.6 },
  ],
  socialTrends: [
    { week: 'W1', instagram: 12500, twitter: 8900, tiktok: 15600 },
    { week: 'W2', instagram: 14200, twitter: 9500, tiktok: 18200 },
    { week: 'W3', instagram: 16800, twitter: 11200, tiktok: 22400 },
    { week: 'W4', instagram: 19500, twitter: 12800, tiktok: 28600 },
  ],
  visitorDemographics: [
    { type: 'Domestic', value: 65 },
    { type: 'International', value: 35 },
  ],
};

// Healthcare specific data
export const healthcareData = {
  outbreakRisks: [
    { disease: 'Dengue', region: 'Jakarta', riskLevel: 78, predictedCases: 2500, opportunity: 45.2 },
    { disease: 'Flu', region: 'Surabaya', riskLevel: 65, predictedCases: 3800, opportunity: 38.6 },
    { disease: 'Respiratory', region: 'Bandung', riskLevel: 52, predictedCases: 1800, opportunity: 28.4 },
    { disease: 'Skin Infection', region: 'Medan', riskLevel: 45, predictedCases: 1200, opportunity: 18.9 },
  ],
  searchTrends: [
    { day: 'Mon', symptoms: 8500, medicine: 12400, hospital: 4200 },
    { day: 'Tue', symptoms: 9200, medicine: 13800, hospital: 4800 },
    { day: 'Wed', symptoms: 11500, medicine: 15200, hospital: 5500 },
    { day: 'Thu', symptoms: 14200, medicine: 18600, hospital: 6200 },
    { day: 'Fri', symptoms: 12800, medicine: 16400, hospital: 5800 },
    { day: 'Sat', symptoms: 10500, medicine: 14200, hospital: 4500 },
    { day: 'Sun', symptoms: 9800, medicine: 13200, hospital: 4100 },
  ],
  supplierLeads: [
    { name: 'Kimia Farma', type: 'Pharma', region: 'Jakarta', scfValue: 125.6 },
    { name: 'Kalbe Farma', type: 'Pharma', region: 'Surabaya', scfValue: 98.4 },
    { name: 'Bio Farma', type: 'Biotech', region: 'Bandung', scfValue: 145.2 },
    { name: 'Medika Nusantara', type: 'Medical Devices', region: 'Jakarta', scfValue: 78.9 },
  ],
};

// Reports/Annual data
export const reportsData = {
  creditOpportunities: [
    { company: 'PT Telkom Indonesia', currentBank: 'Mandiri', creditAmount: 850, maturityDate: '2024-03-15', opportunity: 'Takeover' },
    { company: 'Astra International', currentBank: 'BCA', creditAmount: 1250, maturityDate: '2024-04-20', opportunity: 'Takeover' },
    { company: 'Indofood Sukses', currentBank: 'CIMB', creditAmount: 680, maturityDate: '2024-05-10', opportunity: 'Refinancing' },
    { company: 'Unilever Indonesia', currentBank: 'Standard Chartered', creditAmount: 420, maturityDate: '2024-06-25', opportunity: 'Takeover' },
  ],
  payrollMigration: [
    { company: 'Garuda Indonesia', employees: 24500, currentPayroll: 'Other Bank', potential: 245.8 },
    { company: 'PLN', employees: 52000, currentPayroll: 'BNI', potential: 520.4 },
    { company: 'Pertamina', employees: 35000, currentPayroll: 'Mandiri', potential: 350.2 },
    { company: 'Bank Mandiri', employees: 28000, currentPayroll: 'Internal', potential: 0 },
  ],
  sentimentAnalysis: [
    { company: 'Telkom', positive: 72, neutral: 20, negative: 8 },
    { company: 'Astra', positive: 68, neutral: 25, negative: 7 },
    { company: 'Indofood', positive: 65, neutral: 28, negative: 7 },
    { company: 'Unilever', positive: 78, neutral: 18, negative: 4 },
  ],
};

// Team performance data
export const teamPerformance = [
  { name: 'Ahmad Wijaya', role: 'Senior RM', leads: 45, conversions: 12, value: 125.8, territory: 'Jakarta' },
  { name: 'Siti Rahayu', role: 'RM', leads: 38, conversions: 9, value: 98.4, territory: 'West Java' },
  { name: 'Budi Santoso', role: 'Senior RM', leads: 52, conversions: 15, value: 156.2, territory: 'East Java' },
  { name: 'Made Sutrisna', role: 'RM', leads: 42, conversions: 11, value: 112.6, territory: 'Bali' },
  { name: 'Rudi Hartono', role: 'RM', leads: 35, conversions: 8, value: 78.9, territory: 'Sumatra' },
];
