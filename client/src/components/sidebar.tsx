import { 
  ChartLine, 
  Users, 
  Wifi, 
  AlertTriangle, 
  BarChart3, 
  Settings,
  Activity
} from "lucide-react";
import { Link, useLocation } from "wouter";

export function Sidebar() {
  const [location] = useLocation();

  const navItems = [
    { icon: ChartLine, label: "Dashboard", href: "/", active: location === "/" },
    { icon: Users, label: "Patients", href: "/patients", active: location === "/patients" },
    { icon: Wifi, label: "IoT Devices", href: "/iot-devices", active: location === "/iot-devices" },
    { icon: AlertTriangle, label: "Alerts", href: "/alerts", active: location === "/alerts" },
    { icon: BarChart3, label: "Analytics", href: "/analytics", active: location === "/analytics" },
    { icon: Settings, label: "Settings", href: "/settings", active: location === "/settings" },
  ];

  return (
    <aside className="w-64 gradient-bg text-white shadow-2xl relative overflow-hidden">
      <div className="absolute inset-0 bg-black opacity-10"></div>
      <div className="relative z-10 p-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
            <Activity className="text-primary text-xl" />
          </div>
          <div>
            <h1 className="text-xl font-bold" data-testid="text-app-title">HealthMonitor</h1>
            <p className="text-sm opacity-80">Pro Dashboard</p>
          </div>
        </div>

        <nav className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 hover:transform hover:scale-105 ${
                  item.active
                    ? "bg-white bg-opacity-20"
                    : "hover:bg-white hover:bg-opacity-20"
                }`}
                data-testid={`link-${item.label.toLowerCase().replace(' ', '-')}`}
              >
                <Icon className="h-5 w-5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-8 p-4 bg-white bg-opacity-10 rounded-lg">
          <h3 className="font-semibold mb-2" data-testid="text-azure-status">Azure Status</h3>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span>IoT Hub</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span>Cosmos DB</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span>Functions</span>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
