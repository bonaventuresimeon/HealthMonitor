import { useQuery } from "@tanstack/react-query";
import { Sidebar } from "@/components/sidebar";
import { AdvancedFooter } from "@/components/advanced-footer";
import { Activity, Wifi, WifiOff, Settings, Monitor, Heart, Thermometer, Droplet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { type IoTDevice, type Patient } from "@shared/schema";

export default function IoTDevicesPage() {
  const { data: devices = [], isLoading: devicesLoading } = useQuery<IoTDevice[]>({
    queryKey: ["/api/devices"],
  });

  const { data: patients = [] } = useQuery<Patient[]>({
    queryKey: ["/api/patients"],
  });

  const getPatientName = (patientId: string | null) => {
    if (!patientId) return "Unassigned";
    const patient = patients.find(p => p.id === patientId);
    return patient ? patient.name : `Patient #${patientId}`;
  };

  const getDeviceIcon = (type: string) => {
    switch (type) {
      case "heart_monitor": return Heart;
      case "bp_monitor": return Activity;
      case "glucose_meter": return Droplet;
      case "pulse_oximeter": return Thermometer;
      default: return Monitor;
    }
  };

  const getDeviceLabel = (type: string) => {
    switch (type) {
      case "heart_monitor": return "Heart Monitor";
      case "bp_monitor": return "Blood Pressure Monitor";
      case "glucose_meter": return "Glucose Meter";
      case "pulse_oximeter": return "Pulse Oximeter";
      default: return "Unknown Device";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "online": return "bg-green-500";
      case "offline": return "bg-red-500";
      case "maintenance": return "bg-yellow-500";
      default: return "bg-gray-500";
    }
  };

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "online": return "default" as const;
      case "offline": return "destructive" as const;
      case "maintenance": return "secondary" as const;
      default: return "outline" as const;
    }
  };

  const onlineDevices = devices.filter(d => d.status === "online").length;
  const offlineDevices = devices.filter(d => d.status === "offline").length;
  const maintenanceDevices = devices.filter(d => d.status === "maintenance").length;

  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex flex-1">
        <Sidebar />
        
        <main className="flex-1 overflow-auto">
          {/* Header */}
          <header className="bg-card border-b border-border p-6 sticky top-0 z-40 glass-morphism">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold" data-testid="page-title">IoT Device Management</h2>
                <p className="text-muted-foreground">Monitor and manage all connected medical devices</p>
              </div>
              <div className="flex items-center gap-4">
                <Button data-testid="button-add-device">
                  <Monitor className="h-4 w-4 mr-2" />
                  Add Device
                </Button>
              </div>
            </div>
          </header>

          {/* Stats Overview */}
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
              <Card className="hover-lift">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                      <Wifi className="h-6 w-6 text-green-600" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-green-600" data-testid="text-online-count">{onlineDevices}</p>
                      <p className="text-sm text-muted-foreground">Online</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover-lift">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                      <WifiOff className="h-6 w-6 text-red-600" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-red-600" data-testid="text-offline-count">{offlineDevices}</p>
                      <p className="text-sm text-muted-foreground">Offline</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover-lift">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                      <Settings className="h-6 w-6 text-yellow-600" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-yellow-600" data-testid="text-maintenance-count">{maintenanceDevices}</p>
                      <p className="text-sm text-muted-foreground">Maintenance</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover-lift">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Monitor className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-blue-600" data-testid="text-total-count">{devices.length}</p>
                      <p className="text-sm text-muted-foreground">Total Devices</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Device List */}
            <Card>
              <CardHeader>
                <CardTitle>All Devices</CardTitle>
              </CardHeader>
              <CardContent>
                {devicesLoading ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {[...Array(6)].map((_, i) => (
                      <div key={i} className="h-32 bg-muted animate-pulse rounded-lg"></div>
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {devices.map((device) => {
                      const Icon = getDeviceIcon(device.type);
                      return (
                        <Card key={device.id} className="hover-lift" data-testid={`card-device-${device.id}`}>
                          <CardContent className="p-4">
                            <div className="flex items-start justify-between mb-3">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                                  <Icon className="h-5 w-5 text-primary" />
                                </div>
                                <div>
                                  <p className="font-medium text-sm">{getDeviceLabel(device.type)}</p>
                                  <p className="text-xs text-muted-foreground">ID: {device.id.slice(0, 8)}</p>
                                </div>
                              </div>
                              <Badge variant={getStatusVariant(device.status)} data-testid={`badge-status-${device.id}`}>
                                {device.status}
                              </Badge>
                            </div>
                            
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">Patient:</span>
                                <span data-testid={`text-patient-${device.id}`}>{getPatientName(device.patientId)}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">Uptime:</span>
                                <span data-testid={`text-uptime-${device.id}`}>{device.uptime}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">Last Seen:</span>
                                <span className="text-xs" data-testid={`text-lastseen-${device.id}`}>
                                  {device.lastSeen ? new Date(device.lastSeen).toLocaleString() : "Never"}
                                </span>
                              </div>
                            </div>

                            <div className="mt-4 flex gap-2">
                              <Button size="sm" variant="outline" className="flex-1" data-testid={`button-configure-${device.id}`}>
                                Configure
                              </Button>
                              <Button size="sm" variant="outline" data-testid={`button-logs-${device.id}`}>
                                Logs
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
      
      <AdvancedFooter />
    </div>
  );
}