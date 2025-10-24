import { useEffect, useState } from "react";
import { Zap, DollarSign, TrendingUp, Activity } from "lucide-react";
import { MetricCard } from "@/components/MetricCard";
import { MachineStatusCard } from "@/components/MachineStatusCard";
import { AlertBanner } from "@/components/AlertBanner";
import {
  generateMachineData,
  calculateTotalMetrics,
  MachineData,
} from "@/lib/mockData";

export default function Dashboard() {
  const [machines, setMachines] = useState<MachineData[]>([]);
  const [metrics, setMetrics] = useState({
    totalPower: 0,
    totalCost: 0,
    avgEfficiency: 0,
    savingsPotential: 0,
  });

  useEffect(() => {
    // Initial data load
    const loadData = () => {
      const machineData = generateMachineData();
      setMachines(machineData);
      setMetrics(calculateTotalMetrics(machineData));
    };

    loadData();

    // Simulate real-time updates every 5 seconds
    const interval = setInterval(loadData, 5000);

    return () => clearInterval(interval);
  }, []);

  const highUsageMachines = machines.filter((m) => m.status === 'high');
  const showAlert = highUsageMachines.length > 0;

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Energy Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Real-time monitoring and optimization insights
        </p>
      </div>

      {/* Alert Banner */}
      {showAlert && (
        <AlertBanner
          type="warning"
          message={`⚠️ ${highUsageMachines[0].name} consuming ${(
            ((highUsageMachines[0].currentPower / highUsageMachines[0].baseline) - 1) *
            100
          ).toFixed(0)}% more than baseline`}
        />
      )}

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Total Power"
          value={`${metrics.totalPower} kW`}
          subtitle="Current consumption"
          icon={Zap}
          variant="default"
        />
        <MetricCard
          title="Daily Cost"
          value={`$${metrics.totalCost}`}
          subtitle="At current rates"
          icon={DollarSign}
          variant="default"
        />
        <MetricCard
          title="Avg Efficiency"
          value={`${metrics.avgEfficiency}%`}
          subtitle="All machines"
          icon={TrendingUp}
          variant={metrics.avgEfficiency >= 90 ? 'success' : metrics.avgEfficiency >= 80 ? 'warning' : 'danger'}
        />
        <MetricCard
          title="Savings Potential"
          value={`$${metrics.savingsPotential}`}
          subtitle="Daily optimization target"
          icon={Activity}
          variant="default"
        />
      </div>

      {/* Machine Status Grid */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Machine Status</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {machines.map((machine) => (
            <MachineStatusCard key={machine.id} machine={machine} />
          ))}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="p-6 rounded-lg border border-border bg-card shadow-card">
          <div className="text-sm text-muted-foreground mb-1">Efficient Machines</div>
          <div className="text-2xl font-bold text-success">
            {machines.filter((m) => m.status === 'efficient').length}/{machines.length}
          </div>
        </div>
        <div className="p-6 rounded-lg border border-border bg-card shadow-card">
          <div className="text-sm text-muted-foreground mb-1">Average Performance</div>
          <div className="text-2xl font-bold text-warning">
            {machines.filter((m) => m.status === 'average').length}/{machines.length}
          </div>
        </div>
        <div className="p-6 rounded-lg border border-border bg-card shadow-card">
          <div className="text-sm text-muted-foreground mb-1">High Usage</div>
          <div className="text-2xl font-bold text-destructive">
            {machines.filter((m) => m.status === 'high').length}/{machines.length}
          </div>
        </div>
      </div>
    </div>
  );
}
