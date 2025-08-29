import { useQuery } from "@tanstack/react-query";
import { UserCheck, AlertTriangle, Wifi, Database } from "lucide-react";
import { type StatsResponse } from "@shared/types";

export function StatsOverview() {
  const { data: stats, isLoading } = useQuery<StatsResponse>({
    queryKey: ["/api/stats"],
  });

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="gradient-card rounded-xl p-6 shadow-lg animate-pulse">
            <div className="h-20 bg-muted rounded"></div>
          </div>
        ))}
      </div>
    );
  }

  const statCards = [
    {
      title: "Active Patients",
      value: stats?.activePatients || 100,
      change: "+12% from last week",
      icon: UserCheck,
      color: "primary",
      positive: true,
    },
    {
      title: "Critical Alerts",
      value: stats?.criticalAlerts || 0,
      change: "Requires immediate attention",
      icon: AlertTriangle,
      color: "destructive",
      positive: false,
    },
    {
      title: "Device Connectivity",
      value: stats?.deviceConnectivity || "0%",
      change: "Excellent network status",
      icon: Wifi,
      color: "secondary",
      positive: true,
    },
    {
      title: "Data Processing",
      value: stats?.dataPoints || "0",
      change: "Points processed today",
      icon: Database,
      color: "accent",
      positive: true,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {statCards.map((stat) => {
        const Icon = stat.icon;
        return (
          <div
            key={stat.title}
            className="gradient-card rounded-xl p-6 hover-lift shadow-lg health-indicator"
            data-testid={`card-stat-${stat.title.toLowerCase().replace(/\s+/g, '-')}`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{stat.title}</p>
                <p className={`text-3xl font-bold ${
                  stat.color === "destructive" ? "text-destructive" :
                  stat.color === "secondary" ? "text-secondary" :
                  stat.color === "accent" ? "text-accent" : "text-foreground"
                }`} data-testid={`text-stat-value-${stat.title.toLowerCase().replace(/\s+/g, '-')}`}>
                  {stat.value}
                </p>
                <p className={`text-sm ${
                  stat.positive ? "text-secondary" : "text-destructive"
                }`}>
                  {stat.change}
                </p>
              </div>
              <div className={`w-12 h-12 bg-opacity-10 rounded-xl flex items-center justify-center ${
                stat.color === "destructive" ? "bg-destructive" :
                stat.color === "secondary" ? "bg-secondary" :
                stat.color === "accent" ? "bg-accent" : "bg-primary"
              }`}>
                <Icon className={`text-xl ${
                  stat.color === "destructive" ? "text-destructive" :
                  stat.color === "secondary" ? "text-secondary" :
                  stat.color === "accent" ? "text-accent" : "text-primary"
                } ${stat.color === "destructive" ? "animate-pulse" : ""}`} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
