import { Sidebar } from "@/components/sidebar";
import { StatsOverview } from "@/components/stats-overview";
import { AlertsPanel } from "@/components/alerts-panel";
import { HealthTrendsChart } from "@/components/health-trends-chart";
import { PatientCard } from "@/components/patient-card";
import { IoTDeviceStatus } from "@/components/iot-device-status";
import { AdvancedFooter } from "@/components/advanced-footer";
import { useQuery } from "@tanstack/react-query";
import { useRealTimeData } from "@/hooks/use-real-time-data";
import { Bell, Menu, X } from "lucide-react";
import { type Patient } from "@shared/schema";
import { type StatsResponse } from "@shared/types";
import { useState } from "react";

export default function Dashboard() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const { data: patients = [] } = useQuery<Patient[]>({
    queryKey: ["/api/patients"],
  });

  const { data: stats } = useQuery<StatsResponse>({
    queryKey: ["/api/stats"],
  });

  // Enable real-time data updates
  useRealTimeData();

  return (
    <div className="min-h-screen flex flex-col">
      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 z-50 mobile-overlay md:hidden" 
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
      
      <div className="flex flex-1">
        {/* Desktop Sidebar */}
        <div className="hidden md:block">
          <Sidebar />
        </div>
        
        {/* Mobile Sidebar */}
        <div className={`fixed inset-y-0 left-0 z-50 md:hidden mobile-sidebar ${
          mobileMenuOpen ? 'open' : ''
        }`}>
          <Sidebar />
        </div>
        
        <main className="flex-1 overflow-auto">
          {/* Top Navigation */}
          <header className="bg-card border-b border-border p-4 md:p-6 sticky top-0 z-40 glass-morphism">
            <div className="flex items-center justify-between">
              {/* Mobile Menu Button */}
              <button 
                className="md:hidden p-2 rounded-lg hover:bg-muted transition-colors"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                data-testid="button-mobile-menu"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
              
              <div className="mobile-responsive-text">
                <h2 className="text-xl md:text-2xl font-bold" data-testid="dashboard-title">Patient Monitoring Dashboard</h2>
                <p className="text-sm md:text-base text-muted-foreground">
                  Real-time health data from <span className="font-semibold">{stats?.totalDevices || 0}</span> connected devices
                </p>
              </div>
              <div className="flex items-center gap-2 md:gap-4">
                <div className="relative">
                  <button 
                    className="p-2 rounded-lg hover:bg-muted transition-colors relative"
                    data-testid="button-notifications"
                  >
                    <Bell className="h-5 w-5" />
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-destructive text-destructive-foreground rounded-full text-xs flex items-center justify-center animate-pulse">
                      3
                    </span>
                  </button>
                </div>
                <div className="hidden sm:flex items-center gap-3">
                  <img 
                    src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=64&h=64" 
                    alt="Dr. Sarah Johnson" 
                    className="w-10 h-10 rounded-full" 
                    data-testid="img-user-avatar"
                  />
                  <div>
                    <p className="font-medium" data-testid="text-user-name">Dr. Sarah Johnson</p>
                    <p className="text-sm text-muted-foreground">Head of Cardiology</p>
                  </div>
                </div>
              </div>
            </div>
          </header>

          {/* Dashboard Content */}
          <div className="p-4 md:p-6 space-y-4 md:space-y-6">
            <StatsOverview />
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
              <div className="lg:col-span-1">
                <AlertsPanel />
              </div>
              <div className="lg:col-span-2">
                <HealthTrendsChart />
              </div>
            </div>

            <div className="mobile-card-grid gap-4 md:gap-6">
              {patients.map((patient) => (
                <PatientCard key={patient.id} patient={patient} />
              ))}
            </div>

            <IoTDeviceStatus />
          </div>
        </main>
      </div>
      
      <AdvancedFooter />
    </div>
  );
}
