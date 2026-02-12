export interface PatientCase {
  id: string;
  patientName: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  village: string;
  symptoms: string[];
  systolicBP: number;
  diastolicBP: number;
  temperature: number;
  submittedBy: string;
  submittedAt: string;
  status: 'Pending' | 'Reviewed' | 'Emergency';
  doctorName?: string;
  medicalAdvice?: string;
  prescription?: Prescription;
  decision?: 'Home care' | 'Scheduled hospital visit' | 'Emergency referral';
  aiRiskLevel?: 'Low' | 'Medium' | 'High';
}

export interface Prescription {
  id: string;
  medicines: PrescribedMedicine[];
  dosageInstructions: string;
  caseId: string;
}

export interface PrescribedMedicine {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
  available: boolean;
}

export const mockCases: PatientCase[] = [
  {
    id: 'CASE001',
    patientName: 'Rajesh Kumar',
    age: 45,
    gender: 'Male',
    village: 'Daltonganj',
    symptoms: ['Fever', 'Cough', 'Fatigue'],
    systolicBP: 130,
    diastolicBP: 85,
    temperature: 38.5,
    submittedBy: 'Anita Sharma (ASHA)',
    submittedAt: '2024-02-01T10:30:00',
    status: 'Pending',
    aiRiskLevel: 'Medium',
  },
  {
    id: 'CASE002',
    patientName: 'Priya Devi',
    age: 28,
    gender: 'Female',
    village: 'Chainpur',
    symptoms: ['Headache', 'Dizziness'],
    systolicBP: 118,
    diastolicBP: 78,
    temperature: 37.2,
    submittedBy: 'Ramesh Singh (ANM)',
    submittedAt: '2024-01-31T14:15:00',
    status: 'Reviewed',
    doctorName: 'Dr. Vikram Patel',
    medicalAdvice: 'Rest for 2 days. Take paracetamol for headache. Hydrate well.',
    aiRiskLevel: 'Low',
    decision: 'Home care',
    prescription: {
      id: 'RX002',
      caseId: 'CASE002',
      medicines: [
        {
          id: 'MED001',
          name: 'Paracetamol',
          dosage: '500mg',
          frequency: 'Twice daily',
          duration: '3 days',
          available: true,
        },
      ],
      dosageInstructions: 'Take after meals with water',
    },
  },
  {
    id: 'CASE003',
    patientName: 'Suresh Yadav',
    age: 62,
    gender: 'Male',
    village: 'Medhnagar',
    symptoms: ['Chest pain', 'Shortness of breath', 'Anxiety'],
    systolicBP: 155,
    diastolicBP: 95,
    temperature: 37.0,
    submittedBy: 'Geeta Patel (ASHA)',
    submittedAt: '2024-01-30T09:45:00',
    status: 'Emergency',
    doctorName: 'Dr. Anjali Singh',
    medicalAdvice: 'Immediate hospital referral recommended. Possible cardiac emergency.',
    aiRiskLevel: 'High',
    decision: 'Emergency referral',
  },
  {
    id: 'CASE004',
    patientName: 'Meera Gupta',
    age: 35,
    gender: 'Female',
    village: 'Rohtas',
    symptoms: ['Sore throat', 'Cough'],
    systolicBP: 120,
    diastolicBP: 80,
    temperature: 38.2,
    submittedBy: 'Rajesh Singh (ANM)',
    submittedAt: '2024-02-02T11:20:00',
    status: 'Pending',
    aiRiskLevel: 'Low',
  },
];

export const mockPrescriptions: Prescription[] = [
  {
    id: 'RX002',
    caseId: 'CASE002',
    medicines: [
      {
        id: 'MED001',
        name: 'Paracetamol',
        dosage: '500mg',
        frequency: 'Twice daily',
        duration: '3 days',
        available: true,
      },
    ],
    dosageInstructions: 'Take after meals with water',
  },
  {
    id: 'RX001',
    caseId: 'CASE001',
    medicines: [
      {
        id: 'MED002',
        name: 'Amoxicillin',
        dosage: '500mg',
        frequency: 'Three times daily',
        duration: '5 days',
        available: true,
      },
      {
        id: 'MED003',
        name: 'Cough Syrup',
        dosage: '10ml',
        frequency: 'Twice daily',
        duration: '5 days',
        available: false,
      },
    ],
    dosageInstructions: 'Take amoxicillin with meals. Cough syrup before bed.',
  },
];

export const mockUsers = {
  chw: {
    id: 'CHW001',
    name: 'Anita Sharma',
    role: 'ASHA',
    village: 'Daltonganj',
  },
  doctor: {
    id: 'DOC001',
    name: 'Dr. Vikram Patel',
    role: 'Doctor',
    qualification: 'MBBS, MD',
  },
  pharmacy: {
    id: 'PHARM001',
    name: 'Central Health Pharmacy',
    role: 'Pharmacy',
    location: 'Rohtas District',
  },
};
