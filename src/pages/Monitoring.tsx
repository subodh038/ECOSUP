import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { generateHistoricalData, generateMachineData, EnergyDataPoint, MachineData } from "@/lib/mockData";
import { Activity, Clock } from "lucide-react";

export default function Monitoring() {
  const [historicalData, setHistoricalData] = useState<EnergyDataPoint[]>([]);
  const [machines, setMachines] = useState<MachineData[]>([]);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const loadData = () => {
      setHistoricalData(generateHistoricalData());
      setMachines(generateMachineData());
      setCurrentTime(new Date());
    };

    loadData();
    const interval = setInterval(loadData, 5000);

    return () => clearInterval(interval);
  }, []);

  const totalCurrentPower = machines.reduce((sum, m) => sum + m.currentPower, 0);

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Energy Monitoring</h1>
          <p className="text-muted-foreground mt-1">
            Live consumption data and historical trends
          </p>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Clock className="w-4 h-4" />
          <span>{currentTime.toLocaleTimeString()}</span>
        </div>
      </div>

      {/* Current Status */}
      <Card className="shadow-card border-primary/30">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-primary" />
                Real-Time Power Consumption
              </CardTitle>
              <CardDescription>Current total across all machines</CardDescription>
            </div>
            <div className="text-right">
              <div className="text-4xl font-bold text-primary">{totalCurrentPower.toFixed(1)}</div>
              <div className="text-sm text-muted-foreground">kW</div>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Historical Trends Chart */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>24-Hour Energy Trends</CardTitle>
          <CardDescription>Power consumption per machine over the last 24 hours</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={400}>
            <AreaChart data={historicalData}>
              <defs>
                <linearGradient id="colorM1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(217 91% 60%)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(217 91% 60%)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorM2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(142 76% 36%)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(142 76% 36%)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorM3" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(38 92% 50%)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(38 92% 50%)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorM4" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(0 84% 60%)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(0 84% 60%)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorM5" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(199 89% 48%)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(199 89% 48%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(217 33% 25%)" />
              <XAxis 
                dataKey="time" 
                stroke="hsl(215 20% 65%)"
                tick={{ fill: 'hsl(215 20% 65%)' }}
              />
              <YAxis 
                stroke="hsl(215 20% 65%)"
                tick={{ fill: 'hsl(215 20% 65%)' }}
                label={{ value: 'Power (kW)', angle: -90, position: 'insideLeft', fill: 'hsl(215 20% 65%)' }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(222 47% 11%)',
                  border: '1px solid hsl(217 33% 25%)',
                  borderRadius: '8px',
                }}
                labelStyle={{ color: 'hsl(210 40% 98%)' }}
              />
              <Legend />
              <Area type="monotone" dataKey="machine1" stroke="hsl(217 91% 60%)" fill="url(#colorM1)" name="CNC Mill A" />
              <Area type="monotone" dataKey="machine2" stroke="hsl(142 76% 36%)" fill="url(#colorM2)" name="Assembly Line B" />
              <Area type="monotone" dataKey="machine3" stroke="hsl(38 92% 50%)" fill="url(#colorM3)" name="Injection Molder C" />
              <Area type="monotone" dataKey="machine4" stroke="hsl(0 84% 60%)" fill="url(#colorM4)" name="Packaging Unit D" />
              <Area type="monotone" dataKey="machine5" stroke="hsl(199 89% 48%)" fill="url(#colorM5)" name="Hydraulic Press E" />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Individual Machine Charts */}
      <div className="grid gap-4 md:grid-cols-2">
        {machines.slice(0, 4).map((machine, idx) => (
          <Card key={machine.id} className="shadow-card">
            <CardHeader>
              <CardTitle className="text-lg">{machine.name}</CardTitle>
              <CardDescription>Last 24 hours</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={historicalData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(217 33% 25%)" />
                  <XAxis 
                    dataKey="time" 
                    stroke="hsl(215 20% 65%)"
                    tick={{ fill: 'hsl(215 20% 65%)', fontSize: 11 }}
                    interval="preserveStartEnd"
                  />
                  <YAxis 
                    stroke="hsl(215 20% 65%)"
                    tick={{ fill: 'hsl(215 20% 65%)', fontSize: 11 }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(222 47% 11%)',
                      border: '1px solid hsl(217 33% 25%)',
                      borderRadius: '8px',
                      fontSize: '12px',
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey={`machine${idx + 1}`} 
                    stroke={
                      machine.status === 'efficient' ? 'hsl(142 76% 36%)' :
                      machine.status === 'average' ? 'hsl(38 92% 50%)' :
                      'hsl(0 84% 60%)'
                    }
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
