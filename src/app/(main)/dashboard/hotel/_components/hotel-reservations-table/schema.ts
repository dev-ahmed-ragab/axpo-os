import { z } from "zod";

export const hotelReservationStatusOptions = ["confirmed", "checked-in", "checked-out", "cancelled"] as const;

export const hotelRoomTypeOptions = ["Standard", "Deluxe", "Executive Suite", "Presidential Penthouse"] as const;

export const hotelReservationSchema = z.object({
  id: z.string(),
  guestName: z.string(),
  email: z.string().email(),
  phone: z.string(),
  roomNumber: z.string(),
  roomType: z.enum(hotelRoomTypeOptions),
  checkInDate: z.string(),
  checkOutDate: z.string(),
  nights: z.number().int().positive(),
  totalAmount: z.number().positive(),
  status: z.enum(hotelReservationStatusOptions),
  vip: z.boolean().optional(),
  specialRequests: z.string().optional(),
});

export const hotelReservationsSchema = z.array(hotelReservationSchema);

export type HotelReservationRow = z.infer<typeof hotelReservationSchema>;
export type HotelReservationStatus = (typeof hotelReservationStatusOptions)[number];
export type HotelRoomType = (typeof hotelRoomTypeOptions)[number];
