import { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, CircleMarker, useMap } from 'react-leaflet';
import { cn } from '../../lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Eye, Phone } from 'lucide-react';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icons in React-Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const industryColors = {
  'Agriculture': '#22c55e',
  'Oil & Gas': '#1d4ed8',
  'Tourism': '#a855f7',
  'Healthcare': '#ec4899',
  'Corporate': '#f59e0b',
};

const getConfidenceColor = (confidence) => {
  if (confidence >= 80) return '#22c55e';
  if (confidence >= 50) return '#f59e0b';
  return '#ef4444';
};

function MapController({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom);
  }, [center, zoom, map]);
  return null;
}

export function IndonesiaMap({
  markers = [],
  provinces = [],
  center = [-2.5, 118],
  zoom = 5,
  height = '500px',
  showProvinceMarkers = true,
  showLeadMarkers = true,
  className,
  onMarkerClick,
}) {
  return (
    <Card className={cn('border-0 shadow-md overflow-hidden', className)}>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold">Lead Intelligence Map</CardTitle>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="bg-success/10 text-success border-success/20">
              <span className="mr-1 h-2 w-2 rounded-full bg-success inline-block"></span>
              High Confidence
            </Badge>
            <Badge variant="outline" className="bg-warning/10 text-warning border-warning/20">
              <span className="mr-1 h-2 w-2 rounded-full bg-warning inline-block"></span>
              Medium
            </Badge>
            <Badge variant="outline" className="bg-destructive/10 text-destructive border-destructive/20">
              <span className="mr-1 h-2 w-2 rounded-full bg-destructive inline-block"></span>
              Low
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div style={{ height }} className="relative">
          <MapContainer
            center={center}
            zoom={zoom}
            style={{ height: '100%', width: '100%' }}
            scrollWheelZoom={true}
          >
            <MapController center={center} zoom={zoom} />
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
              url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
            />
            
            {/* Province Markers */}
            {showProvinceMarkers && provinces.map((province) => (
              <CircleMarker
                key={province.id}
                center={[province.lat, province.lng]}
                radius={Math.min(Math.max(province.leads / 10, 8), 25)}
                pathOptions={{
                  fillColor: '#1d4ed8',
                  fillOpacity: 0.4,
                  color: '#1d4ed8',
                  weight: 2,
                }}
              >
                <Popup>
                  <div className="p-2 min-w-[180px]">
                    <h4 className="font-semibold text-foreground">{province.name}</h4>
                    <div className="mt-2 space-y-1 text-sm">
                      <p className="flex justify-between">
                        <span className="text-muted-foreground">Leads:</span>
                        <span className="font-medium">{province.leads}</span>
                      </p>
                      <p className="flex justify-between">
                        <span className="text-muted-foreground">Value:</span>
                        <span className="font-medium">Rp {province.value}M</span>
                      </p>
                    </div>
                  </div>
                </Popup>
              </CircleMarker>
            ))}
            
            {/* Lead Markers */}
            {showLeadMarkers && markers.map((marker) => (
              <CircleMarker
                key={marker.id}
                center={[marker.lat, marker.lng]}
                radius={10}
                pathOptions={{
                  fillColor: industryColors[marker.industry] || '#1d4ed8',
                  fillOpacity: 0.8,
                  color: getConfidenceColor(marker.confidence),
                  weight: 3,
                }}
                eventHandlers={{
                  click: () => onMarkerClick && onMarkerClick(marker),
                }}
              >
                <Popup>
                  <div className="p-2 min-w-[220px]">
                    <div className="flex items-center justify-between mb-2">
                      <Badge
                        style={{ backgroundColor: `${industryColors[marker.industry]}20`, color: industryColors[marker.industry] }}
                        className="text-xs"
                      >
                        {marker.industry}
                      </Badge>
                      <span
                        className="text-sm font-semibold"
                        style={{ color: getConfidenceColor(marker.confidence) }}
                      >
                        {marker.confidence}%
                      </span>
                    </div>
                    <h4 className="font-semibold text-foreground mb-1">{marker.company}</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Potential: <span className="font-medium text-foreground">Rp {marker.value}M</span>
                    </p>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="flex-1 h-8">
                        <Eye className="h-3 w-3 mr-1" />
                        View
                      </Button>
                      <Button size="sm" className="flex-1 h-8 bg-primary text-primary-foreground">
                        <Phone className="h-3 w-3 mr-1" />
                        Contact
                      </Button>
                    </div>
                  </div>
                </Popup>
              </CircleMarker>
            ))}
          </MapContainer>
        </div>
      </CardContent>
    </Card>
  );
}

export function MiniMap({ markers = [], height = '200px', className }) {
  return (
    <div className={cn('rounded-lg overflow-hidden', className)} style={{ height }}>
      <MapContainer
        center={[-2.5, 118]}
        zoom={4}
        style={{ height: '100%', width: '100%' }}
        scrollWheelZoom={false}
        zoomControl={false}
        dragging={false}
      >
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
        />
        {markers.map((marker) => (
          <CircleMarker
            key={marker.id}
            center={[marker.lat, marker.lng]}
            radius={6}
            pathOptions={{
              fillColor: industryColors[marker.industry] || '#1d4ed8',
              fillOpacity: 0.8,
              color: getConfidenceColor(marker.confidence),
              weight: 2,
            }}
          />
        ))}
      </MapContainer>
    </div>
  );
}
