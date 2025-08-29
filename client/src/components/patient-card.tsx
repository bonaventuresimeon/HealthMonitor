import { Activity, Thermometer, Droplet, Heart, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { type Patient } from "@shared/schema";

interface PatientCardProps {
  patient: Patient;
}

export function PatientCard({ patient }: PatientCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "critical":
        return {
          dot: "bg-destructive animate-heartbeat",
          text: "text-destructive",
          label: "Critical",
        };
      case "warning":
        return {
          dot: "bg-orange-400 animate-pulse",
          text: "text-orange-600",
          label: "Warning",
        };
      default:
        return {
          dot: "bg-secondary animate-pulse-slow",
          text: "text-secondary",
          label: "Stable",
        };
    }
  };

  const statusColors = getStatusColor(patient.status);

  const getVitalColor = (vital: string, value: string | number) => {
    // Simplified logic for demonstration
    if (vital === "heart_rate" && typeof value === "number") {
      if (value > 120) return "from-red-50 to-red-100 text-destructive";
      if (value > 100) return "from-orange-50 to-orange-100 text-orange-600";
      return "from-green-50 to-green-100 text-secondary";
    }
    return "from-green-50 to-green-100 text-secondary";
  };

  // Sample patient images for demonstration
  const patientImages = {
    "1247": "https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=64&h=64",
    "0892": "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=64&h=64",
    "0451": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=64&h=64",
  };

  return (
    <div className="gradient-card rounded-xl p-6 shadow-lg hover-lift floating-element" data-testid={`card-patient-${patient.id}`}>
      <div className="flex items-center gap-4 mb-4">
        <img 
          src={patientImages[patient.id as keyof typeof patientImages] || "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=64&h=64"} 
          alt={`Patient ${patient.name}`} 
          className="w-12 h-12 rounded-full"
          data-testid={`img-patient-avatar-${patient.id}`}
        />
        <div className="flex-1">
          <h4 className="font-semibold" data-testid={`text-patient-name-${patient.id}`}>{patient.name}</h4>
          <p className="text-sm text-muted-foreground" data-testid={`text-patient-id-${patient.id}`}>Patient ID: #{patient.id}</p>
          <p className="text-xs text-muted-foreground">{patient.age}, {patient.gender}</p>
          {patient.disease && (
            <p className="text-xs font-medium text-destructive" data-testid={`text-patient-disease-${patient.id}`}>
              {patient.disease}
            </p>
          )}
        </div>
        <div className="flex items-center gap-1">
          <div className={`w-3 h-3 rounded-full ${statusColors.dot}`}></div>
          <span className={`text-sm font-medium ${statusColors.text}`} data-testid={`text-patient-status-${patient.id}`}>
            {statusColors.label}
          </span>
        </div>
      </div>

      <div className="space-y-3">
        <div className={`flex items-center justify-between p-3 bg-gradient-to-r rounded-lg ${getVitalColor("heart_rate", patient.heartRate || 0)}`}>
          <div className="flex items-center gap-2">
            <Heart className="h-4 w-4" />
            <span className="text-sm font-medium">Heart Rate</span>
          </div>
          <span className="text-lg font-bold" data-testid={`text-heart-rate-${patient.id}`}>
            {patient.heartRate} BPM
          </span>
        </div>

        <div className="flex items-center justify-between p-3 bg-gradient-to-r from-orange-50 to-orange-100 rounded-lg">
          <div className="flex items-center gap-2">
            <Activity className="h-4 w-4 text-orange-500" />
            <span className="text-sm font-medium">Blood Pressure</span>
          </div>
          <span className="text-lg font-bold text-orange-600" data-testid={`text-blood-pressure-${patient.id}`}>
            {patient.bloodPressure}
          </span>
        </div>

        <div className="flex items-center justify-between p-3 bg-gradient-to-r from-green-50 to-green-100 rounded-lg">
          <div className="flex items-center gap-2">
            <Thermometer className="h-4 w-4 text-secondary" />
            <span className="text-sm font-medium">Temperature</span>
          </div>
          <span className="text-lg font-bold text-secondary" data-testid={`text-temperature-${patient.id}`}>
            {patient.temperature}
          </span>
        </div>

        <div className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg">
          <div className="flex items-center gap-2">
            <Droplet className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium">Oxygen Level</span>
          </div>
          <span className="text-lg font-bold text-primary" data-testid={`text-oxygen-level-${patient.id}`}>
            {patient.oxygenLevel}%
          </span>
        </div>
      </div>

      {/* Disease Symptoms */}
      {patient.symptoms && Array.isArray(patient.symptoms) && patient.symptoms.length > 0 && (
        <div className="mt-4 p-3 bg-muted rounded-lg">
          <h5 className="text-sm font-medium mb-2 text-muted-foreground">Symptoms</h5>
          <div className="flex flex-wrap gap-1">
            {patient.symptoms.map((symptom, index) => (
              <span 
                key={index}
                className="inline-block px-2 py-1 bg-destructive/10 text-destructive text-xs rounded-md"
                data-testid={`text-symptom-${patient.id}-${index}`}
              >
                {String(symptom)}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="mt-4 flex gap-2">
        <Button 
          className="flex-1" 
          data-testid={`button-view-details-${patient.id}`}
        >
          View Details
        </Button>
        <Button 
          variant="outline" 
          size="icon"
          data-testid={`button-call-patient-${patient.id}`}
        >
          <Phone className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
