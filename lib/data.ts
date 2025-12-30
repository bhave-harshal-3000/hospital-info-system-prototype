import type { Patient, Vital, LabTest, Prescription, NursingTask, BillingItem, MedicalNote } from './types'

export const patients: Patient[] = [
  {
    id: 'P001',
    name: 'John Anderson',
    age: 45,
    gender: 'Male',
    mrn: 'MRN001234',
    admissionDate: '2025-01-15',
    type: 'IPD',
    assignedDoctor: 'Dr. Sarah Williams',
    assignedNurse: 'Nurse Emily Chen',
    condition: 'Post-operative recovery',
    status: 'Active'
  },
  {
    id: 'P002',
    name: 'Maria Garcia',
    age: 32,
    gender: 'Female',
    mrn: 'MRN001235',
    admissionDate: '2025-01-20',
    type: 'OPD',
    assignedDoctor: 'Dr. Sarah Williams',
    condition: 'Diabetes follow-up',
    status: 'Active'
  },
  {
    id: 'P003',
    name: 'Robert Chen',
    age: 58,
    gender: 'Male',
    mrn: 'MRN001236',
    admissionDate: '2025-01-18',
    type: 'IPD',
    assignedDoctor: 'Dr. Michael Brown',
    assignedNurse: 'Nurse Emily Chen',
    condition: 'Cardiac monitoring',
    status: 'Active'
  },
  {
    id: 'P004',
    name: 'Lisa Thompson',
    age: 28,
    gender: 'Female',
    mrn: 'MRN001237',
    admissionDate: '2025-01-22',
    type: 'OPD',
    assignedDoctor: 'Dr. Sarah Williams',
    condition: 'Annual checkup',
    status: 'Active'
  }
]

export const vitals: Vital[] = [
  {
    id: 'V001',
    patientId: 'P001',
    timestamp: '2025-01-22 08:00',
    bloodPressure: '120/80',
    heartRate: 72,
    temperature: 98.6,
    oxygenSaturation: 98,
    recordedBy: 'Nurse Emily Chen'
  },
  {
    id: 'V002',
    patientId: 'P003',
    timestamp: '2025-01-22 09:30',
    bloodPressure: '135/85',
    heartRate: 78,
    temperature: 98.4,
    oxygenSaturation: 97,
    recordedBy: 'Nurse Emily Chen'
  }
]

export const labTests: LabTest[] = [
  {
    id: 'L001',
    patientId: 'P001',
    testName: 'Complete Blood Count (CBC)',
    orderedBy: 'Dr. Sarah Williams',
    orderedAt: '2025-01-22 09:00',
    status: 'Pending'
  },
  {
    id: 'L002',
    patientId: 'P002',
    testName: 'HbA1c Test',
    orderedBy: 'Dr. Sarah Williams',
    orderedAt: '2025-01-21 14:00',
    status: 'Completed',
    result: 'HbA1c: 7.2% (Within target range for diabetic patient)',
    completedAt: '2025-01-22 10:00'
  },
  {
    id: 'L003',
    patientId: 'P003',
    testName: 'Lipid Panel',
    orderedBy: 'Dr. Michael Brown',
    orderedAt: '2025-01-22 08:30',
    status: 'Pending'
  },
  {
    id: 'L004',
    patientId: 'P004',
    testName: 'Thyroid Function Test',
    orderedBy: 'Dr. Sarah Williams',
    orderedAt: '2025-01-22 11:00',
    status: 'Pending'
  }
]

export const prescriptions: Prescription[] = [
  {
    id: 'RX001',
    patientId: 'P001',
    medicationName: 'Amoxicillin',
    dosage: '500mg',
    frequency: 'Three times daily',
    duration: '7 days',
    prescribedBy: 'Dr. Sarah Williams',
    prescribedAt: '2025-01-20 10:00',
    status: 'Dispensed',
    dispensedAt: '2025-01-20 11:30'
  },
  {
    id: 'RX002',
    patientId: 'P002',
    medicationName: 'Metformin',
    dosage: '850mg',
    frequency: 'Twice daily',
    duration: '30 days',
    prescribedBy: 'Dr. Sarah Williams',
    prescribedAt: '2025-01-20 15:00',
    status: 'Pending'
  },
  {
    id: 'RX003',
    patientId: 'P003',
    medicationName: 'Atorvastatin',
    dosage: '20mg',
    frequency: 'Once daily at bedtime',
    duration: '30 days',
    prescribedBy: 'Dr. Michael Brown',
    prescribedAt: '2025-01-19 09:00',
    status: 'Pending'
  },
  {
    id: 'RX004',
    patientId: 'P001',
    medicationName: 'Ibuprofen',
    dosage: '400mg',
    frequency: 'As needed for pain',
    duration: '5 days',
    prescribedBy: 'Dr. Sarah Williams',
    prescribedAt: '2025-01-22 11:00',
    status: 'Pending'
  }
]

export const nursingTasks: NursingTask[] = [
  {
    id: 'NT001',
    patientId: 'P001',
    task: 'Monitor wound dressing',
    assignedBy: 'Dr. Sarah Williams',
    status: 'Pending'
  },
  {
    id: 'NT002',
    patientId: 'P003',
    task: 'Check blood pressure every 4 hours',
    assignedBy: 'Dr. Michael Brown',
    status: 'Completed',
    completedAt: '2025-01-22 10:00'
  },
  {
    id: 'NT003',
    patientId: 'P001',
    task: 'Administer prescribed medication',
    assignedBy: 'Dr. Sarah Williams',
    status: 'Pending'
  }
]

export const billingItems: BillingItem[] = [
  {
    id: 'B001',
    patientId: 'P001',
    description: 'Initial Consultation',
    category: 'Consultation',
    amount: 150,
    date: '2025-01-15'
  },
  {
    id: 'B002',
    patientId: 'P001',
    description: 'Complete Blood Count',
    category: 'Lab',
    amount: 45,
    date: '2025-01-16'
  },
  {
    id: 'B003',
    patientId: 'P001',
    description: 'Amoxicillin 500mg (21 tablets)',
    category: 'Pharmacy',
    amount: 25,
    date: '2025-01-20'
  },
  {
    id: 'B004',
    patientId: 'P001',
    description: 'Follow-up Consultation',
    category: 'Consultation',
    amount: 100,
    date: '2025-01-22'
  },
  {
    id: 'B005',
    patientId: 'P002',
    description: 'Diabetes Consultation',
    category: 'Consultation',
    amount: 150,
    date: '2025-01-20'
  },
  {
    id: 'B006',
    patientId: 'P002',
    description: 'HbA1c Test',
    category: 'Lab',
    amount: 60,
    date: '2025-01-21'
  }
]

export const medicalNotes: MedicalNote[] = [
  {
    id: 'N001',
    patientId: 'P001',
    date: '2025-01-15',
    author: 'Dr. Sarah Williams',
    note: 'Patient presented with abdominal pain. Appendectomy performed successfully.',
    type: 'History'
  },
  {
    id: 'N002',
    patientId: 'P001',
    date: '2025-01-20',
    author: 'Dr. Sarah Williams',
    note: 'Wound healing well. No signs of infection. Continue antibiotics.',
    type: 'Progress'
  },
  {
    id: 'N003',
    patientId: 'P002',
    date: '2025-01-20',
    author: 'Dr. Sarah Williams',
    note: 'Type 2 Diabetes. HbA1c within acceptable range. Continue current medication regimen.',
    type: 'Examination'
  },
  {
    id: 'N004',
    patientId: 'P003',
    date: '2025-01-18',
    author: 'Dr. Michael Brown',
    note: 'Admitted for cardiac monitoring. History of hypertension. Started on statin therapy.',
    type: 'History'
  }
]
