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
    // Initialize with sample patients
    const patient1: Patient = {
      id: "1247",
      name: "John Anderson",
      age: 67,
      gender: "Male",
      status: "critical",
      heartRate: 142,
      bloodPressure: "180/110",
      temperature: "98.6°F",
      oxygenLevel: 95,
      createdAt: new Date(),
    };

    const patient2: Patient = {
      id: "0892",
      name: "Maria Garcia",
      age: 54,
      gender: "Female",
      status: "warning",
      heartRate: 78,
      bloodPressure: "150/95",
      temperature: "98.4°F",
      oxygenLevel: 98,
      createdAt: new Date(),
    };

    const patient3: Patient = {
      id: "0451",
      name: "David Chen",
      age: 29,
      gender: "Male",
      status: "stable",
      heartRate: 72,
      bloodPressure: "120/80",
      temperature: "98.2°F",
      oxygenLevel: 99,
      createdAt: new Date(),
    };

    this.patients.set(patient1.id, patient1);
    this.patients.set(patient2.id, patient2);
    this.patients.set(patient3.id, patient3);

    // Initialize alerts
    const alert1: Alert = {
      id: randomUUID(),
      patientId: "1247",
      type: "critical",
      message: "Heart Rate: 142 BPM (Critical High)",
      isRead: false,
      createdAt: new Date(Date.now() - 2 * 60 * 1000),
    };

    const alert2: Alert = {
      id: randomUUID(),
      patientId: "0892",
      type: "warning",
      message: "Blood Pressure: 150/95 (High)",
      isRead: false,
      createdAt: new Date(Date.now() - 5 * 60 * 1000),
    };

    const alert3: Alert = {
      id: randomUUID(),
      patientId: "0451",
      type: "warning",
      message: "Glucose Level: 68 mg/dL (Low)",
      isRead: false,
      createdAt: new Date(Date.now() - 8 * 60 * 1000),
    };

    this.alerts.set(alert1.id, alert1);
    this.alerts.set(alert2.id, alert2);
    this.alerts.set(alert3.id, alert3);

    // Initialize IoT devices
    const devices = [
      { type: "heart_monitor", count: 87 },
      { type: "bp_monitor", count: 63 },
      { type: "glucose_meter", count: 45 },
      { type: "pulse_oximeter", count: 52 },
    ];

    devices.forEach(deviceType => {
      for (let i = 0; i < deviceType.count; i++) {
        const device: IoTDevice = {
          id: randomUUID(),
          type: deviceType.type,
          status: Math.random() > 0.02 ? "online" : "offline",
          patientId: [patient1.id, patient2.id, patient3.id][Math.floor(Math.random() * 3)],
          lastSeen: new Date(),
          uptime: `${(97 + Math.random() * 3).toFixed(1)}%`,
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
    const patient: Patient = { ...insertPatient, id, createdAt: new Date() };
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
    const alert: Alert = { ...insertAlert, id, createdAt: new Date() };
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
    const device: IoTDevice = { ...insertDevice, id, lastSeen: new Date() };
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
    const metric: HealthMetric = { ...insertMetric, id, timestamp: new Date() };
    this.healthMetrics.set(id, metric);
    return metric;
  }

  async getMetricsByType(type: string): Promise<HealthMetric[]> {
    return Array.from(this.healthMetrics.values()).filter(m => m.metricType === type);
  }
}

export const storage = new MemStorage();
