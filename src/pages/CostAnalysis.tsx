import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { generateMachineData, calculateTotalMetrics, MachineData } from "@/lib/mockData";
import { DollarSign, TrendingDown, TrendingUp } from "lucide-react";

export default function CostAnalysis() {
  const [machines, setMachines] = useState<MachineData[]>([]);
  const [metrics, setMetrics] = useState({
    totalPower: 0,
    totalCost: 0,
    avgEfficiency: 0,
    baselinePower: 0,
    savingsPotential: 0,
  });

  useEffect(() => {
    const loadData = () => {
      const machineData = generateMachineData();
      setMachines(machineData);
      setMetrics(calculateTotalMetrics(machineData));
    };

    loadData();
    const interval = setInterval(loadData, 5000);

    return () => clearInterval(interval);
  }, []);

  const costData = machines.map((m) => ({
    name: m.name.split(' ')[0] + ' ' + m.name.split(' ')[1],
    cost: m.dailyCost,
    potential: Number(((m.currentPower - m.baseline) * 24 * 0.12).toFixed(2)),
  }));

  const pieData = machines.map((m) => ({
    name: m.name.split(' ')[0] + ' ' + m.name.split(' ')[1],
    value: m.dailyCost,
  }));

  const COLORS = [
    'hsl(217 91% 60%)',
    'hsl(142 76% 36%)',
    'hsl(38 92% 50%)',
    'hsl(0 84% 60%)',
    'hsl(199 89% 48%)',
  ];

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Cost Analysis</h1>
        <p className="text-muted-foreground mt-1">
          Detailed energy cost breakdown and optimization opportunities
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="shadow-card border-primary/30">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Daily Cost
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <DollarSign className="w-8 h-8 text-primary" />
              <div className="text-4xl font-bold">${metrics.totalCost}</div>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              At $0.12 per kWh
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-card border-success/30">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Baseline Cost
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <TrendingDown className="w-8 h-8 text-success" />
              <div className="text-4xl font-bold text-success">
                ${(metrics.baselinePower * 24 * 0.12).toFixed(2)}
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              Optimal efficiency target
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-card border-warning/30">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Savings Potential
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-8 h-8 text-warning" />
              <div className="text-4xl font-bold text-warning">
                ${metrics.savingsPotential}
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              Daily optimization target
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Cost Breakdown Charts */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* Bar Chart */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Cost per Machine</CardTitle>
            <CardDescription>Daily energy cost breakdown</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={costData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(217 33% 25%)" />
                <XAxis 
                  dataKey="name" 
                  stroke="hsl(215 20% 65%)"
                  tick={{ fill: 'hsl(215 20% 65%)', fontSize: 11 }}
                  angle={-45}
                  textAnchor="end"
                  height={80}
                />
                <YAxis 
                  stroke="hsl(215 20% 65%)"
                  tick={{ fill: 'hsl(215 20% 65%)' }}
                  label={{ value: 'Cost ($)', angle: -90, position: 'insideLeft', fill: 'hsl(215 20% 65%)' }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(222 47% 11%)',
                    border: '1px solid hsl(217 33% 25%)',
                    borderRadius: '8px',
                  }}
                />
                <Legend />
                <Bar dataKey="cost" fill="hsl(217 91% 60%)" name="Current Cost" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Pie Chart */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Cost Distribution</CardTitle>
            <CardDescription>Percentage of total daily cost</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(222 47% 11%)',
                    border: '1px solid hsl(217 33% 25%)',
                    borderRadius: '8px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Machine Costs Table */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Detailed Cost Breakdown</CardTitle>
          <CardDescription>Per-machine energy costs and optimization potential</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-sm font-semibold">Machine</th>
                  <th className="text-right py-3 px-4 text-sm font-semibold">Power (kW)</th>
                  <th className="text-right py-3 px-4 text-sm font-semibold">Baseline (kW)</th>
                  <th className="text-right py-3 px-4 text-sm font-semibold">Daily Cost</th>
                  <th className="text-right py-3 px-4 text-sm font-semibold">Excess Cost</th>
                  <th className="text-right py-3 px-4 text-sm font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {machines.map((machine) => {
                  const excessCost = ((machine.currentPower - machine.baseline) * 24 * 0.12).toFixed(2);
                  return (
                    <tr key={machine.id} className="border-b border-border/50">
                      <td className="py-3 px-4 font-medium">{machine.name}</td>
                      <td className="text-right py-3 px-4">{machine.currentPower}</td>
                      <td className="text-right py-3 px-4 text-muted-foreground">{machine.baseline}</td>
                      <td className="text-right py-3 px-4 font-semibold">${machine.dailyCost}</td>
                      <td className={`text-right py-3 px-4 font-semibold ${Number(excessCost) > 0 ? 'text-warning' : 'text-success'}`}>
                        ${excessCost}
                      </td>
                      <td className="text-right py-3 px-4">
                        <span
                          className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${
                            machine.status === 'efficient'
                              ? 'bg-success/20 text-success'
                              : machine.status === 'average'
                              ? 'bg-warning/20 text-warning'
                              : 'bg-destructive/20 text-destructive'
                          }`}
                        >
                          {machine.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-border font-semibold">
                  <td className="py-3 px-4">Total</td>
                  <td className="text-right py-3 px-4">{metrics.totalPower}</td>
                  <td className="text-right py-3 px-4">{metrics.baselinePower}</td>
                  <td className="text-right py-3 px-4">${metrics.totalCost}</td>
                  <td className="text-right py-3 px-4 text-warning">${metrics.savingsPotential}</td>
                  <td></td>
                </tr>
              </tfoot>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
