import { type Patient, type InsertPatient, type Alert, type InsertAlert, type IoTDevice, type InsertIoTDevice, type HealthMetric, type InsertHealthMetric } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Patients
  getPatients(): Promise<Patient[]>;
  getPatient(id: string): Promise<Patient | undefined>;
  createPatient(patient: InsertPatient): Promise<Patient>;
  updatePatient(id: string, patient: Partial<InsertPatient>): Promise<Patient | undefined>;

  // Alerts
  getAlerts(): Promise<Alert[]>;
  getCriticalAlerts(): Promise<Alert[]>;
  createAlert(alert: InsertAlert): Promise<Alert>;
  markAlertAsRead(id: string): Promise<void>;

  // IoT Devices
  getIoTDevices(): Promise<IoTDevice[]>;
  getDevicesByType(type: string): Promise<IoTDevice[]>;
  createIoTDevice(device: InsertIoTDevice): Promise<IoTDevice>;
  updateDeviceStatus(id: string, status: string): Promise<void>;

  // Health Metrics
  getHealthMetrics(patientId?: string): Promise<HealthMetric[]>;
  createHealthMetric(metric: InsertHealthMetric): Promise<HealthMetric>;
  getMetricsByType(type: string): Promise<HealthMetric[]>;
}

export class MemStorage implements IStorage {
  private patients: Map<string, Patient> = new Map();
  private alerts: Map<string, Alert> = new Map();
  private iotDevices: Map<string, IoTDevice> = new Map();
  private healthMetrics: Map<string, HealthMetric> = new Map();

  constructor() {
    this.initializeData();
  }

  private initializeData() {
    // Initialize with 100 patients with various diseases
    const diseases = [
      { name: "Kidney Disease", symptoms: ["High BP", "Fluid retention", "Fatigue"], severity: "critical" },
      { name: "Malaria", symptoms: ["High fever", "Chills", "Headache"], severity: "critical" },
      { name: "Typhoid", symptoms: ["High fever", "Abdominal pain", "Diarrhea"], severity: "warning" },
      { name: "Yellow Fever", symptoms: ["Fever", "Muscle pain", "Nausea"], severity: "critical" },
      { name: "Diabetes", symptoms: ["High glucose", "Fatigue", "Thirst"], severity: "warning" },
      { name: "Hypertension", symptoms: ["High BP", "Headache", "Dizziness"], severity: "warning" },
      { name: "Heart Disease", symptoms: ["Chest pain", "Shortness of breath"], severity: "critical" },
      { name: "Pneumonia", symptoms: ["Cough", "Fever", "Breathing difficulty"], severity: "critical" },
      { name: "Tuberculosis", symptoms: ["Persistent cough", "Weight loss", "Night sweats"], severity: "warning" },
      { name: "Hepatitis", symptoms: ["Jaundice", "Fatigue", "Abdominal pain"], severity: "warning" },
      { name: "Dengue", symptoms: ["High fever", "Severe headache", "Joint pain"], severity: "critical" },
      { name: "COVID-19", symptoms: ["Fever", "Cough", "Loss of taste"], severity: "warning" },
      { name: "Asthma", symptoms: ["Wheezing", "Shortness of breath"], severity: "stable" },
      { name: "Arthritis", symptoms: ["Joint pain", "Stiffness", "Swelling"], severity: "stable" }
    ];

    const firstNames = [
      "John", "Maria", "David", "Sarah", "Michael", "Jennifer", "Robert", "Lisa", "William", "Nancy",
      "James", "Karen", "Christopher", "Betty", "Daniel", "Helen", "Matthew", "Sandra", "Anthony", "Donna",
      "Mark", "Carol", "Donald", "Ruth", "Steven", "Sharon", "Paul", "Michelle", "Andrew", "Laura",
      "Joshua", "Sarah", "Kenneth", "Kimberly", "Kevin", "Deborah", "Brian", "Dorothy", "George", "Amy",
      "Edward", "Angela", "Ronald", "Elizabeth", "Timothy", "Brenda", "Jason", "Emma", "Jeffrey", "Olivia"
    ];

    const lastNames = [
      "Anderson", "Garcia", "Chen", "Johnson", "Williams", "Brown", "Jones", "Miller", "Davis", "Rodriguez",
      "Martinez", "Hernandez", "Lopez", "Gonzalez", "Wilson", "Anderson", "Thomas", "Taylor", "Moore", "Jackson",
      "Martin", "Lee", "Perez", "Thompson", "White", "Harris", "Sanchez", "Clark", "Ramirez", "Lewis",
      "Robinson", "Walker", "Young", "Allen", "King", "Wright", "Scott", "Torres", "Nguyen", "Hill",
      "Flores", "Green", "Adams", "Nelson", "Baker", "Hall", "Rivera", "Campbell", "Mitchell", "Carter"
    ];

    // Generate 100 patients
    for (let i = 1; i <= 100; i++) {
      const disease = diseases[Math.floor(Math.random() * diseases.length)];
      const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
      const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
      const age = 18 + Math.floor(Math.random() * 72); // Ages 18-90
      const gender = Math.random() > 0.5 ? "Male" : "Female";
      
      // Generate vitals based on disease severity
      let heartRate, bloodPressure, temperature, oxygenLevel, status;
      
      if (disease.severity === "critical") {
        status = Math.random() > 0.3 ? "critical" : "warning";
        heartRate = 90 + Math.floor(Math.random() * 60); // 90-150
        bloodPressure = Math.random() > 0.5 ? "160/100" : "180/110";
        temperature = (99 + Math.random() * 3).toFixed(1) + "°F"; // 99-102°F
        oxygenLevel = 85 + Math.floor(Math.random() * 10); // 85-95%
      } else if (disease.severity === "warning") {
        status = Math.random() > 0.4 ? "warning" : "stable";
        heartRate = 70 + Math.floor(Math.random() * 40); // 70-110
        bloodPressure = Math.random() > 0.5 ? "140/90" : "150/95";
        temperature = (98 + Math.random() * 2).toFixed(1) + "°F"; // 98-100°F
        oxygenLevel = 92 + Math.floor(Math.random() * 6); // 92-98%
      } else {
        status = "stable";
        heartRate = 60 + Math.floor(Math.random() * 30); // 60-90
        bloodPressure = "120/80";
        temperature = (97.5 + Math.random() * 1.5).toFixed(1) + "°F"; // 97.5-99°F
        oxygenLevel = 96 + Math.floor(Math.random() * 4); // 96-100%
      }

      const patient: Patient = {
        id: i.toString().padStart(4, "0"),
        name: `${firstName} ${lastName}`,
        age,
        gender,
        status,
        heartRate,
        bloodPressure,
        temperature,
        oxygenLevel,
        disease: disease.name || null,
        symptoms: disease.symptoms as any,
        createdAt: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000), // Random time in last 7 days
      };

      this.patients.set(patient.id, patient);
    }

    // Initialize alerts for patients with critical and warning conditions
    const criticalPatients = Array.from(this.patients.values()).filter(p => p.status === "critical");
    const warningPatients = Array.from(this.patients.values()).filter(p => p.status === "warning");
    
    // Generate alerts for critical patients
    criticalPatients.slice(0, 15).forEach((patient, index) => {
      const alertTypes = [
        `Heart Rate: ${patient.heartRate} BPM (Critical High)`,
        `Blood Pressure: ${patient.bloodPressure} (Hypertensive Crisis)`,
        `Temperature: ${patient.temperature} (High Fever)`,
        `Oxygen Level: ${patient.oxygenLevel}% (Low Saturation)`,
        `Patient requires immediate medical attention`,
        `Vital signs indicate severe distress`
      ];
      
      const alert: Alert = {
        id: randomUUID(),
        patientId: patient.id,
        type: "critical",
        message: alertTypes[Math.floor(Math.random() * alertTypes.length)],
        isRead: Math.random() > 0.7,
        createdAt: new Date(Date.now() - Math.random() * 60 * 60 * 1000), // Last hour
      };
      this.alerts.set(alert.id, alert);
    });

    // Generate alerts for warning patients
    warningPatients.slice(0, 25).forEach((patient, index) => {
      const alertTypes = [
        `Blood Pressure: ${patient.bloodPressure} (Elevated)`,
        `Heart Rate: ${patient.heartRate} BPM (Above Normal)`,
        `Temperature: ${patient.temperature} (Mild Fever)`,
        `Patient vitals require monitoring`,
        `Medication adjustment needed`,
        `Follow-up appointment recommended`
      ];
      
      const alert: Alert = {
        id: randomUUID(),
        patientId: patient.id,
        type: "warning",
        message: alertTypes[Math.floor(Math.random() * alertTypes.length)],
        isRead: Math.random() > 0.5,
        createdAt: new Date(Date.now() - Math.random() * 6 * 60 * 60 * 1000), // Last 6 hours
      };
      this.alerts.set(alert.id, alert);
    });

    // Initialize IoT devices - distribute across all patients
    const devices = [
      { type: "heart_monitor", count: 120 },
      { type: "bp_monitor", count: 95 },
      { type: "glucose_meter", count: 78 },
      { type: "pulse_oximeter", count: 85 },
    ];
    
    const allPatientIds = Array.from(this.patients.keys());

    devices.forEach(deviceType => {
      for (let i = 0; i < deviceType.count; i++) {
        const device: IoTDevice = {
          id: randomUUID(),
          type: deviceType.type,
          status: Math.random() > 0.05 ? "online" : Math.random() > 0.5 ? "offline" : "maintenance",
          patientId: allPatientIds[Math.floor(Math.random() * allPatientIds.length)],
          lastSeen: new Date(Date.now() - Math.random() * 24 * 60 * 60 * 1000), // Random time in last 24 hours
          uptime: `${(95 + Math.random() * 5).toFixed(1)}%`,
        };
        this.iotDevices.set(device.id, device);
      }
    });
  }

  // Patients
  async getPatients(): Promise<Patient[]> {
    return Array.from(this.patients.values());
  }

  async getPatient(id: string): Promise<Patient | undefined> {
    return this.patients.get(id);
  }

  async createPatient(insertPatient: InsertPatient): Promise<Patient> {
    const id = randomUUID();
    const patient: Patient = { 
      ...insertPatient,
      id, 
      createdAt: new Date(),
      status: insertPatient.status || "stable",
      heartRate: insertPatient.heartRate || null,
      bloodPressure: insertPatient.bloodPressure || null,
      temperature: insertPatient.temperature || null,
      oxygenLevel: insertPatient.oxygenLevel || null
    };
    this.patients.set(id, patient);
    return patient;
  }

  async updatePatient(id: string, updates: Partial<InsertPatient>): Promise<Patient | undefined> {
    const patient = this.patients.get(id);
    if (!patient) return undefined;
    
    const updatedPatient = { ...patient, ...updates };
    this.patients.set(id, updatedPatient);
    return updatedPatient;
  }

  // Alerts
  async getAlerts(): Promise<Alert[]> {
    return Array.from(this.alerts.values()).sort((a, b) => 
      new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    );
  }

  async getCriticalAlerts(): Promise<Alert[]> {
    return Array.from(this.alerts.values())
      .filter(alert => alert.type === "critical" || alert.type === "warning")
      .sort((a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime());
  }

  async createAlert(insertAlert: InsertAlert): Promise<Alert> {
    const id = randomUUID();
    const alert: Alert = { 
      ...insertAlert,
      id, 
      createdAt: new Date(),
      patientId: insertAlert.patientId || null,
      isRead: insertAlert.isRead || false
    };
    this.alerts.set(id, alert);
    return alert;
  }

  async markAlertAsRead(id: string): Promise<void> {
    const alert = this.alerts.get(id);
    if (alert) {
      alert.isRead = true;
      this.alerts.set(id, alert);
    }
  }

  // IoT Devices
  async getIoTDevices(): Promise<IoTDevice[]> {
    return Array.from(this.iotDevices.values());
  }

  async getDevicesByType(type: string): Promise<IoTDevice[]> {
    return Array.from(this.iotDevices.values()).filter(device => device.type === type);
  }

  async createIoTDevice(insertDevice: InsertIoTDevice): Promise<IoTDevice> {
    const id = randomUUID();
    const device: IoTDevice = { 
      ...insertDevice,
      id, 
      lastSeen: new Date(),
      status: insertDevice.status || "online",
      patientId: insertDevice.patientId || null,
      uptime: insertDevice.uptime || "99.9%"
    };
    this.iotDevices.set(id, device);
    return device;
  }

  async updateDeviceStatus(id: string, status: string): Promise<void> {
    const device = this.iotDevices.get(id);
    if (device) {
      device.status = status;
      device.lastSeen = new Date();
      this.iotDevices.set(id, device);
    }
  }

  // Health Metrics
  async getHealthMetrics(patientId?: string): Promise<HealthMetric[]> {
    const metrics = Array.from(this.healthMetrics.values());
    return patientId ? metrics.filter(m => m.patientId === patientId) : metrics;
  }

  async createHealthMetric(insertMetric: InsertHealthMetric): Promise<HealthMetric> {
    const id = randomUUID();
    const metric: HealthMetric = { 
      ...insertMetric,
      id, 
      timestamp: new Date(),
      patientId: insertMetric.patientId || null,
      deviceId: insertMetric.deviceId || null
    };
    this.healthMetrics.set(id, metric);
    return metric;
  }

  async getMetricsByType(type: string): Promise<HealthMetric[]> {
    return Array.from(this.healthMetrics.values()).filter(m => m.metricType === type);
  }
}

export const storage = new MemStorage();
