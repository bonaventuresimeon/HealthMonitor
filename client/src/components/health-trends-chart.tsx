import { useState } from "react";
import { Button } from "@/components/ui/button";

export function HealthTrendsChart() {
  const [activeMetric, setActiveMetric] = useState("heart_rate");

  const metrics = [
    { id: "heart_rate", label: "Heart Rate", active: true },
    { id: "blood_pressure", label: "Blood Pressure", active: false },
    { id: "temperature", label: "Temperature", active: false },
  ];

  // Sample chart data for demonstration
  const chartData = [45, 60, 75, 55, 80, 65, 70];
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  const statsData = {
    heart_rate: { average: 78, peak: 142, resting: 65 },
    blood_pressure: { average: "120/80", peak: "180/110", resting: "110/70" },
    temperature: { average: "98.4°F", peak: "99.2°F", resting: "97.8°F" },
  };

  const currentStats = statsData[activeMetric as keyof typeof statsData];

  return (
    <div className="gradient-card rounded-xl p-6 shadow-lg hover-lift chart-3d">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold" data-testid="text-chart-title">Health Trends - Last 7 Days</h3>
        <div className="flex gap-2">
          {metrics.map((metric) => (
            <Button
              key={metric.id}
              variant={activeMetric === metric.id ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveMetric(metric.id)}
              data-testid={`button-metric-${metric.id}`}
              className="transition-all duration-300"
            >
              {metric.label}
            </Button>
          ))}
        </div>
      </div>
      
      {/* 3D Chart Visualization */}
      <div className="h-64 relative overflow-hidden rounded-lg bg-gradient-to-br from-blue-50 to-teal-50 data-stream">
        <div className="absolute inset-0 flex items-end justify-around p-4">
          {chartData.map((value, index) => (
            <div
              key={index}
              className="chart-bar bg-gradient-to-t from-primary to-accent rounded-t-lg shadow-lg cursor-pointer"
              style={{ height: `${value}%`, width: "12%" }}
              data-testid={`chart-bar-${index}`}
            />
          ))}
        </div>
        
        {/* Chart Labels */}
        <div className="absolute bottom-1 left-0 right-0 flex justify-around text-xs text-muted-foreground px-4">
          {days.map((day) => (
            <span key={day}>{day}</span>
          ))}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-4 text-center">
        <div>
          <p className="text-2xl font-bold text-secondary" data-testid="text-chart-average">
            {typeof currentStats.average === "string" ? currentStats.average : currentStats.average}
          </p>
          <p className="text-sm text-muted-foreground">
            Average {activeMetric === "heart_rate" ? "BPM" : ""}
          </p>
        </div>
        <div>
          <p className="text-2xl font-bold text-primary" data-testid="text-chart-peak">
            {typeof currentStats.peak === "string" ? currentStats.peak : currentStats.peak}
          </p>
          <p className="text-sm text-muted-foreground">
            Peak {activeMetric === "heart_rate" ? "BPM" : ""}
          </p>
        </div>
        <div>
          <p className="text-2xl font-bold text-accent" data-testid="text-chart-resting">
            {typeof currentStats.resting === "string" ? currentStats.resting : currentStats.resting}
          </p>
          <p className="text-sm text-muted-foreground">
            Resting {activeMetric === "heart_rate" ? "BPM" : ""}
          </p>
        </div>
      </div>
    </div>
  );
}
