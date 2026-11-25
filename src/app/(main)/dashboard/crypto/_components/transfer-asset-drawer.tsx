"use client";

import * as React from "react";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUpRight, Send, X } from "lucide-react";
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

import { cryptoAssets } from "./crypto-data";

const networkOptions = [
  "Ethereum Mainnet",
  "Solana Cluster",
  "Arbitrum One",
  "Base Mainnet",
  "Polygon",
  "Bitcoin Core",
] as const;

const gasSpeedOptions = [
  { value: "slow", label: "Slow (11 Gwei - ~3 mins)" },
  { value: "standard", label: "Standard (14 Gwei - ~1 min)" },
  { value: "fast", label: "Fast (18 Gwei - ~15 secs)" },
] as const;

export const transferFormSchema = z.object({
  asset: z.string().min(1, "Select an asset to transfer."),
  network: z.string().min(1, "Select network."),
  recipientAddress: z
    .string()
    .trim()
    .min(10, "Recipient address must be at least 10 characters.")
    .refine(
      (val) =>
        /^0x[a-fA-F0-9]{40}$/.test(val) ||
        /^[1-9A-HJ-NP-za-km-z]{32,44}$/.test(val) ||
        /^[a-zA-Z0-9_.-]+\.eth$/.test(val) ||
        /^bc1[a-z0-9]{25,39}$/.test(val),
      {
        message: "Enter a valid blockchain address (EVM 0x..., Solana Base58, Bitcoin bc1...) or .eth ENS name.",
      },
    ),
  amount: z
    .string()
    .trim()
    .min(1, "Please specify an amount.")
    .refine((val) => !Number.isNaN(Number(val)) && Number(val) > 0, {
      message: "Amount must be a positive number.",
    }),
  gasSpeed: z.enum(["slow", "standard", "fast"]),
});

export type TransferFormValues = z.infer<typeof transferFormSchema>;

export function TransferAssetDrawer() {
  const [open, setOpen] = React.useState(false);

  const form = useForm<TransferFormValues>({
    resolver: zodResolver(transferFormSchema),
    mode: "onBlur",
    defaultValues: {
      asset: "ETH",
      network: "Ethereum Mainnet",
      recipientAddress: "",
      amount: "",
      gasSpeed: "standard",
    },
  });

  const { errors, isSubmitting } = form.formState;
  const selectedAssetSymbol = form.watch("asset");
  const selectedAsset = cryptoAssets.find((a) => a.symbol === selectedAssetSymbol) ?? cryptoAssets[1];

  function handleSetMax() {
    if (selectedAsset) {
      form.setValue("amount", selectedAsset.balance.toString(), { shouldValidate: true });
    }
  }

  function onSubmit(values: TransferFormValues) {
    const mockTxHash = `0x${Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join("")}`;
    toast.success(`Transfer initiated: ${values.amount} ${values.asset}`, {
      description: `Sending to ${values.recipientAddress.slice(0, 8)}... on ${values.network} (${values.gasSpeed} gas priority). Tx: ${mockTxHash.slice(0, 10)}...`,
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
          <ArrowUpRight data-icon="inline-start" />
          Transfer Assets
        </Button>
      </DrawerTrigger>

      <DrawerContent className="data-[vaul-drawer-direction=right]:w-full data-[vaul-drawer-direction=right]:sm:max-w-lg">
        <DrawerHeader className="shrink-0 border-b">
          <div className="flex items-start justify-between gap-3">
            <div className="flex flex-col gap-1">
              <DrawerTitle>Digital Asset Transfer</DrawerTitle>
              <DrawerDescription>Initiate multisig treasury disbursement with real-time gas routing.</DrawerDescription>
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
              {/* Asset & Network selection */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Field data-invalid={!!errors.asset}>
                  <FieldLabel>Select Asset</FieldLabel>
                  <Controller
                    name="asset"
                    control={form.control}
                    render={({ field }) => (
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Asset" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            {cryptoAssets.map((asset) => (
                              <SelectItem key={asset.symbol} value={asset.symbol}>
                                {asset.name} ({asset.symbol})
                              </SelectItem>
                            ))}
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    )}
                  />
                  {errors.asset && <FieldError>{errors.asset.message}</FieldError>}
                </Field>

                <Field data-invalid={!!errors.network}>
                  <FieldLabel>Settlement Network</FieldLabel>
                  <Controller
                    name="network"
                    control={form.control}
                    render={({ field }) => (
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Network" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            {networkOptions.map((net) => (
                              <SelectItem key={net} value={net}>
                                {net}
                              </SelectItem>
                            ))}
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    )}
                  />
                  {errors.network && <FieldError>{errors.network.message}</FieldError>}
                </Field>
              </div>

              {/* Recipient Address */}
              <Field data-invalid={!!errors.recipientAddress}>
                <FieldLabel htmlFor="crypto-recipient-address">Recipient Address or ENS</FieldLabel>
                <Input
                  id="crypto-recipient-address"
                  placeholder="0x71C... or vitalik.eth"
                  autoComplete="off"
                  className="font-mono text-xs"
                  aria-invalid={!!errors.recipientAddress}
                  {...form.register("recipientAddress")}
                />
                {errors.recipientAddress && <FieldError>{errors.recipientAddress.message}</FieldError>}
              </Field>

              {/* Amount with Max button and available balance */}
              <Field data-invalid={!!errors.amount}>
                <div className="flex items-center justify-between">
                  <FieldLabel htmlFor="crypto-transfer-amount">Disbursement Amount</FieldLabel>
                  <span className="text-muted-foreground text-xs">
                    Available:{" "}
                    <button
                      type="button"
                      onClick={handleSetMax}
                      className="text-primary hover:underline font-mono font-medium"
                    >
                      {selectedAsset?.balance.toLocaleString()} {selectedAsset?.symbol}
                    </button>
                  </span>
                </div>
                <div className="relative">
                  <Input
                    id="crypto-transfer-amount"
                    placeholder="0.00"
                    type="text"
                    inputMode="decimal"
                    autoComplete="off"
                    className="pr-16 font-mono"
                    aria-invalid={!!errors.amount}
                    {...form.register("amount")}
                  />
                  <Button
                    type="button"
                    variant="secondary"
                    size="xs"
                    onClick={handleSetMax}
                    className="absolute top-1/2 right-2 -translate-y-1/2 text-xs font-semibold"
                  >
                    MAX
                  </Button>
                </div>
                {errors.amount && <FieldError>{errors.amount.message}</FieldError>}
              </Field>

              {/* Gas Speed Tier */}
              <Field data-invalid={!!errors.gasSpeed}>
                <FieldLabel>Gas Speed Priority</FieldLabel>
                <Controller
                  name="gasSpeed"
                  control={form.control}
                  render={({ field }) => (
                    <Select value={field.value} onValueChange={field.onChange}>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Gas speed" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          {gasSpeedOptions.map((opt) => (
                            <SelectItem key={opt.value} value={opt.value}>
                              {opt.label}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  )}
                />
                {errors.gasSpeed && <FieldError>{errors.gasSpeed.message}</FieldError>}
              </Field>

              {/* Summary Box */}
              <div className="bg-muted/40 rounded-lg border p-3 text-xs space-y-1.5">
                <div className="flex justify-between text-muted-foreground">
                  <span>Estimated Network Fee:</span>
                  <span className="font-mono text-foreground">~$1.45 (14 Gwei)</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Routing Protocol:</span>
                  <span className="font-mono text-foreground">Axpo Institutional Custody</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Execution Policy:</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-medium">Auto-signed (Under $250k)</span>
                </div>
              </div>
            </FieldGroup>
          </div>

          <DrawerFooter className="shrink-0 border-t">
            <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <DrawerClose asChild>
                <Button variant="outline" type="button">
                  Cancel
                </Button>
              </DrawerClose>
              <Button type="submit" disabled={isSubmitting}>
                <Send data-icon="inline-start" />
                Initiate Transfer
              </Button>
            </div>
          </DrawerFooter>
        </form>
      </DrawerContent>
    </Drawer>
  );
}
