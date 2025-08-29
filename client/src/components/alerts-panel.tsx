import { useQuery } from "@tanstack/react-query";
import { AlertTriangle } from "lucide-react";
import { type Alert, type Patient } from "@shared/schema";

export function AlertsPanel() {
  const { data: alerts = [], isLoading } = useQuery<Alert[]>({
    queryKey: ["/api/alerts/critical"],
  });

  const { data: patients = [] } = useQuery<Patient[]>({
    queryKey: ["/api/patients"],
  });

  const getPatientName = (patientId: string | null) => {
    if (!patientId) return "Unknown Patient";
    const patient = patients.find(p => p.id === patientId);
    return patient ? patient.name : `Patient #${patientId}`;
  };

  const getAlertColor = (type: string) => {
    switch (type) {
      case "critical":
        return {
          border: "border-destructive",
          bg: "bg-destructive bg-opacity-5",
          dot: "bg-destructive",
          text: "text-destructive",
        };
      case "warning":
        return {
          border: "border-orange-400",
          bg: "bg-orange-50",
          dot: "bg-orange-400",
          text: "text-orange-600",
        };
      default:
        return {
          border: "border-yellow-400",
          bg: "bg-yellow-50",
          dot: "bg-yellow-400",
          text: "text-yellow-600",
        };
    }
  };

  const getTimeAgo = (date: Date | string) => {
    const now = new Date();
    const alertTime = new Date(date);
    const diffInMinutes = Math.floor((now.getTime() - alertTime.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return "Just now";
    if (diffInMinutes < 60) return `${diffInMinutes} minutes ago`;
    const hours = Math.floor(diffInMinutes / 60);
    return `${hours} hour${hours > 1 ? 's' : ''} ago`;
  };

  if (isLoading) {
    return (
      <div className="gradient-card rounded-xl p-6 shadow-lg hover-lift h-full">
        <div className="animate-pulse">
          <div className="h-6 bg-muted rounded mb-4"></div>
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-20 bg-muted rounded-lg"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="gradient-card rounded-xl p-6 shadow-lg hover-lift h-full">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold" data-testid="text-alerts-title">Critical Alerts</h3>
        <AlertTriangle className="text-destructive animate-pulse" />
      </div>
      <div className="space-y-4">
        {alerts.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <AlertTriangle className="h-12 w-12 mx-auto mb-2 opacity-50" />
            <p>No critical alerts at this time</p>
          </div>
        ) : (
          alerts.map((alert) => {
            const colors = getAlertColor(alert.type);
            return (
              <div
                key={alert.id}
                className={`p-4 border rounded-lg animate-fade-in ${colors.border} ${colors.bg}`}
                data-testid={`card-alert-${alert.id}`}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-2 h-2 rounded-full mt-2 animate-pulse ${colors.dot}`}></div>
                  <div className="flex-1">
                    <p className="font-medium text-sm" data-testid={`text-alert-patient-${alert.id}`}>
                      {getPatientName(alert.patientId)}
                    </p>
                    <p className={`text-sm ${colors.text}`} data-testid={`text-alert-message-${alert.id}`}>
                      {alert.message}
                    </p>
                    <p className="text-xs text-muted-foreground" data-testid={`text-alert-time-${alert.id}`}>
                      {getTimeAgo(alert.createdAt!)}
                    </p>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
