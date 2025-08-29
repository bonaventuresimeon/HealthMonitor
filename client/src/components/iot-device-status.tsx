import { useQuery } from "@tanstack/react-query";
import { Activity, Thermometer, Droplet, Heart } from "lucide-react";
import { type IoTDevice } from "@shared/schema";
import { type StatsResponse } from "@shared/types";

export function IoTDeviceStatus() {
  const { data: devices = [], isLoading } = useQuery<IoTDevice[]>({
    queryKey: ["/api/devices"],
  });

  const { data: stats } = useQuery<StatsResponse>({
    queryKey: ["/api/stats"],
  });

  const getDeviceIcon = (type: string) => {
    switch (type) {
      case "heart_monitor":
        return Heart;
      case "bp_monitor":
        return Activity;
      case "glucose_meter":
        return Droplet;
      case "pulse_oximeter":
        return Thermometer;
      default:
        return Activity;
    }
  };

  const getDeviceLabel = (type: string) => {
    switch (type) {
      case "heart_monitor":
        return "Heart Monitors";
      case "bp_monitor":
        return "BP Monitors";
      case "glucose_meter":
        return "Glucose Meters";
      case "pulse_oximeter":
        return "Pulse Oximeters";
      default:
        return "Unknown Device";
    }
  };

  const getDeviceGradient = (type: string) => {
    switch (type) {
      case "heart_monitor":
        return "from-blue-50 to-indigo-100";
      case "bp_monitor":
        return "from-green-50 to-emerald-100";
      case "glucose_meter":
        return "from-purple-50 to-violet-100";
      case "pulse_oximeter":
        return "from-orange-50 to-amber-100";
      default:
        return "from-gray-50 to-gray-100";
    }
  };

  const getDeviceIconColor = (type: string) => {
    switch (type) {
      case "heart_monitor":
        return "text-primary";
      case "bp_monitor":
        return "text-secondary";
      case "glucose_meter":
        return "text-purple-500";
      case "pulse_oximeter":
        return "text-orange-500";
      default:
        return "text-gray-500";
    }
  };

  // Group devices by type
  const devicesByType = devices.reduce((acc, device) => {
    if (!acc[device.type]) {
      acc[device.type] = [];
    }
    acc[device.type].push(device);
    return acc;
  }, {} as Record<string, IoTDevice[]>);

  const deviceTypes = Object.keys(devicesByType);

  if (isLoading) {
    return (
      <div className="gradient-card rounded-xl p-6 shadow-lg hover-lift">
        <div className="animate-pulse">
          <div className="h-6 bg-muted rounded mb-6"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-24 bg-muted rounded-lg"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="gradient-card rounded-xl p-6 shadow-lg hover-lift">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold" data-testid="text-iot-title">IoT Device Network</h3>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-secondary rounded-full animate-pulse"></div>
          <span className="text-sm text-secondary font-medium" data-testid="text-devices-online">
            {stats?.onlineDevices || 0} Devices Online
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {deviceTypes.map((type) => {
          const typeDevices = devicesByType[type];
          const onlineCount = typeDevices.filter(d => d.status === "online").length;
          const uptime = typeDevices.length > 0 ? typeDevices[0].uptime : "0%";
          const Icon = getDeviceIcon(type);
          
          return (
            <div
              key={type}
              className={`p-4 bg-gradient-to-br rounded-lg hover:shadow-md transition-all duration-300 ${getDeviceGradient(type)}`}
              data-testid={`card-device-type-${type}`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 bg-opacity-20 rounded-lg flex items-center justify-center ${
                  type === "heart_monitor" ? "bg-primary" :
                  type === "bp_monitor" ? "bg-secondary" :
                  type === "glucose_meter" ? "bg-purple-500" : "bg-orange-500"
                }`}>
                  <Icon className={`h-5 w-5 ${getDeviceIconColor(type)}`} />
                </div>
                <div>
                  <p className="font-medium text-sm">{getDeviceLabel(type)}</p>
                  <p className="text-2xl font-bold" data-testid={`text-device-count-${type}`}>
                    {typeDevices.length}
                  </p>
                  <p className="text-xs text-secondary" data-testid={`text-device-uptime-${type}`}>
                    {uptime} uptime
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Azure Services Status */}
      <div className="mt-6 pt-6 border-t border-border">
        <h4 className="font-semibold mb-4" data-testid="text-azure-performance">Azure Services Performance</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-3 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">IoT Hub</p>
                <p className="text-xs text-muted-foreground">Message processing</p>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-secondary" data-testid="text-iot-hub-uptime">99.9%</p>
                <p className="text-xs text-secondary">Uptime</p>
              </div>
            </div>
          </div>

          <div className="p-3 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Cosmos DB</p>
                <p className="text-xs text-muted-foreground">Data storage</p>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-secondary" data-testid="text-cosmos-availability">99.8%</p>
                <p className="text-xs text-secondary">Availability</p>
              </div>
            </div>
          </div>

          <div className="p-3 bg-gradient-to-r from-green-50 to-teal-50 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Functions</p>
                <p className="text-xs text-muted-foreground">Alert processing</p>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-secondary" data-testid="text-functions-success">99.7%</p>
                <p className="text-xs text-secondary">Success rate</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
