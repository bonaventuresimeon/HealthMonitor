import { useQuery } from "@tanstack/react-query";
import { Sidebar } from "@/components/sidebar";
import { AdvancedFooter } from "@/components/advanced-footer";
import { BarChart3, TrendingUp, TrendingDown, Activity, Users, Calendar } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { type Patient, type Alert, type IoTDevice } from "@shared/schema";

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState<"7d" | "30d" | "90d">("30d");

  const { data: patients = [] } = useQuery<Patient[]>({
    queryKey: ["/api/patients"],
  });

  const { data: alerts = [] } = useQuery<Alert[]>({
    queryKey: ["/api/alerts"],
  });

  const { data: devices = [] } = useQuery<IoTDevice[]>({
    queryKey: ["/api/devices"],
  });

  // Calculate analytics data
  const criticalPatients = patients.filter(p => p.status === "critical").length;
  const warningPatients = patients.filter(p => p.status === "warning").length;
  const stablePatients = patients.filter(p => p.status === "stable").length;

  const totalAlerts = alerts.length;
  const criticalAlerts = alerts.filter(a => a.type === "critical").length;
  const warningAlerts = alerts.filter(a => a.type === "warning").length;

  const onlineDevices = devices.filter(d => d.status === "online").length;
  const deviceUptime = devices.length > 0 ? ((onlineDevices / devices.length) * 100).toFixed(1) : "0";

  // Disease distribution
  const diseases = [
    { name: "Kidney Disease", count: 18, trend: "+2.3%" },
    { name: "Malaria", count: 15, trend: "-1.2%" },
    { name: "Typhoid", count: 12, trend: "+0.8%" },
    { name: "Yellow Fever", count: 8, trend: "-0.5%" },
    { name: "Diabetes", count: 14, trend: "+1.5%" },
    { name: "Hypertension", count: 16, trend: "+0.9%" },
    { name: "Heart Disease", count: 11, trend: "+2.1%" },
    { name: "Others", count: 6, trend: "-0.3%" }
  ];

  // Age distribution
  const ageGroups = [
    { range: "18-30", count: patients.filter(p => p.age >= 18 && p.age <= 30).length },
    { range: "31-45", count: patients.filter(p => p.age >= 31 && p.age <= 45).length },
    { range: "46-60", count: patients.filter(p => p.age >= 46 && p.age <= 60).length },
    { range: "60+", count: patients.filter(p => p.age > 60).length }
  ];

  // Device performance data
  const deviceTypes = [
    { type: "Heart Monitors", count: devices.filter(d => d.type === "heart_monitor").length, online: devices.filter(d => d.type === "heart_monitor" && d.status === "online").length },
    { type: "BP Monitors", count: devices.filter(d => d.type === "bp_monitor").length, online: devices.filter(d => d.type === "bp_monitor" && d.status === "online").length },
    { type: "Glucose Meters", count: devices.filter(d => d.type === "glucose_meter").length, online: devices.filter(d => d.type === "glucose_meter" && d.status === "online").length },
    { type: "Pulse Oximeters", count: devices.filter(d => d.type === "pulse_oximeter").length, online: devices.filter(d => d.type === "pulse_oximeter" && d.status === "online").length }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex flex-1">
        <Sidebar />
        
        <main className="flex-1 overflow-auto">
          {/* Header */}
          <header className="bg-card border-b border-border p-6 sticky top-0 z-40 glass-morphism">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold" data-testid="page-title">Advanced Analytics</h2>
                <p className="text-muted-foreground">Comprehensive insights into patient health and system performance</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex gap-2">
                  {[
                    { key: "7d", label: "7 Days" },
                    { key: "30d", label: "30 Days" }, 
                    { key: "90d", label: "90 Days" }
                  ].map((range) => (
                    <Button
                      key={range.key}
                      variant={timeRange === range.key ? "default" : "outline"}
                      size="sm"
                      onClick={() => setTimeRange(range.key as any)}
                      data-testid={`button-timerange-${range.key}`}
                    >
                      {range.label}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </header>

          <div className="p-6 space-y-6">
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="hover-lift gradient-card">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Total Patients</p>
                      <p className="text-3xl font-bold" data-testid="text-total-patients">{patients.length}</p>
                      <div className="flex items-center gap-1 mt-1">
                        <TrendingUp className="h-4 w-4 text-green-500" />
                        <span className="text-sm text-green-500">+12%</span>
                      </div>
                    </div>
                    <Users className="h-8 w-8 text-primary" />
                  </div>
                </CardContent>
              </Card>

              <Card className="hover-lift gradient-card">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Critical Cases</p>
                      <p className="text-3xl font-bold text-red-600" data-testid="text-critical-patients">{criticalPatients}</p>
                      <div className="flex items-center gap-1 mt-1">
                        <TrendingDown className="h-4 w-4 text-green-500" />
                        <span className="text-sm text-green-500">-8%</span>
                      </div>
                    </div>
                    <Activity className="h-8 w-8 text-red-600" />
                  </div>
                </CardContent>
              </Card>

              <Card className="hover-lift gradient-card">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Device Uptime</p>
                      <p className="text-3xl font-bold text-green-600" data-testid="text-device-uptime">{deviceUptime}%</p>
                      <div className="flex items-center gap-1 mt-1">
                        <TrendingUp className="h-4 w-4 text-green-500" />
                        <span className="text-sm text-green-500">+2.1%</span>
                      </div>
                    </div>
                    <BarChart3 className="h-8 w-8 text-green-600" />
                  </div>
                </CardContent>
              </Card>

              <Card className="hover-lift gradient-card">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Daily Alerts</p>
                      <p className="text-3xl font-bold text-orange-600" data-testid="text-daily-alerts">{totalAlerts}</p>
                      <div className="flex items-center gap-1 mt-1">
                        <TrendingDown className="h-4 w-4 text-green-500" />
                        <span className="text-sm text-green-500">-15%</span>
                      </div>
                    </div>
                    <Calendar className="h-8 w-8 text-orange-600" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Patient Status Distribution */}
              <Card className="hover-lift">
                <CardHeader>
                  <CardTitle>Patient Status Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        <span>Stable</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium" data-testid="text-stable-count">{stablePatients}</span>
                        <div className="w-24 h-2 bg-gray-200 rounded-full">
                          <div 
                            className="h-2 bg-green-500 rounded-full" 
                            style={{ width: `${(stablePatients / patients.length) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                        <span>Warning</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium" data-testid="text-warning-count">{warningPatients}</span>
                        <div className="w-24 h-2 bg-gray-200 rounded-full">
                          <div 
                            className="h-2 bg-orange-500 rounded-full" 
                            style={{ width: `${(warningPatients / patients.length) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                        <span>Critical</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium" data-testid="text-critical-count-chart">{criticalPatients}</span>
                        <div className="w-24 h-2 bg-gray-200 rounded-full">
                          <div 
                            className="h-2 bg-red-500 rounded-full" 
                            style={{ width: `${(criticalPatients / patients.length) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Age Distribution */}
              <Card className="hover-lift">
                <CardHeader>
                  <CardTitle>Age Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {ageGroups.map((group) => (
                      <div key={group.range} className="flex items-center justify-between">
                        <span>{group.range} years</span>
                        <div className="flex items-center gap-2">
                          <span className="font-medium" data-testid={`text-age-${group.range}`}>{group.count}</span>
                          <div className="w-24 h-2 bg-gray-200 rounded-full">
                            <div 
                              className="h-2 bg-blue-500 rounded-full" 
                              style={{ width: `${(group.count / patients.length) * 100}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Disease Analytics & Device Performance */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Disease Distribution */}
              <Card className="hover-lift">
                <CardHeader>
                  <CardTitle>Disease Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {diseases.map((disease) => (
                      <div key={disease.name} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                        <div>
                          <p className="font-medium">{disease.name}</p>
                          <p className="text-sm text-muted-foreground">{disease.count} patients</p>
                        </div>
                        <Badge 
                          variant={disease.trend.startsWith('+') ? 'default' : 'destructive'}
                          data-testid={`badge-trend-${disease.name.toLowerCase().replace(/\s+/g, '-')}`}
                        >
                          {disease.trend}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Device Performance */}
              <Card className="hover-lift">
                <CardHeader>
                  <CardTitle>Device Performance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {deviceTypes.map((device) => (
                      <div key={device.type} className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">{device.type}</p>
                          <p className="text-sm text-muted-foreground">
                            {device.online}/{device.count} online
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium" data-testid={`text-device-${device.type.toLowerCase().replace(/\s+/g, '-')}-uptime`}>
                            {device.count > 0 ? ((device.online / device.count) * 100).toFixed(1) : 0}%
                          </p>
                          <div className="w-16 h-1 bg-gray-200 rounded-full mt-1">
                            <div 
                              className="h-1 bg-green-500 rounded-full" 
                              style={{ width: `${device.count > 0 ? (device.online / device.count) * 100 : 0}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
      
      <AdvancedFooter />
    </div>
  );
}