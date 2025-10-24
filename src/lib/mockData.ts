// Simulated data for Energy Efficiency Advisor

export interface MachineData {
  id: string;
  name: string;
  status: 'efficient' | 'average' | 'high';
  currentPower: number; // kW
  baseline: number; // kW
  dailyCost: number; // USD
  efficiency: number; // percentage
}

export interface EnergyDataPoint {
  time: string;
  machine1: number;
  machine2: number;
  machine3: number;
  machine4: number;
  machine5: number;
}

export interface InsightData {
  id: string;
  type: 'warning' | 'suggestion' | 'info';
  machine: string;
  message: string;
  impact: string;
  priority: 'high' | 'medium' | 'low';
}

// Generate random power consumption within a range
const randomPower = (base: number, variance: number) => 
  base + (Math.random() - 0.5) * variance;

// Get machine status based on efficiency
const getStatus = (current: number, baseline: number): MachineData['status'] => {
  const ratio = current / baseline;
  if (ratio <= 1.1) return 'efficient';
  if (ratio <= 1.3) return 'average';
  return 'high';
};

// Mock machine data generator
export const generateMachineData = (): MachineData[] => {
  const machines = [
    { name: 'CNC Mill A', baseline: 45, variance: 15 },
    { name: 'Assembly Line B', baseline: 120, variance: 30 },
    { name: 'Injection Molder C', baseline: 85, variance: 25 },
    { name: 'Packaging Unit D', baseline: 35, variance: 10 },
    { name: 'Hydraulic Press E', baseline: 95, variance: 35 },
  ];

  return machines.map((m, idx) => {
    const currentPower = randomPower(m.baseline, m.variance);
    const status = getStatus(currentPower, m.baseline);
    const efficiency = Math.min(100, (m.baseline / currentPower) * 100);
    
    return {
      id: `M${idx + 1}`,
      name: m.name,
      status,
      currentPower: Number(currentPower.toFixed(1)),
      baseline: m.baseline,
      dailyCost: Number((currentPower * 24 * 0.12).toFixed(2)), // $0.12 per kWh
      efficiency: Number(efficiency.toFixed(1)),
    };
  });
};

// Generate historical data for the last 24 hours
export const generateHistoricalData = (): EnergyDataPoint[] => {
  const data: EnergyDataPoint[] = [];
  const now = new Date();

  for (let i = 23; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 60 * 60 * 1000);
    const hourStr = time.getHours().toString().padStart(2, '0') + ':00';
    
    // Simulate day/night pattern with some randomness
    const dayFactor = Math.sin(((23 - i) / 24) * Math.PI) * 0.3 + 0.7;
    
    data.push({
      time: hourStr,
      machine1: Number((randomPower(45, 10) * dayFactor).toFixed(1)),
      machine2: Number((randomPower(120, 20) * dayFactor).toFixed(1)),
      machine3: Number((randomPower(85, 20) * dayFactor).toFixed(1)),
      machine4: Number((randomPower(35, 8) * dayFactor).toFixed(1)),
      machine5: Number((randomPower(95, 25) * dayFactor).toFixed(1)),
    });
  }

  return data;
};

// Generate efficiency insights
export const generateInsights = (machines: MachineData[]): InsightData[] => {
  const insights: InsightData[] = [];

  machines.forEach((machine) => {
    if (machine.status === 'high') {
      insights.push({
        id: `insight-${machine.id}-1`,
        type: 'warning',
        machine: machine.name,
        message: `${machine.name} consuming ${((machine.currentPower / machine.baseline - 1) * 100).toFixed(0)}% more than baseline`,
        impact: `Estimated extra cost: $${((machine.currentPower - machine.baseline) * 24 * 0.12).toFixed(2)}/day`,
        priority: 'high',
      });

      insights.push({
        id: `insight-${machine.id}-2`,
        type: 'suggestion',
        machine: machine.name,
        message: `Schedule ${machine.name} during off-peak hours (23:00-06:00)`,
        impact: 'Save up to 30% on energy costs',
        priority: 'medium',
      });
    } else if (machine.status === 'average') {
      insights.push({
        id: `insight-${machine.id}-3`,
        type: 'info',
        machine: machine.name,
        message: `${machine.name} performance within acceptable range`,
        impact: 'Monitor for efficiency improvements',
        priority: 'low',
      });
    }
  });

  // Add general recommendations
  if (insights.length === 0) {
    insights.push({
      id: 'insight-general',
      type: 'info',
      machine: 'All Systems',
      message: 'All machines operating efficiently',
      impact: 'Continue current optimization strategy',
      priority: 'low',
    });
  }

  return insights;
};

// Calculate total metrics
export const calculateTotalMetrics = (machines: MachineData[]) => {
  const totalPower = machines.reduce((sum, m) => sum + m.currentPower, 0);
  const totalCost = machines.reduce((sum, m) => sum + m.dailyCost, 0);
  const avgEfficiency = machines.reduce((sum, m) => sum + m.efficiency, 0) / machines.length;
  const baselinePower = machines.reduce((sum, m) => sum + m.baseline, 0);
  
  return {
    totalPower: Number(totalPower.toFixed(1)),
    totalCost: Number(totalCost.toFixed(2)),
    avgEfficiency: Number(avgEfficiency.toFixed(1)),
    baselinePower: Number(baselinePower.toFixed(1)),
    savingsPotential: Number(((totalPower - baselinePower) * 24 * 0.12).toFixed(2)),
  };
};
