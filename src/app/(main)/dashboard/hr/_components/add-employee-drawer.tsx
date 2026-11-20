"use client";

import * as React from "react";

import { zodResolver } from "@hookform/resolvers/zod";
import { UserPlus, X } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { Button } from "@/components/ui/button";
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
import { Textarea } from "@/components/ui/textarea";

import { departmentOptions, employmentTypeOptions, statusOptions } from "./employees-table/schema";

const addEmployeeFormSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters.").max(80, "Name is too long."),
  email: z.string().trim().email("Please enter a valid work email address."),
  department: z.enum(departmentOptions),
  role: z.string().trim().min(2, "Please enter a job title.").max(100, "Job title is too long."),
  employmentType: z.enum(employmentTypeOptions),
  status: z.enum(statusOptions),
  salary: z
    .string()
    .trim()
    .min(1, "Please enter an annual salary.")
    .regex(/^\$?[0-9,]+$/, "Enter numbers and commas (e.g. $140,000)."),
  notes: z.string().max(500, "Notes cannot exceed 500 characters.").optional(),
});

type AddEmployeeFormValues = z.infer<typeof addEmployeeFormSchema>;

export function AddEmployeeDrawer() {
  const [open, setOpen] = React.useState(false);

  const form = useForm<AddEmployeeFormValues>({
    resolver: zodResolver(addEmployeeFormSchema),
    mode: "onBlur",
    defaultValues: {
      name: "",
      email: "",
      department: "Engineering",
      role: "",
      employmentType: "Full-time",
      status: "Active",
      salary: "$130,000",
      notes: "",
    },
  });

  const { errors } = form.formState;

  function onSubmit(values: AddEmployeeFormValues) {
    toast.success(`Employee onboarding dossier created for ${values.name}`, {
      description: `${values.role} in ${values.department} (${values.employmentType})`,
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
          <UserPlus data-icon="inline-start" />
          Add Employee
        </Button>
      </DrawerTrigger>

      <DrawerContent className="data-[vaul-drawer-direction=right]:w-full data-[vaul-drawer-direction=right]:sm:max-w-lg">
        <DrawerHeader className="shrink-0 border-b">
          <div className="flex items-start justify-between gap-3">
            <div className="flex flex-col gap-1">
              <DrawerTitle>New Employee Onboarding</DrawerTitle>
              <DrawerDescription>Create an enterprise profile and initialize workforce records.</DrawerDescription>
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
              <Field data-invalid={!!errors.name}>
                <FieldLabel htmlFor="add-emp-name">Full Name</FieldLabel>
                <Input
                  id="add-emp-name"
                  placeholder="e.g. Katherine Pierce"
                  autoComplete="off"
                  aria-invalid={!!errors.name}
                  {...form.register("name")}
                />
                {errors.name && <FieldError>{errors.name.message}</FieldError>}
              </Field>

              <Field data-invalid={!!errors.email}>
                <FieldLabel htmlFor="add-emp-email">Corporate Email</FieldLabel>
                <Input
                  id="add-emp-email"
                  type="email"
                  placeholder="k.pierce@axpo.io"
                  autoComplete="off"
                  aria-invalid={!!errors.email}
                  {...form.register("email")}
                />
                {errors.email && <FieldError>{errors.email.message}</FieldError>}
              </Field>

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
                            {departmentOptions.map((dept) => (
                              <SelectItem key={dept} value={dept}>
                                {dept}
                              </SelectItem>
                            ))}
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    )}
                  />
                  {errors.department && <FieldError>{errors.department.message}</FieldError>}
                </Field>

                <Field data-invalid={!!errors.role}>
                  <FieldLabel htmlFor="add-emp-role">Job Title</FieldLabel>
                  <Input
                    id="add-emp-role"
                    placeholder="e.g. Senior DevOps Eng"
                    autoComplete="off"
                    aria-invalid={!!errors.role}
                    {...form.register("role")}
                  />
                  {errors.role && <FieldError>{errors.role.message}</FieldError>}
                </Field>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Field data-invalid={!!errors.employmentType}>
                  <FieldLabel>Contract Type</FieldLabel>
                  <Controller
                    name="employmentType"
                    control={form.control}
                    render={({ field }) => (
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Contract Type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            {employmentTypeOptions.map((type) => (
                              <SelectItem key={type} value={type}>
                                {type}
                              </SelectItem>
                            ))}
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    )}
                  />
                  {errors.employmentType && <FieldError>{errors.employmentType.message}</FieldError>}
                </Field>

                <Field data-invalid={!!errors.status}>
                  <FieldLabel>Initial Status</FieldLabel>
                  <Controller
                    name="status"
                    control={form.control}
                    render={({ field }) => (
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            {statusOptions.map((status) => (
                              <SelectItem key={status} value={status}>
                                {status}
                              </SelectItem>
                            ))}
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    )}
                  />
                  {errors.status && <FieldError>{errors.status.message}</FieldError>}
                </Field>
              </div>

              <Field data-invalid={!!errors.salary}>
                <FieldLabel htmlFor="add-emp-salary">Annual Compensation</FieldLabel>
                <Input
                  id="add-emp-salary"
                  placeholder="$145,000"
                  autoComplete="off"
                  aria-invalid={!!errors.salary}
                  {...form.register("salary")}
                />
                {errors.salary && <FieldError>{errors.salary.message}</FieldError>}
              </Field>

              <Field data-invalid={!!errors.notes}>
                <FieldLabel htmlFor="add-emp-notes">Onboarding Notes & Equipment</FieldLabel>
                <Textarea
                  id="add-emp-notes"
                  rows={3}
                  placeholder="Hardware specifications, security clearance, or mentor assignment."
                  aria-invalid={!!errors.notes}
                  {...form.register("notes")}
                />
                {errors.notes && <FieldError>{errors.notes.message}</FieldError>}
              </Field>
            </FieldGroup>
          </div>

          <DrawerFooter className="border-t p-4">
            <div className="flex items-center justify-end gap-2">
              <DrawerClose asChild>
                <Button variant="outline" type="button">
                  Cancel
                </Button>
              </DrawerClose>
              <Button type="submit">Submit Dossier</Button>
            </div>
          </DrawerFooter>
        </form>
      </DrawerContent>
    </Drawer>
  );
}
