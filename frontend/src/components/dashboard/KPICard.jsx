import { cn } from '../../lib/utils';
import { Card, CardContent } from '../ui/card';
import { TrendingUp, TrendingDown } from 'lucide-react';

export function KPICard({ title, value, change, changeType = 'percentage', icon: Icon, prefix = '', suffix = '', className }) {
  const isPositive = change >= 0;

  return (
    <Card className={cn('kpi-card overflow-hidden border-0 shadow-md', className)}>
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="space-y-3">
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <div className="flex items-baseline space-x-1">
              {prefix && <span className="text-lg font-medium text-muted-foreground">{prefix}</span>}
              <span className="text-3xl font-bold tracking-tight text-foreground">{value}</span>
              {suffix && <span className="text-lg font-medium text-muted-foreground">{suffix}</span>}
            </div>
            <div className={cn(
              'flex items-center space-x-1 text-sm font-medium',
              isPositive ? 'text-success' : 'text-destructive'
            )}>
              {isPositive ? (
                <TrendingUp className="h-4 w-4" />
              ) : (
                <TrendingDown className="h-4 w-4" />
              )}
              <span>
                {isPositive ? '+' : ''}{change}{changeType === 'percentage' ? '%' : ''}
              </span>
              <span className="text-muted-foreground font-normal">vs last month</span>
            </div>
          </div>
          {Icon && (
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
              <Icon className="h-6 w-6 text-primary" />
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export function KPICardGrid({ children, className }) {
  return (
    <div className={cn('grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6', className)}>
      {children}
    </div>
  );
}
