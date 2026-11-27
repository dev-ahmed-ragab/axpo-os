"use client";

import * as React from "react";

import { zodResolver } from "@hookform/resolvers/zod";
import { Plus, X } from "lucide-react";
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

export const bookingFormSchema = z.object({
  guestName: z.string().trim().min(2, "Guest name must be at least 2 characters."),
  email: z.string().trim().email("Enter a valid email address."),
  phone: z.string().trim().min(7, "Valid phone number required."),
  roomType: z.enum(["Standard", "Deluxe", "Executive Suite", "Presidential Penthouse"]),
  roomNumber: z.string().min(1, "Select room number."),
  nights: z.string().min(1, "Select length of stay."),
  checkInDate: z.string().min(1, "Select check-in date."),
  specialRequests: z.string().optional(),
  vip: z.boolean(),
});

export type BookingFormValues = z.infer<typeof bookingFormSchema>;

const availableRooms = [
  { id: "102", label: "Room 102 (Floor 1 · Standard · $165/nt)" },
  { id: "103", label: "Room 103 (Floor 1 · Deluxe · $215/nt)" },
  { id: "202", label: "Room 202 (Floor 2 · Deluxe · $225/nt)" },
  { id: "303", label: "Room 303 (Floor 3 · Executive Suite · $360/nt)" },
  { id: "304", label: "Room 304 (Floor 3 · Standard · $185/nt)" },
  { id: "403", label: "Room 403 (Floor 4 · Presidential Penthouse · $780/nt)" },
];

export function NewBookingDrawer() {
  const [open, setOpen] = React.useState(false);

  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingFormSchema),
    mode: "onBlur",
    defaultValues: {
      guestName: "",
      email: "",
      phone: "",
      roomType: "Deluxe",
      roomNumber: "102",
      nights: "2",
      checkInDate: "2026-11-27",
      specialRequests: "",
      vip: false,
    },
  });

  const { errors, isSubmitting } = form.formState;

  function onSubmit(values: BookingFormValues) {
    const bookingId = `HTL-${Math.floor(416 + Math.random() * 80)}`;
    toast.success(`Booking Confirmed: ${bookingId}`, {
      description: `${values.guestName} · Room ${values.roomNumber} (${values.roomType}) for ${values.nights} night(s) starting ${values.checkInDate}.`,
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
          New Booking
        </Button>
      </DrawerTrigger>

      <DrawerContent className="data-[vaul-drawer-direction=right]:w-full data-[vaul-drawer-direction=right]:sm:max-w-lg">
        <DrawerHeader className="shrink-0 border-b">
          <div className="flex items-start justify-between gap-3">
            <div className="flex flex-col gap-1">
              <DrawerTitle>Create New Hotel Booking</DrawerTitle>
              <DrawerDescription>
                Assign room inventory, check-in date, length of stay, and VIP hospitality preferences.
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
              <Field data-invalid={!!errors.guestName}>
                <FieldLabel>Guest Full Name</FieldLabel>
                <Input
                  placeholder="e.g. Dr. Evelyn Harper"
                  aria-invalid={!!errors.guestName}
                  {...form.register("guestName")}
                />
                {errors.guestName && <FieldError>{errors.guestName.message}</FieldError>}
              </Field>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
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

                <Field data-invalid={!!errors.phone}>
                  <FieldLabel>Phone Number</FieldLabel>
                  <Input placeholder="+1 (555) 000-0000" aria-invalid={!!errors.phone} {...form.register("phone")} />
                  {errors.phone && <FieldError>{errors.phone.message}</FieldError>}
                </Field>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Field data-invalid={!!errors.roomType}>
                  <FieldLabel>Room Type</FieldLabel>
                  <Controller
                    name="roomType"
                    control={form.control}
                    render={({ field }) => (
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Select Room Type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            <SelectItem value="Standard">Standard</SelectItem>
                            <SelectItem value="Deluxe">Deluxe</SelectItem>
                            <SelectItem value="Executive Suite">Executive Suite</SelectItem>
                            <SelectItem value="Presidential Penthouse">Presidential Penthouse</SelectItem>
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    )}
                  />
                  {errors.roomType && <FieldError>{errors.roomType.message}</FieldError>}
                </Field>

                <Field data-invalid={!!errors.roomNumber}>
                  <FieldLabel>Room Assignment</FieldLabel>
                  <Controller
                    name="roomNumber"
                    control={form.control}
                    render={({ field }) => (
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Select Room" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            {availableRooms.map((room) => (
                              <SelectItem key={room.id} value={room.id}>
                                {room.label}
                              </SelectItem>
                            ))}
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    )}
                  />
                  {errors.roomNumber && <FieldError>{errors.roomNumber.message}</FieldError>}
                </Field>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Field data-invalid={!!errors.checkInDate}>
                  <FieldLabel>Check-In Date</FieldLabel>
                  <Input type="date" aria-invalid={!!errors.checkInDate} {...form.register("checkInDate")} />
                  {errors.checkInDate && <FieldError>{errors.checkInDate.message}</FieldError>}
                </Field>

                <Field data-invalid={!!errors.nights}>
                  <FieldLabel>Length of Stay</FieldLabel>
                  <Controller
                    name="nights"
                    control={form.control}
                    render={({ field }) => (
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Nights" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            {[1, 2, 3, 4, 5, 6, 7, 10, 14].map((n) => (
                              <SelectItem key={n} value={`${n}`}>
                                {n} {n === 1 ? "Night" : "Nights"}
                              </SelectItem>
                            ))}
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    )}
                  />
                  {errors.nights && <FieldError>{errors.nights.message}</FieldError>}
                </Field>
              </div>

              <Field>
                <FieldLabel>Special Requests / Preferences</FieldLabel>
                <Input
                  placeholder="e.g. High floor, hypoallergenic pillows, late checkout"
                  {...form.register("specialRequests")}
                />
              </Field>

              <div className="flex items-center gap-2 pt-1">
                <Controller
                  name="vip"
                  control={form.control}
                  render={({ field }) => (
                    <Checkbox
                      id="hotel-vip-checkbox"
                      checked={field.value}
                      onCheckedChange={(checked) => field.onChange(Boolean(checked))}
                    />
                  )}
                />
                <label
                  htmlFor="hotel-vip-checkbox"
                  className="text-sm font-medium leading-none cursor-pointer peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  Mark as VIP Guest (Executive lounge access &amp; welcome amenity)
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
                Confirm Booking
              </Button>
            </div>
          </DrawerFooter>
        </form>
      </DrawerContent>
    </Drawer>
  );
}
