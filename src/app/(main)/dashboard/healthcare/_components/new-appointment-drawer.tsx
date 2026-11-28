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

export const appointmentFormSchema = z.object({
  patientName: z.string().trim().min(2, "Patient name must be at least 2 characters."),
  phone: z.string().trim().min(7, "Valid phone number required."),
  email: z.string().trim().email("Enter a valid email address."),
  department: z.enum(["Cardiology", "Emergency (ER)", "Neurology", "Pediatrics", "Orthopedics"]),
  physician: z.string().min(1, "Select attending physician."),
  appointmentType: z.enum(["Consultation", "Follow-Up", "Diagnostic", "Inpatient Admission"]),
  timeSlot: z.string().min(1, "Select time slot."),
  notes: z.string().optional(),
  urgent: z.boolean(),
});

export type AppointmentFormValues = z.infer<typeof appointmentFormSchema>;

const physicians = [
  "Dr. Elena Vance",
  "Dr. Nadia Al-Mansoor",
  "Dr. Claire Bennett",
  "Dr. Hannah Brooks",
  "Dr. Omar Farooq",
  "Dr. Marcus Cole",
  "Dr. Kenji Sato",
];

const timeSlots = ["8:30 AM", "9:15 AM", "10:00 AM", "11:30 AM", "1:15 PM", "2:30 PM", "3:45 PM", "4:30 PM"];

export function NewAppointmentDrawer() {
  const [open, setOpen] = React.useState(false);

  const form = useForm<AppointmentFormValues>({
    resolver: zodResolver(appointmentFormSchema),
    mode: "onBlur",
    defaultValues: {
      patientName: "",
      phone: "",
      email: "",
      department: "Cardiology",
      physician: "Dr. Nadia Al-Mansoor",
      appointmentType: "Consultation",
      timeSlot: "10:00 AM",
      notes: "",
      urgent: false,
    },
  });

  const { errors, isSubmitting } = form.formState;

  function onSubmit(values: AppointmentFormValues) {
    const apptId = `APT-${Math.floor(916 + Math.random() * 80)}`;
    toast.success(`Appointment Scheduled: ${apptId}`, {
      description: `${values.patientName} · ${values.department} with ${values.physician} at ${values.timeSlot}.`,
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
          New Appointment
        </Button>
      </DrawerTrigger>

      <DrawerContent className="data-[vaul-drawer-direction=right]:w-full data-[vaul-drawer-direction=right]:sm:max-w-lg">
        <DrawerHeader className="shrink-0 border-b">
          <div className="flex items-start justify-between gap-3">
            <div className="flex flex-col gap-1">
              <DrawerTitle>Schedule Clinical Appointment</DrawerTitle>
              <DrawerDescription>
                Assign clinical department, attending physician, appointment type, and triage priority.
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
              <Field data-invalid={!!errors.patientName}>
                <FieldLabel>Patient Full Name</FieldLabel>
                <Input
                  placeholder="e.g. Jordan Mercer"
                  aria-invalid={!!errors.patientName}
                  {...form.register("patientName")}
                />
                {errors.patientName && <FieldError>{errors.patientName.message}</FieldError>}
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
                    placeholder="patient@example.com"
                    aria-invalid={!!errors.email}
                    {...form.register("email")}
                  />
                  {errors.email && <FieldError>{errors.email.message}</FieldError>}
                </Field>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Field data-invalid={!!errors.department}>
                  <FieldLabel>Department</FieldLabel>
                  <Controller
                    name="department"
                    control={form.control}
                    render={({ field }) => (
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Select Department" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            <SelectItem value="Cardiology">Cardiology</SelectItem>
                            <SelectItem value="Emergency (ER)">Emergency (ER)</SelectItem>
                            <SelectItem value="Neurology">Neurology</SelectItem>
                            <SelectItem value="Pediatrics">Pediatrics</SelectItem>
                            <SelectItem value="Orthopedics">Orthopedics</SelectItem>
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    )}
                  />
                  {errors.department && <FieldError>{errors.department.message}</FieldError>}
                </Field>

                <Field data-invalid={!!errors.physician}>
                  <FieldLabel>Attending Physician</FieldLabel>
                  <Controller
                    name="physician"
                    control={form.control}
                    render={({ field }) => (
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Select Physician" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            {physicians.map((doc) => (
                              <SelectItem key={doc} value={doc}>
                                {doc}
                              </SelectItem>
                            ))}
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    )}
                  />
                  {errors.physician && <FieldError>{errors.physician.message}</FieldError>}
                </Field>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Field data-invalid={!!errors.appointmentType}>
                  <FieldLabel>Appointment Type</FieldLabel>
                  <Controller
                    name="appointmentType"
                    control={form.control}
                    render={({ field }) => (
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Select Type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            <SelectItem value="Consultation">Consultation</SelectItem>
                            <SelectItem value="Follow-Up">Follow-Up</SelectItem>
                            <SelectItem value="Diagnostic">Diagnostic</SelectItem>
                            <SelectItem value="Inpatient Admission">Inpatient Admission</SelectItem>
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    )}
                  />
                  {errors.appointmentType && <FieldError>{errors.appointmentType.message}</FieldError>}
                </Field>

                <Field data-invalid={!!errors.timeSlot}>
                  <FieldLabel>Time Slot</FieldLabel>
                  <Controller
                    name="timeSlot"
                    control={form.control}
                    render={({ field }) => (
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Select Time" />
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

              <Field>
                <FieldLabel>Clinical Notes / Symptoms</FieldLabel>
                <Input
                  placeholder="e.g. ECG screening required, fasting blood panel, allergy alert"
                  {...form.register("notes")}
                />
              </Field>

              <div className="flex items-center gap-2 pt-1">
                <Controller
                  name="urgent"
                  control={form.control}
                  render={({ field }) => (
                    <Checkbox
                      id="healthcare-urgent-checkbox"
                      checked={field.value}
                      onCheckedChange={(checked) => field.onChange(Boolean(checked))}
                    />
                  )}
                />
                <label
                  htmlFor="healthcare-urgent-checkbox"
                  className="text-sm font-medium leading-none cursor-pointer peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  Flag as Urgent Priority (Expedited triage &amp; physician alert)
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
                Confirm Appointment
              </Button>
            </div>
          </DrawerFooter>
        </form>
      </DrawerContent>
    </Drawer>
  );
}
