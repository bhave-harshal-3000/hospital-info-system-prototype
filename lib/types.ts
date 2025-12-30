export type Role = "doctor" | "nurse" | "lab-tech" | "pharmacist" | "billing-admin"

export interface Patient {
  id: string
  name: string
  age: number
  gender: "Male" | "Female" | "Other"
  mrn: string
  admissionDate: string
  type: "IPD" | "OPD"
  assignedDoctor: string
  assignedNurse?: string
  condition: string
  status: "Active" | "Discharged" | "Transferred"
}

export interface Vital {
  id: string
  patientId: string
  timestamp: string
  bloodPressure: string
  heartRate: number
  temperature: number
  oxygenSaturation: number
  recordedBy: string
}

export interface LabTest {
  id: string
  patientId: string
  testName: string
  orderedBy: string
  orderedAt: string
  status: "Pending" | "Completed" | "Cancelled"
  result?: string
  completedAt?: string
}

export interface Prescription {
  id: string
  patientId: string
  medicationName: string
  dosage: string
  frequency: string
  duration: string
  prescribedBy: string
  prescribedAt: string
  status: "Pending" | "Dispensed" | "Cancelled"
  dispensedAt?: string
}

export interface NursingTask {
  id: string
  patientId: string
  task: string
  assignedBy: string
  status: "Pending" | "Completed" | "In Progress"
  completedAt?: string
}

export interface BillingItem {
  id: string
  patientId: string
  description: string
  category: "Consultation" | "Lab" | "Pharmacy" | "Accommodation" | "Other"
  amount: number
  date: string
}

export interface MedicalNote {
  id: string
  patientId: string
  date: string
  author: string
  note: string
  type: "History" | "Progress" | "Examination" | "Discharge Summary"
}
