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

export const firewallRuleSchema = z.object({
  ruleName: z.string().trim().min(3, "Rule name must be at least 3 characters."),
  sourceCidr: z.string().trim().min(3, "Enter a valid IP or CIDR block."),
  targetService: z.string().min(1, "Select target service."),
  action: z.enum(["Block", "Rate Limit", "Challenge", "Allow"]),
  protocol: z.enum(["HTTPS", "TCP", "SSH", "All Traffic"]),
  notes: z.string().optional(),
  enabled: z.boolean(),
});

export type FirewallRuleFormValues = z.infer<typeof firewallRuleSchema>;

const targetServices = [
  "Edge WAF Gateway US-East",
  "Edge WAF Gateway EU-Central",
  "Core API Cluster",
  "Payment Settlement Gateway",
  "Privileged Access Bastion",
  "Zero-Trust SSO & SAML IdP",
];

export function NewFirewallRuleDrawer() {
  const [open, setOpen] = React.useState(false);

  const form = useForm<FirewallRuleFormValues>({
    resolver: zodResolver(firewallRuleSchema),
    mode: "onBlur",
    defaultValues: {
      ruleName: "",
      sourceCidr: "",
      targetService: "Edge WAF Gateway US-East",
      action: "Block",
      protocol: "HTTPS",
      notes: "",
      enabled: true,
    },
  });

  const { errors, isSubmitting } = form.formState;

  function onSubmit(values: FirewallRuleFormValues) {
    const ruleId = `WAF-${Math.floor(720 + Math.random() * 80)}`;
    toast.success(`Firewall Rule Deployed: ${ruleId}`, {
      description: `${values.ruleName} (${values.action} ${values.sourceCidr} on ${values.targetService}).`,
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
          Add Firewall / WAF Rule
        </Button>
      </DrawerTrigger>

      <DrawerContent className="data-[vaul-drawer-direction=right]:w-full data-[vaul-drawer-direction=right]:sm:max-w-lg">
        <DrawerHeader className="shrink-0 border-b">
          <div className="flex items-start justify-between gap-3">
            <div className="flex flex-col gap-1">
              <DrawerTitle>Add Firewall / WAF Rule</DrawerTitle>
              <DrawerDescription>
                Deploy an edge WAF or network ACL policy across production defense nodes.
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
              <Field data-invalid={!!errors.ruleName}>
                <FieldLabel>Rule Name</FieldLabel>
                <Input
                  placeholder="e.g. Block EU Credential Stuffing ASN"
                  aria-invalid={!!errors.ruleName}
                  {...form.register("ruleName")}
                />
                {errors.ruleName && <FieldError>{errors.ruleName.message}</FieldError>}
              </Field>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Field data-invalid={!!errors.sourceCidr}>
                  <FieldLabel>Source IP / CIDR</FieldLabel>
                  <Input
                    placeholder="e.g. 185.220.101.0/24"
                    aria-invalid={!!errors.sourceCidr}
                    {...form.register("sourceCidr")}
                  />
                  {errors.sourceCidr && <FieldError>{errors.sourceCidr.message}</FieldError>}
                </Field>

                <Field data-invalid={!!errors.targetService}>
                  <FieldLabel>Target Service</FieldLabel>
                  <Controller
                    name="targetService"
                    control={form.control}
                    render={({ field }) => (
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Select Service" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            {targetServices.map((svc) => (
                              <SelectItem key={svc} value={svc}>
                                {svc}
                              </SelectItem>
                            ))}
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    )}
                  />
                  {errors.targetService && <FieldError>{errors.targetService.message}</FieldError>}
                </Field>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Field data-invalid={!!errors.action}>
                  <FieldLabel>Enforcement Action</FieldLabel>
                  <Controller
                    name="action"
                    control={form.control}
                    render={({ field }) => (
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Select Action" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            <SelectItem value="Block">Block</SelectItem>
                            <SelectItem value="Rate Limit">Rate Limit</SelectItem>
                            <SelectItem value="Challenge">Challenge</SelectItem>
                            <SelectItem value="Allow">Allow</SelectItem>
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    )}
                  />
                  {errors.action && <FieldError>{errors.action.message}</FieldError>}
                </Field>

                <Field data-invalid={!!errors.protocol}>
                  <FieldLabel>Protocol</FieldLabel>
                  <Controller
                    name="protocol"
                    control={form.control}
                    render={({ field }) => (
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Select Protocol" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            <SelectItem value="HTTPS">HTTPS</SelectItem>
                            <SelectItem value="TCP">TCP</SelectItem>
                            <SelectItem value="SSH">SSH</SelectItem>
                            <SelectItem value="All Traffic">All Traffic</SelectItem>
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    )}
                  />
                  {errors.protocol && <FieldError>{errors.protocol.message}</FieldError>}
                </Field>
              </div>

              <Field>
                <FieldLabel>Audit Justification / Notes</FieldLabel>
                <Input placeholder="e.g. Incident INC-501 automated mitigation policy" {...form.register("notes")} />
              </Field>

              <div className="flex items-center gap-2 pt-1">
                <Controller
                  name="enabled"
                  control={form.control}
                  render={({ field }) => (
                    <Checkbox
                      id="security-rule-enabled"
                      checked={field.value}
                      onCheckedChange={(checked) => field.onChange(Boolean(checked))}
                    />
                  )}
                />
                <label
                  htmlFor="security-rule-enabled"
                  className="text-sm font-medium leading-none cursor-pointer peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  Enable rule immediately upon deployment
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
                Deploy Rule
              </Button>
            </div>
          </DrawerFooter>
        </form>
      </DrawerContent>
    </Drawer>
  );
}
