import { z } from "zod";

export const appointmentStatusOptions = ["scheduled", "in-consultation", "admitted", "completed", "cancelled"] as const;

export const healthcareDepartmentOptions = [
  "Cardiology",
  "Emergency (ER)",
  "Neurology",
  "Pediatrics",
  "Orthopedics",
] as const;

export const healthcareAppointmentSchema = z.object({
  id: z.string(),
  patientName: z.string(),
  patientId: z.string(),
  phone: z.string(),
  email: z.string().email(),
  department: z.enum(healthcareDepartmentOptions),
  physician: z.string(),
  appointmentType: z.string(),
  scheduledTime: z.string(),
  status: z.enum(appointmentStatusOptions),
  urgent: z.boolean().optional(),
  notes: z.string().optional(),
});

export const healthcareAppointmentsSchema = z.array(healthcareAppointmentSchema);

export type HealthcareAppointmentRow = z.infer<typeof healthcareAppointmentSchema>;
export type AppointmentStatus = (typeof appointmentStatusOptions)[number];
export type HealthcareDepartmentOption = (typeof healthcareDepartmentOptions)[number];
