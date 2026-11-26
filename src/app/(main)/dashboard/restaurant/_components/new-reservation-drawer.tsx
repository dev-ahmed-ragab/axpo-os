"use client";

import * as React from "react";

import { zodResolver } from "@hookform/resolvers/zod";
import { Calendar, Plus, Users, UtensilsCrossed, X } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export const reservationFormSchema = z.object({
  guestName: z.string().trim().min(2, "Guest name must be at least 2 characters."),
  phone: z.string().trim().min(7, "Valid phone number required."),
  email: z.string().trim().email("Enter a valid email address."),
  partySize: z.string().min(1, "Select party size."),
  zone: z.enum(["Main Dining", "Patio & Garden", "Lounge & Bar"]),
  tableNumber: z.string().min(1, "Select table number."),
  timeSlot: z.string().min(1, "Select reservation time."),
  specialRequests: z.string().optional(),
  vip: z.boolean(),
});

export type ReservationFormValues = z.infer<typeof reservationFormSchema>;

const timeSlots = ["5:30 PM", "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM", "9:00 PM", "9:30 PM"];

const availableTables = [
  { id: "2", label: "Table 02 (Main Dining · 2 seats)" },
  { id: "7", label: "Table 07 (Main Dining · 2 seats)" },
  { id: "10", label: "Table 10 (Patio & Garden · 4 seats)" },
  { id: "15", label: "Table 15 (Lounge & Bar · 4 seats)" },
];

export function NewReservationDrawer() {
  const [open, setOpen] = React.useState(false);

  const form = useForm<ReservationFormValues>({
    resolver: zodResolver(reservationFormSchema),
    mode: "onBlur",
    defaultValues: {
      guestName: "",
      phone: "",
      email: "",
      partySize: "2",
      zone: "Main Dining",
      tableNumber: "2",
      timeSlot: "7:30 PM",
      specialRequests: "",
      vip: false,
    },
  });

  const { errors, isSubmitting } = form.formState;

  function onSubmit(values: ReservationFormValues) {
    const resId = `RES-${Math.floor(820 + Math.random() * 80)}`;
    toast.success(`Reservation Confirmed: ${resId}`, {
      description: `${values.guestName} (${values.partySize} guests) seated at Table ${values.tableNumber} in ${values.zone} at ${values.timeSlot}.`,
    });
    form.reset();
    setOpen(false);
  }

  return (
    <Drawer
      direction="right"
      open={open}
      onOpenChange={(isOpen) => {
        setOpen(isOpen);
        if (!isOpen) form.reset();
      }}
    >
      <DrawerTrigger asChild>
        <Button size="sm">
          <Plus data-icon="inline-start" />
          New Reservation
        </Button>
      </DrawerTrigger>

      <DrawerContent className="data-[vaul-drawer-direction=right]:w-full data-[vaul-drawer-direction=right]:sm:max-w-lg">
        <DrawerHeader className="shrink-0 border-b">
          <div className="flex items-start justify-between gap-3">
            <div className="flex flex-col gap-1">
              <DrawerTitle>Book New Dining Reservation</DrawerTitle>
              <DrawerDescription>
                Assign dining zone, table capacity, VIP status, and dietary requests.
              </DrawerDescription>
            </div>
            <DrawerClose asChild>
              <Button variant="ghost" size="icon-sm" aria-label="Close drawer">
                <X />
              </Button>
            </DrawerClose>
          </div>
        </DrawerHeader>

        <form className="flex min-h-0 flex-1 flex-col" noValidate onSubmit={form.handleSubmit(onSubmit)}>
          <div className="min-h-0 flex-1 overflow-y-auto p-4">
            <FieldGroup>
              {/* Guest Information */}
              <Field data-invalid={!!errors.guestName}>
                <FieldLabel>Guest Full Name</FieldLabel>
                <Input
                  placeholder="e.g. Dr. Alexander Wright"
                  aria-invalid={!!errors.guestName}
                  {...form.register("guestName")}
                />
                {errors.guestName && <FieldError>{errors.guestName.message}</FieldError>}
              </Field>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Field data-invalid={!!errors.phone}>
                  <FieldLabel>Phone Number</FieldLabel>
                  <Input placeholder="+1 (555) 000-0000" aria-invalid={!!errors.phone} {...form.register("phone")} />
                  {errors.phone && <FieldError>{errors.phone.message}</FieldError>}
                </Field>

                <Field data-invalid={!!errors.email}>
                  <FieldLabel>Email Address</FieldLabel>
                  <Input
                    type="email"
                    placeholder="guest@example.com"
                    aria-invalid={!!errors.email}
                    {...form.register("email")}
                  />
                  {errors.email && <FieldError>{errors.email.message}</FieldError>}
                </Field>
              </div>

              {/* Seating Details */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Field data-invalid={!!errors.partySize}>
                  <FieldLabel>Party Size</FieldLabel>
                  <Controller
                    name="partySize"
                    control={form.control}
                    render={({ field }) => (
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Party Size" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            {[1, 2, 3, 4, 5, 6, 8, 10, 12].map((num) => (
                              <SelectItem key={num} value={`${num}`}>
                                {num} {num === 1 ? "Guest" : "Guests"}
                              </SelectItem>
                            ))}
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    )}
                  />
                  {errors.partySize && <FieldError>{errors.partySize.message}</FieldError>}
                </Field>

                <Field data-invalid={!!errors.timeSlot}>
                  <FieldLabel>Time Slot</FieldLabel>
                  <Controller
                    name="timeSlot"
                    control={form.control}
                    render={({ field }) => (
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Time" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            {timeSlots.map((slot) => (
                              <SelectItem key={slot} value={slot}>
                                {slot}
                              </SelectItem>
                            ))}
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    )}
                  />
                  {errors.timeSlot && <FieldError>{errors.timeSlot.message}</FieldError>}
                </Field>
              </div>

              {/* Zone & Table Assignment */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Field data-invalid={!!errors.zone}>
                  <FieldLabel>Dining Zone</FieldLabel>
                  <Controller
                    name="zone"
                    control={form.control}
                    render={({ field }) => (
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Select Zone" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            <SelectItem value="Main Dining">Main Dining</SelectItem>
                            <SelectItem value="Patio & Garden">Patio & Garden</SelectItem>
                            <SelectItem value="Lounge & Bar">Lounge & Bar</SelectItem>
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    )}
                  />
                  {errors.zone && <FieldError>{errors.zone.message}</FieldError>}
                </Field>

                <Field data-invalid={!!errors.tableNumber}>
                  <FieldLabel>Assigned Table</FieldLabel>
                  <Controller
                    name="tableNumber"
                    control={form.control}
                    render={({ field }) => (
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Select Table" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            {availableTables.map((t) => (
                              <SelectItem key={t.id} value={t.id}>
                                {t.label}
                              </SelectItem>
                            ))}
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    )}
                  />
                  {errors.tableNumber && <FieldError>{errors.tableNumber.message}</FieldError>}
                </Field>
              </div>

              {/* Special Requests */}
              <Field>
                <FieldLabel>Special Requests / Allergies</FieldLabel>
                <Input
                  placeholder="e.g. Window booth, quiet table, gluten-free, anniversary celebration"
                  {...form.register("specialRequests")}
                />
              </Field>

              {/* VIP Checkbox */}
              <div className="flex items-center gap-2 pt-1">
                <Controller
                  name="vip"
                  control={form.control}
                  render={({ field }) => (
                    <Checkbox
                      id="vip-checkbox"
                      checked={field.value}
                      onCheckedChange={(checked) => field.onChange(Boolean(checked))}
                    />
                  )}
                />
                <label
                  htmlFor="vip-checkbox"
                  className="text-sm font-medium leading-none cursor-pointer peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  Mark as VIP Guest (Priority greeting & complimentary aperitif)
                </label>
              </div>
            </FieldGroup>
          </div>

          <DrawerFooter className="border-t bg-muted/20">
            <div className="flex w-full items-center justify-end gap-2">
              <DrawerClose asChild>
                <Button variant="outline" type="button">
                  Cancel
                </Button>
              </DrawerClose>
              <Button type="submit" disabled={isSubmitting}>
                Confirm Reservation
              </Button>
            </div>
          </DrawerFooter>
        </form>
      </DrawerContent>
    </Drawer>
  );
}
