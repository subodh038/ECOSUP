import { useEffect, useState } from "react";
import { Leaf, Factory, TrendingDown, Lightbulb } from "lucide-react";
import { MetricCard } from "@/components/MetricCard";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { generateMachineData, MachineData } from "@/lib/mockData";

const CO2_FACTOR = 0.82; // kg CO₂ per kWh

interface MachineEmission {
  name: string;
  power: number;
  emissions: number;
  status: 'low' | 'medium' | 'high';
}

export default function CarbonTracker() {
  const [machines, setMachines] = useState<MachineData[]>([]);
  const [totalEmissions, setTotalEmissions] = useState(0);
  const [machineEmissions, setMachineEmissions] = useState<MachineEmission[]>([]);

  useEffect(() => {
    const loadData = () => {
      const machineData = generateMachineData();
      setMachines(machineData);

      // Calculate emissions for each machine
      const emissions = machineData.map((machine) => {
        const dailyKwh = machine.currentPower * 24; // kWh per day
        const co2 = dailyKwh * CO2_FACTOR; // kg CO₂
        
        // Categorize emission level
        let status: 'low' | 'medium' | 'high' = 'low';
        if (co2 > 200) status = 'high';
        else if (co2 > 100) status = 'medium';

        return {
          name: machine.name,
          power: machine.currentPower,
          emissions: co2,
          status,
        };
      });

      setMachineEmissions(emissions);
      setTotalEmissions(emissions.reduce((sum, e) => sum + e.emissions, 0));
    };

    loadData();
    const interval = setInterval(loadData, 5000);
    return () => clearInterval(interval);
  }, []);

  const avgEmissions = machineEmissions.length > 0 
    ? totalEmissions / machineEmissions.length 
    : 0;

  const potentialSavings = totalEmissions * 0.15; // 15% reduction potential

  const sustainabilityTips = [
    {
      title: "Schedule Off-Peak Operations",
      description: "Run high-energy machines during off-peak hours when grid carbon intensity is lower.",
      icon: Factory,
    },
    {
      title: "Optimize Machine Efficiency",
      description: "Regular maintenance can reduce energy consumption by up to 20%.",
      icon: TrendingDown,
    },
    {
      title: "Monitor Idle Time",
      description: "Reduce idle machine runtime to cut unnecessary emissions.",
      icon: Lightbulb,
    },
  ];

  const getEmissionColor = (status: 'low' | 'medium' | 'high') => {
    switch (status) {
      case 'low':
        return 'success';
      case 'medium':
        return 'warning';
      case 'high':
        return 'danger';
    }
  };

  const getProgressValue = (emissions: number) => {
    const maxEmissions = Math.max(...machineEmissions.map(m => m.emissions), 1);
    return (emissions / maxEmissions) * 100;
  };

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Carbon Emission Tracker</h1>
        <p className="text-muted-foreground mt-1">
          Monitor and reduce your carbon footprint
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Total CO₂ Today"
          value={`${totalEmissions.toFixed(2)} kg`}
          subtitle="Based on current usage"
          icon={Leaf}
          variant="default"
        />
        <MetricCard
          title="Average per Machine"
          value={`${avgEmissions.toFixed(2)} kg`}
          subtitle="CO₂ emissions"
          icon={Factory}
          variant="default"
        />
        <MetricCard
          title="Emission Factor"
          value={`${CO2_FACTOR} kg`}
          subtitle="CO₂ per kWh"
          icon={TrendingDown}
          variant="default"
        />
        <MetricCard
          title="Reduction Potential"
          value={`${potentialSavings.toFixed(2)} kg`}
          subtitle="Daily savings target"
          icon={Lightbulb}
          variant="success"
        />
      </div>

      {/* Machine-Wise Emissions */}
      <Card>
        <CardHeader>
          <CardTitle>Machine-Wise Emission Summary</CardTitle>
          <CardDescription>
            CO₂ emissions by machine (kg per day)
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {machineEmissions.map((machine, index) => (
            <div key={index} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="font-medium">{machine.name}</span>
                  <Badge 
                    variant={
                      machine.status === 'low' ? 'default' : 
                      machine.status === 'medium' ? 'secondary' : 
                      'destructive'
                    }
                  >
                    {machine.status}
                  </Badge>
                </div>
                <div className="text-right">
                  <div className="font-semibold">{machine.emissions.toFixed(2)} kg CO₂</div>
                  <div className="text-xs text-muted-foreground">{machine.power.toFixed(1)} kW</div>
                </div>
              </div>
              <Progress 
                value={getProgressValue(machine.emissions)} 
                className="h-2"
              />
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Sustainability Tips */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Sustainability Tips</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {sustainabilityTips.map((tip, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-success/10">
                    <tip.icon className="w-6 h-6 text-success" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold mb-2">{tip.title}</h3>
                    <p className="text-sm text-muted-foreground">{tip.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
