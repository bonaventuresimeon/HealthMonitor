import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Sidebar } from "@/components/sidebar";
import { AdvancedFooter } from "@/components/advanced-footer";
import { AlertTriangle, CheckCircle, Clock, Filter, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { type Alert, type Patient } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";

export default function AlertsPage() {
  const [filter, setFilter] = useState<"all" | "critical" | "warning" | "unread">("all");
  const [searchTerm, setSearchTerm] = useState("");
  const queryClient = useQueryClient();

  const { data: alerts = [], isLoading: alertsLoading } = useQuery<Alert[]>({
    queryKey: ["/api/alerts"],
  });

  const { data: patients = [] } = useQuery<Patient[]>({
    queryKey: ["/api/patients"],
  });

  const markAsReadMutation = useMutation({
    mutationFn: (alertId: string) => 
      apiRequest("PATCH", `/api/alerts/${alertId}/read`, {}),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/alerts"] });
      queryClient.invalidateQueries({ queryKey: ["/api/alerts/critical"] });
    },
  });

  const getPatientName = (patientId: string | null) => {
    if (!patientId) return "Unknown Patient";
    const patient = patients.find(p => p.id === patientId);
    return patient ? patient.name : `Patient #${patientId}`;
  };

  const getAlertColor = (type: string) => {
    switch (type) {
      case "critical": return {
        bg: "bg-red-50 dark:bg-red-950",
        border: "border-red-200 dark:border-red-800",
        text: "text-red-700 dark:text-red-300",
        badge: "destructive" as const
      };
      case "warning": return {
        bg: "bg-orange-50 dark:bg-orange-950",
        border: "border-orange-200 dark:border-orange-800", 
        text: "text-orange-700 dark:text-orange-300",
        badge: "secondary" as const
      };
      default: return {
        bg: "bg-blue-50 dark:bg-blue-950",
        border: "border-blue-200 dark:border-blue-800",
        text: "text-blue-700 dark:text-blue-300",
        badge: "default" as const
      };
    }
  };

  const getTimeAgo = (date: Date | string) => {
    const now = new Date();
    const alertTime = new Date(date);
    const diffInMinutes = Math.floor((now.getTime() - alertTime.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return "Just now";
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    const hours = Math.floor(diffInMinutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  const filteredAlerts = alerts.filter(alert => {
    const matchesFilter = filter === "all" || 
      (filter === "critical" && alert.type === "critical") ||
      (filter === "warning" && alert.type === "warning") ||
      (filter === "unread" && !alert.isRead);
    
    const matchesSearch = searchTerm === "" || 
      alert.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
      getPatientName(alert.patientId).toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesFilter && matchesSearch;
  });

  const criticalCount = alerts.filter(a => a.type === "critical").length;
  const warningCount = alerts.filter(a => a.type === "warning").length;
  const unreadCount = alerts.filter(a => !a.isRead).length;

  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex flex-1">
        <Sidebar />
        
        <main className="flex-1 overflow-auto">
          {/* Header */}
          <header className="bg-card border-b border-border p-6 sticky top-0 z-40 glass-morphism">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold" data-testid="page-title">Alert Management</h2>
                <p className="text-muted-foreground">Monitor and manage patient alerts and notifications</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search alerts..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 w-64"
                    data-testid="input-search"
                  />
                </div>
              </div>
            </div>
          </header>

          <div className="p-6">
            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
              <Card className="hover-lift">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                      <AlertTriangle className="h-6 w-6 text-red-600" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-red-600" data-testid="text-critical-count">{criticalCount}</p>
                      <p className="text-sm text-muted-foreground">Critical</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover-lift">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                      <Clock className="h-6 w-6 text-orange-600" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-orange-600" data-testid="text-warning-count">{warningCount}</p>
                      <p className="text-sm text-muted-foreground">Warning</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover-lift">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Filter className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-blue-600" data-testid="text-unread-count">{unreadCount}</p>
                      <p className="text-sm text-muted-foreground">Unread</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover-lift">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                      <CheckCircle className="h-6 w-6 text-green-600" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-green-600" data-testid="text-total-count">{alerts.length}</p>
                      <p className="text-sm text-muted-foreground">Total</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Filter Buttons */}
            <div className="flex gap-2 mb-6">
              {[
                { key: "all", label: "All Alerts" },
                { key: "critical", label: "Critical" },
                { key: "warning", label: "Warning" },
                { key: "unread", label: "Unread" }
              ].map((filterOption) => (
                <Button
                  key={filterOption.key}
                  variant={filter === filterOption.key ? "default" : "outline"}
                  onClick={() => setFilter(filterOption.key as any)}
                  data-testid={`button-filter-${filterOption.key}`}
                >
                  {filterOption.label}
                </Button>
              ))}
            </div>

            {/* Alerts List */}
            <Card>
              <CardHeader>
                <CardTitle>Alerts ({filteredAlerts.length})</CardTitle>
              </CardHeader>
              <CardContent>
                {alertsLoading ? (
                  <div className="space-y-4">
                    {[...Array(5)].map((_, i) => (
                      <div key={i} className="h-20 bg-muted animate-pulse rounded-lg"></div>
                    ))}
                  </div>
                ) : filteredAlerts.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <AlertTriangle className="h-12 w-12 mx-auto mb-2 opacity-50" />
                    <p>No alerts found matching your criteria</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {filteredAlerts.map((alert) => {
                      const colors = getAlertColor(alert.type);
                      return (
                        <Card 
                          key={alert.id} 
                          className={`${colors.bg} ${colors.border} ${!alert.isRead ? 'ring-2 ring-primary/20' : ''}`}
                          data-testid={`card-alert-${alert.id}`}
                        >
                          <CardContent className="p-4">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-2">
                                  <Badge variant={colors.badge}>{alert.type}</Badge>
                                  {!alert.isRead && (
                                    <Badge variant="outline" className="text-xs">New</Badge>
                                  )}
                                  <span className="text-sm text-muted-foreground">
                                    {getTimeAgo(alert.createdAt!)}
                                  </span>
                                </div>
                                <p className="font-medium mb-1" data-testid={`text-patient-${alert.id}`}>
                                  {getPatientName(alert.patientId)}
                                </p>
                                <p className={`text-sm ${colors.text}`} data-testid={`text-message-${alert.id}`}>
                                  {alert.message}
                                </p>
                              </div>
                              <div className="flex gap-2 ml-4">
                                {!alert.isRead && (
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => markAsReadMutation.mutate(alert.id)}
                                    disabled={markAsReadMutation.isPending}
                                    data-testid={`button-mark-read-${alert.id}`}
                                  >
                                    Mark Read
                                  </Button>
                                )}
                                <Button size="sm" variant="outline" data-testid={`button-view-patient-${alert.id}`}>
                                  View Patient
                                </Button>
                              </div>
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