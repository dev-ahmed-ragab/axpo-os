import z from "zod";

export const paymentMethodOptions = ["Credit Card", "Cash", "Apple Pay", "Split"] as const;
export const posOrderStatusOptions = ["Completed", "Refunded", "Parked"] as const;

export const posOrderSchema = z.object({
  id: z.string(),
  time: z.string(),
  customer: z.string(),
  itemsSummary: z.string(),
  itemCount: z.number().int().positive(),
  paymentMethod: z.enum(paymentMethodOptions),
  status: z.enum(posOrderStatusOptions),
  subtotal: z.number(),
  tax: z.number(),
  total: z.number(),
});

export const posOrdersSchema = z.array(posOrderSchema);

export type PosOrderRow = z.infer<typeof posOrderSchema>;
export type PaymentMethodType = (typeof paymentMethodOptions)[number];
export type PosOrderStatusType = (typeof posOrderStatusOptions)[number];
