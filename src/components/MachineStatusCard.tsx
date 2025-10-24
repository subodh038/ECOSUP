import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Activity, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import { MachineData } from "@/lib/mockData";

interface MachineStatusCardProps {
  machine: MachineData;
}

export function MachineStatusCard({ machine }: MachineStatusCardProps) {
  const statusConfig = {
    efficient: {
      label: 'Efficient',
      badgeClass: 'bg-success/20 text-success border-success/50',
      borderClass: 'border-success/50',
      iconClass: 'text-success',
    },
    average: {
      label: 'Average',
      badgeClass: 'bg-warning/20 text-warning border-warning/50',
      borderClass: 'border-warning/50',
      iconClass: 'text-warning',
    },
    high: {
      label: 'High Usage',
      badgeClass: 'bg-destructive/20 text-destructive border-destructive/50',
      borderClass: 'border-destructive/50',
      iconClass: 'text-destructive',
    },
  };

  const config = statusConfig[machine.status];

  return (
    <Card className={cn('shadow-card transition-all hover:shadow-glow', config.borderClass)}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <CardTitle className="text-lg font-semibold">{machine.name}</CardTitle>
          <Badge variant="outline" className={config.badgeClass}>
            {config.label}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Zap className="w-3 h-3" />
              <span>Current Power</span>
            </div>
            <p className="text-2xl font-bold">{machine.currentPower} <span className="text-sm font-normal text-muted-foreground">kW</span></p>
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Activity className="w-3 h-3" />
              <span>Efficiency</span>
            </div>
            <p className="text-2xl font-bold">{machine.efficiency}<span className="text-sm font-normal text-muted-foreground">%</span></p>
          </div>
        </div>

        <div className="pt-3 border-t border-border">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Daily Cost</span>
            <span className="font-semibold">${machine.dailyCost}</span>
          </div>
          <div className="flex items-center justify-between text-xs mt-1">
            <span className="text-muted-foreground">Baseline</span>
            <span className="text-muted-foreground">{machine.baseline} kW</span>
          </div>
        </div>

        {/* Efficiency bar */}
        <div className="space-y-1">
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div
              className={cn(
                'h-full rounded-full transition-all',
                machine.status === 'efficient' && 'bg-success',
                machine.status === 'average' && 'bg-warning',
                machine.status === 'high' && 'bg-destructive'
              )}
              style={{ width: `${Math.min(machine.efficiency, 100)}%` }}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
