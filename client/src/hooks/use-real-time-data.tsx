import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";

export function useRealTimeData() {
  const queryClient = useQueryClient();

  useEffect(() => {
    // Simulate real-time data updates
    const interval = setInterval(() => {
      // Invalidate queries to trigger refetch and simulate real-time updates
      queryClient.invalidateQueries({ queryKey: ["/api/stats"] });
      queryClient.invalidateQueries({ queryKey: ["/api/patients"] });
      queryClient.invalidateQueries({ queryKey: ["/api/alerts/critical"] });
      queryClient.invalidateQueries({ queryKey: ["/api/devices"] });
    }, 30000); // Update every 30 seconds

    // Simulate visual pulse effects for health indicators
    const pulseInterval = setInterval(() => {
      const healthIndicators = document.querySelectorAll('.health-indicator');
      healthIndicators.forEach((indicator) => {
        const element = indicator as HTMLElement;
        element.style.transform = 'scale(1.01)';
        setTimeout(() => {
          element.style.transform = 'scale(1)';
        }, 200);
      });
    }, 5000); // Pulse every 5 seconds

    // Simulate chart bar updates
    const chartInterval = setInterval(() => {
      const chartBars = document.querySelectorAll('.chart-bar');
      chartBars.forEach((bar, index) => {
        const element = bar as HTMLElement;
        const randomHeight = 40 + Math.random() * 40;
        setTimeout(() => {
          element.style.height = randomHeight + '%';
        }, index * 100);
      });
    }, 10000); // Update charts every 10 seconds

    return () => {
      clearInterval(interval);
      clearInterval(pulseInterval);
      clearInterval(chartInterval);
    };
  }, [queryClient]);
}
