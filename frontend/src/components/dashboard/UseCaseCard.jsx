import { Link } from 'react-router-dom';
import { cn } from '../../lib/utils';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { ArrowRight, TrendingUp } from 'lucide-react';

const useCaseStyles = {
  agriculture: {
    gradient: 'from-emerald-500/10 to-green-500/5',
    border: 'border-agriculture/20',
    icon: 'bg-agriculture/10 text-agriculture',
    badge: 'bg-agriculture/10 text-agriculture',
  },
  'oil-gas': {
    gradient: 'from-blue-500/10 to-indigo-500/5',
    border: 'border-oil-gas/20',
    icon: 'bg-oil-gas/10 text-oil-gas',
    badge: 'bg-oil-gas/10 text-oil-gas',
  },
  tourism: {
    gradient: 'from-purple-500/10 to-pink-500/5',
    border: 'border-tourism/20',
    icon: 'bg-tourism/10 text-tourism',
    badge: 'bg-tourism/10 text-tourism',
  },
  healthcare: {
    gradient: 'from-rose-500/10 to-red-500/5',
    border: 'border-healthcare/20',
    icon: 'bg-healthcare/10 text-healthcare',
    badge: 'bg-healthcare/10 text-healthcare',
  },
  reports: {
    gradient: 'from-amber-500/10 to-orange-500/5',
    border: 'border-reports/20',
    icon: 'bg-reports/10 text-reports',
    badge: 'bg-reports/10 text-reports',
  },
};

export function UseCaseCard({
  title,
  description,
  type,
  icon: Icon,
  href,
  stats,
  className,
}) {
  const style = useCaseStyles[type] || useCaseStyles.agriculture;

  return (
    <Card
      className={cn(
        'use-case-card overflow-hidden border-0 shadow-md transition-all hover:shadow-lg',
        type,
        className
      )}
    >
      <CardContent className={cn('p-6 bg-gradient-to-br', style.gradient)}>
        <div className="flex flex-col h-full">
          <div className="flex items-start justify-between mb-4">
            <div className={cn('flex h-12 w-12 items-center justify-center rounded-xl', style.icon)}>
              <Icon className="h-6 w-6" />
            </div>
            {stats?.change && (
              <Badge variant="secondary" className={cn('flex items-center gap-1', style.badge)}>
                <TrendingUp className="h-3 w-3" />
                {stats.change > 0 ? '+' : ''}{stats.change}%
              </Badge>
            )}
          </div>
          
          <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
          <p className="text-sm text-muted-foreground mb-4 flex-grow">{description}</p>
          
          {stats && (
            <div className="grid grid-cols-2 gap-4 mb-4 py-4 border-y border-border/50">
              <div>
                <p className="text-2xl font-bold text-foreground">{stats.leads}</p>
                <p className="text-xs text-muted-foreground">Active Leads</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">Rp {stats.value}M</p>
                <p className="text-xs text-muted-foreground">Potential Value</p>
              </div>
            </div>
          )}
          
          <Button asChild variant="ghost" className="w-full justify-between mt-auto group">
            <Link to={href}>
              View Details
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export function UseCaseGrid({ children, className }) {
  return (
    <div className={cn('grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5', className)}>
      {children}
    </div>
  );
}
