import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AlertTriangle, CheckCircle, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

interface Alert {
  id: string;
  machineName: string;
  severity: "High" | "Medium" | "Low";
  issue: string;
  suggestedAction: string;
  timestamp: string;
}

const mockAlerts: Alert[] = [
  {
    id: "1",
    machineName: "CNC Machine 01",
    severity: "High",
    issue: "Power consumption 45% above baseline",
    suggestedAction: "Schedule immediate maintenance check",
    timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
  },
  {
    id: "2",
    machineName: "Assembly Line A",
    severity: "Medium",
    issue: "Efficiency dropped to 78%",
    suggestedAction: "Review operational parameters",
    timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
  },
  {
    id: "3",
    machineName: "Packaging Unit 3",
    severity: "Low",
    issue: "Minor fluctuation in energy usage",
    suggestedAction: "Monitor for next 24 hours",
    timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
  },
  {
    id: "4",
    machineName: "Robotic Welder 02",
    severity: "High",
    issue: "Temperature spike detected - 15% power surge",
    suggestedAction: "Inspect cooling system immediately",
    timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
  },
  {
    id: "5",
    machineName: "Conveyor Belt B",
    severity: "Medium",
    issue: "Operating at 85% efficiency",
    suggestedAction: "Clean and lubricate moving parts",
    timestamp: new Date(Date.now() - 1000 * 60 * 90).toISOString(),
  },
];

export default function Insights() {
  const [activeAlerts, setActiveAlerts] = useState<Alert[]>(mockAlerts);
  const [resolvedAlerts, setResolvedAlerts] = useState<Alert[]>([]);

  const getSeverityConfig = (severity: Alert["severity"]) => {
    switch (severity) {
      case "High":
        return {
          badge: "bg-destructive text-destructive-foreground",
          border: "border-destructive/50",
        };
      case "Medium":
        return {
          badge: "bg-warning text-warning-foreground",
          border: "border-warning/50",
        };
      case "Low":
        return {
          badge: "bg-success text-success-foreground",
          border: "border-success/50",
        };
    }
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);

    if (diffMins < 60) {
      return `${diffMins}m ago`;
    }
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) {
      return `${diffHours}h ago`;
    }
    return date.toLocaleDateString();
  };

  const handleMarkAsResolved = (alertId: string) => {
    const alert = activeAlerts.find((a) => a.id === alertId);
    if (alert) {
      setActiveAlerts(activeAlerts.filter((a) => a.id !== alertId));
      setResolvedAlerts([alert, ...resolvedAlerts]);
    }
  };

  const highSeverity = activeAlerts.filter((a) => a.severity === "High").length;
  const mediumSeverity = activeAlerts.filter((a) => a.severity === "Medium").length;
  const lowSeverity = activeAlerts.filter((a) => a.severity === "Low").length;

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Smart Alerts Center</h1>
        <p className="text-muted-foreground mt-1">
          Real-time machine alerts and system notifications
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="shadow-card border-destructive/30">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">High Severity</p>
                <p className="text-3xl font-bold text-destructive">{highSeverity}</p>
              </div>
              <AlertTriangle className="w-10 h-10 text-destructive" />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card border-warning/30">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Medium Severity</p>
                <p className="text-3xl font-bold text-warning">{mediumSeverity}</p>
              </div>
              <AlertTriangle className="w-10 h-10 text-warning" />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card border-success/30">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Low Severity</p>
                <p className="text-3xl font-bold text-success">{lowSeverity}</p>
              </div>
              <CheckCircle className="w-10 h-10 text-success" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Active Alerts */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Active Alerts</h2>
        {activeAlerts.length === 0 ? (
          <Card className="shadow-card">
            <CardContent className="pt-6 text-center text-muted-foreground">
              <CheckCircle className="w-12 h-12 mx-auto mb-2 text-success" />
              <p>No active alerts. All systems running smoothly!</p>
            </CardContent>
          </Card>
        ) : (
          activeAlerts.map((alert) => {
            const config = getSeverityConfig(alert.severity);

            return (
              <Card
                key={alert.id}
                className={cn("shadow-card transition-all hover:shadow-glow", config.border)}
              >
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <CardTitle className="text-lg">{alert.machineName}</CardTitle>
                        <Badge className={config.badge}>{alert.severity}</Badge>
                      </div>
                      <CardDescription className="text-base font-medium text-foreground">
                        {alert.issue}
                      </CardDescription>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      {formatTimestamp(alert.timestamp)}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex-1">
                      <p className="text-sm font-medium mb-1">Suggested Action:</p>
                      <p className="text-sm text-muted-foreground">{alert.suggestedAction}</p>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleMarkAsResolved(alert.id)}
                      className="shrink-0"
                    >
                      Mark as Resolved
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })
        )}
      </div>

      {/* Resolved Alerts */}
      {resolvedAlerts.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-muted-foreground">Resolved Alerts</h2>
          {resolvedAlerts.map((alert) => {
            const config = getSeverityConfig(alert.severity);

            return (
              <Card key={alert.id} className="shadow-card opacity-60 border-border">
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <CardTitle className="text-lg">{alert.machineName}</CardTitle>
                        <Badge variant="outline" className={config.badge}>
                          {alert.severity}
                        </Badge>
                        <Badge variant="outline" className="bg-success/20 text-success border-success/50">
                          Resolved
                        </Badge>
                      </div>
                      <CardDescription className="text-base">
                        {alert.issue}
                      </CardDescription>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      {formatTimestamp(alert.timestamp)}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Action taken: {alert.suggestedAction}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
