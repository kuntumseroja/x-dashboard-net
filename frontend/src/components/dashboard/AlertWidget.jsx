import { cn } from '../../lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { ScrollArea } from '../ui/scroll-area';
import { AlertTriangle, Zap, CloudRain, Ship, Palmtree, Bell } from 'lucide-react';

const alertIcons = {
  'high-priority': Zap,
  'weather': CloudRain,
  'vessel': Ship,
  'tourism': Palmtree,
  'default': Bell,
};

const alertColors = {
  'high-priority': 'bg-destructive/10 text-destructive border-destructive/20',
  'weather': 'bg-warning/10 text-warning border-warning/20',
  'vessel': 'bg-primary/10 text-primary border-primary/20',
  'tourism': 'bg-tourism/10 text-tourism border-tourism/20',
  'default': 'bg-muted text-muted-foreground border-border',
};

const industryBadgeColors = {
  'Agriculture': 'bg-agriculture/10 text-agriculture border-agriculture/20',
  'Oil & Gas': 'bg-oil-gas/10 text-oil-gas border-oil-gas/20',
  'Tourism': 'bg-tourism/10 text-tourism border-tourism/20',
  'Healthcare': 'bg-healthcare/10 text-healthcare border-healthcare/20',
};

export function AlertWidget({ alerts, className }) {
  return (
    <Card className={cn('border-0 shadow-md', className)}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-warning" />
            Active Alerts
          </CardTitle>
          <Badge variant="secondary" className="text-xs">
            {alerts.length} new
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <ScrollArea className="h-[320px]">
          <div className="space-y-1 px-6 pb-6">
            {alerts.map((alert) => {
              const Icon = alertIcons[alert.type] || alertIcons.default;
              const colorClass = alertColors[alert.type] || alertColors.default;
              const industryColor = industryBadgeColors[alert.industry] || 'bg-muted text-muted-foreground';

              return (
                <div
                  key={alert.id}
                  className={cn(
                    'flex items-start gap-4 rounded-lg border p-4 transition-colors hover:bg-muted/50 cursor-pointer',
                    colorClass
                  )}
                >
                  <div className={cn('flex h-10 w-10 shrink-0 items-center justify-center rounded-lg', colorClass)}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-sm font-semibold truncate">{alert.title}</h4>
                      <Badge variant="outline" className={cn('shrink-0 text-[10px]', industryColor)}>
                        {alert.industry}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-2">{alert.message}</p>
                    <p className="text-[10px] text-muted-foreground/70">{alert.time}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
