export type HealthcareDepartment = "Cardiology" | "Emergency (ER)" | "Neurology" | "Pediatrics" | "Orthopedics";
export type HospitalWard = "Ward A" | "Ward B" | "Ward C" | "Ward D";
export type BedStatus = "Available" | "Occupied" | "Critical" | "Sanitizing" | "Reserved";

export interface HospitalBed {
  id: string;
  bedNumber: string;
  ward: HospitalWard;
  department: HealthcareDepartment;
  status: BedStatus;
  patientId?: string;
  attendingPhysician?: string;
  vitalsSummary?: string;
  admittedAt?: string;
  notes?: string;
}

export type TriagePriority = "Critical" | "Urgent" | "Standard";

export interface TriageCase {
  id: string;
  patientLabel: string;
  department: HealthcareDepartment;
  bedNumber: string;
  priority: TriagePriority;
  attendingPhysician: string;
  waitTime: string;
  chiefComplaint: string;
  escalated?: boolean;
}

export interface OnDutyPhysician {
  id: string;
  name: string;
  department: HealthcareDepartment;
  status: "In Surgery" | "On Floor" | "On-Call";
}

export const hospitalBeds: HospitalBed[] = [
  {
    id: "BED-A01",
    bedNumber: "A-101",
    ward: "Ward A",
    department: "Emergency (ER)",
    status: "Critical",
    patientId: "PT-8841 (J.M.)",
    attendingPhysician: "Dr. Elena Vance",
    vitalsSummary: "HR 112 · BP 92/60 · SpO₂ 94%",
    admittedAt: "45m ago",
    notes: "Continuous telemetry monitoring",
  },
  {
    id: "BED-A02",
    bedNumber: "A-102",
    ward: "Ward A",
    department: "Emergency (ER)",
    status: "Occupied",
    patientId: "PT-8842 (R.K.)",
    attendingPhysician: "Dr. Marcus Cole",
    vitalsSummary: "HR 82 · BP 124/78 · SpO₂ 98%",
    admittedAt: "2h 10m ago",
  },
  {
    id: "BED-A03",
    bedNumber: "A-103",
    ward: "Ward A",
    department: "Emergency (ER)",
    status: "Sanitizing",
    notes: "UV-C terminal disinfection in progress",
  },
  {
    id: "BED-A04",
    bedNumber: "A-104",
    ward: "Ward A",
    department: "Emergency (ER)",
    status: "Available",
  },
  {
    id: "BED-B01",
    bedNumber: "B-201",
    ward: "Ward B",
    department: "Cardiology",
    status: "Occupied",
    patientId: "PT-8819 (S.T.)",
    attendingPhysician: "Dr. Nadia Al-Mansoor",
    vitalsSummary: "HR 68 · BP 118/74 · SpO₂ 99%",
    admittedAt: "1d 4h ago",
  },
  {
    id: "BED-B02",
    bedNumber: "B-202",
    ward: "Ward B",
    department: "Cardiology",
    status: "Critical",
    patientId: "PT-8835 (H.L.)",
    attendingPhysician: "Dr. Nadia Al-Mansoor",
    vitalsSummary: "HR 104 · BP 148/92 · SpO₂ 95%",
    admittedAt: "3h 20m ago",
    notes: "Post-angioplasty ICU step-down",
  },
  {
    id: "BED-B03",
    bedNumber: "B-203",
    ward: "Ward B",
    department: "Cardiology",
    status: "Reserved",
    patientId: "PT-8850 (D.B.)",
    attendingPhysician: "Dr. Kenji Sato",
    notes: "Scheduled cath lab transfer at 2:30 PM",
  },
  {
    id: "BED-B04",
    bedNumber: "B-204",
    ward: "Ward B",
    department: "Cardiology",
    status: "Occupied",
    patientId: "PT-8824 (M.W.)",
    attendingPhysician: "Dr. Kenji Sato",
    vitalsSummary: "HR 72 · BP 120/76 · SpO₂ 99%",
    admittedAt: "18h ago",
  },
  {
    id: "BED-C01",
    bedNumber: "C-301",
    ward: "Ward C",
    department: "Neurology",
    status: "Occupied",
    patientId: "PT-8810 (A.P.)",
    attendingPhysician: "Dr. Claire Bennett",
    vitalsSummary: "HR 70 · BP 116/72 · SpO₂ 98%",
    admittedAt: "2d 1h ago",
  },
  {
    id: "BED-C02",
    bedNumber: "C-302",
    ward: "Ward C",
    department: "Neurology",
    status: "Occupied",
    patientId: "PT-8838 (L.G.)",
    attendingPhysician: "Dr. Claire Bennett",
    vitalsSummary: "HR 76 · BP 128/80 · SpO₂ 97%",
    admittedAt: "6h ago",
  },
  {
    id: "BED-C03",
    bedNumber: "C-303",
    ward: "Ward C",
    department: "Neurology",
    status: "Reserved",
    patientId: "PT-8854 (E.R.)",
    attendingPhysician: "Dr. Claire Bennett",
    notes: "Pre-op epilepsy monitoring unit",
  },
  {
    id: "BED-C04",
    bedNumber: "C-304",
    ward: "Ward C",
    department: "Pediatrics",
    status: "Occupied",
    patientId: "PT-8840 (T.N.)",
    attendingPhysician: "Dr. Hannah Brooks",
    vitalsSummary: "HR 96 · BP 102/66 · SpO₂ 99%",
    admittedAt: "5h ago",
  },
  {
    id: "BED-D01",
    bedNumber: "D-401",
    ward: "Ward D",
    department: "Pediatrics",
    status: "Available",
  },
  {
    id: "BED-D02",
    bedNumber: "D-402",
    ward: "Ward D",
    department: "Orthopedics",
    status: "Occupied",
    patientId: "PT-8829 (G.H.)",
    attendingPhysician: "Dr. Omar Farooq",
    vitalsSummary: "HR 74 · BP 122/78 · SpO₂ 99%",
    admittedAt: "1d 2h ago",
  },
  {
    id: "BED-D03",
    bedNumber: "D-403",
    ward: "Ward D",
    department: "Orthopedics",
    status: "Occupied",
    patientId: "PT-8831 (V.K.)",
    attendingPhysician: "Dr. Omar Farooq",
    vitalsSummary: "HR 78 · BP 126/80 · SpO₂ 98%",
    admittedAt: "14h ago",
  },
  {
    id: "BED-D04",
    bedNumber: "D-404",
    ward: "Ward D",
    department: "Orthopedics",
    status: "Sanitizing",
    notes: "Post-discharge orthopedic room turnover",
  },
];

export const initialTriageCases: TriageCase[] = [
  {
    id: "TRG-101",
    patientLabel: "PT-8841 (J.M.)",
    department: "Emergency (ER)",
    bedNumber: "A-101",
    priority: "Critical",
    attendingPhysician: "Dr. Elena Vance",
    waitTime: "4 min",
    chiefComplaint: "Acute chest pain & hypotension",
  },
  {
    id: "TRG-102",
    patientLabel: "PT-8835 (H.L.)",
    department: "Cardiology",
    bedNumber: "B-202",
    priority: "Critical",
    attendingPhysician: "Dr. Nadia Al-Mansoor",
    waitTime: "7 min",
    chiefComplaint: "Post-op arrhythmia telemetry alert",
  },
  {
    id: "TRG-103",
    patientLabel: "PT-8849 (K.S.)",
    department: "Emergency (ER)",
    bedNumber: "A-104",
    priority: "Urgent",
    attendingPhysician: "Dr. Marcus Cole",
    waitTime: "12 min",
    chiefComplaint: "Suspected radial fracture & laceration",
  },
  {
    id: "TRG-104",
    patientLabel: "PT-8852 (C.D.)",
    department: "Pediatrics",
    bedNumber: "D-401",
    priority: "Standard",
    attendingPhysician: "Dr. Hannah Brooks",
    waitTime: "16 min",
    chiefComplaint: "Persistent fever & dehydration check",
  },
];

export const onDutyPhysicians: OnDutyPhysician[] = [
  { id: "DOC-01", name: "Dr. Elena Vance", department: "Emergency (ER)", status: "On Floor" },
  { id: "DOC-02", name: "Dr. Nadia Al-Mansoor", department: "Cardiology", status: "On Floor" },
  { id: "DOC-03", name: "Dr. Claire Bennett", department: "Neurology", status: "On-Call" },
  { id: "DOC-04", name: "Dr. Omar Farooq", department: "Orthopedics", status: "In Surgery" },
];
