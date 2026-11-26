import { z } from "zod";

export const reservationStatusOptions = ["confirmed", "seated", "completed", "cancelled"] as const;
export const seatingZoneOptions = ["Main Dining", "Patio & Garden", "Lounge & Bar"] as const;

export const reservationSchema = z.object({
  id: z.string(),
  guestName: z.string(),
  phone: z.string(),
  email: z.string().email(),
  partySize: z.number().int().positive(),
  zone: z.enum(seatingZoneOptions),
  tableNumber: z.number().int().positive(),
  reservationTime: z.string(),
  status: z.enum(reservationStatusOptions),
  vip: z.boolean().optional(),
  specialRequests: z.string().optional(),
  server: z.string().optional(),
});

export const reservationsSchema = z.array(reservationSchema);

export type ReservationRow = z.infer<typeof reservationSchema>;
export type ReservationStatus = (typeof reservationStatusOptions)[number];
export type SeatingZone = (typeof seatingZoneOptions)[number];
