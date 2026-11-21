"use client";

import * as React from "react";

import {
  Banknote,
  CheckCircle2,
  CreditCard,
  DollarSign,
  Printer,
  Receipt,
  RotateCcw,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import type { CartItem } from "./use-pos-cart";

interface PosPaymentModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  total: number;
  subtotal: number;
  tax: number;
  discount: number;
  itemCount: number;
  customer: string;
  items: CartItem[];
  onPaymentSuccess: () => void;
}

export function PosPaymentModal({
  open,
  onOpenChange,
  total,
  subtotal,
  tax,
  discount,
  itemCount,
  customer,
  items,
  onPaymentSuccess,
}: PosPaymentModalProps) {
  const [method, setMethod] = React.useState<"card" | "cash" | "apple-pay">("card");
  const [tenderedAmount, setTenderedAmount] = React.useState("");
  const [isReceiptStep, setIsReceiptStep] = React.useState(false);
  const [ticketId, setTicketId] = React.useState("POS-8842");

  React.useEffect(() => {
    if (open) {
      setTenderedAmount(total.toFixed(2));
      setIsReceiptStep(false);
      setTicketId(`POS-${Math.floor(1000 + Math.random() * 9000)}`);
    }
  }, [open, total]);

  const parsedTendered = Number.parseFloat(tenderedAmount) || 0;
  const changeDue = Math.max(0, parsedTendered - total);
  const remainingDue = Math.max(0, total - parsedTendered);

  function handleProcessPayment() {
    setIsReceiptStep(true);
    toast.success(`Payment of $${total.toFixed(2)} approved!`, {
      description: `Ticket ${ticketId} generated successfully.`,
    });
  }

  function handleFinish() {
    onPaymentSuccess();
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        {!isReceiptStep ? (
          <>
            <DialogHeader>
              <div className="flex items-center justify-between">
                <DialogTitle>Complete Checkout</DialogTitle>
                <Badge variant="outline" className="font-mono text-sm font-semibold">
                  ${total.toFixed(2)}
                </Badge>
              </div>
              <DialogDescription>
                {itemCount} item(s) for {customer}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 py-2">
              <Tabs value={method} onValueChange={(val) => setMethod(val as "card" | "cash" | "apple-pay")}>
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="card" className="gap-1.5 text-xs">
                    <CreditCard className="size-3.5" />
                    Card
                  </TabsTrigger>
                  <TabsTrigger value="cash" className="gap-1.5 text-xs">
                    <Banknote className="size-3.5" />
                    Cash
                  </TabsTrigger>
                  <TabsTrigger value="apple-pay" className="gap-1.5 text-xs">
                    <Smartphone className="size-3.5" />
                    Digital
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="card" className="mt-4 space-y-4">
                  <div className="flex flex-col items-center justify-center rounded-xl border border-dashed p-6 text-center">
                    <div className="bg-primary/10 text-primary mb-3 flex size-12 items-center justify-center rounded-full animate-pulse">
                      <CreditCard className="size-6" />
                    </div>
                    <span className="font-medium text-foreground text-sm">Terminal Ready</span>
                    <p className="text-muted-foreground mt-1 text-xs">
                      Tap, insert, or swipe card on customer terminal #01.
                    </p>
                  </div>
                </TabsContent>

                <TabsContent value="cash" className="mt-4 space-y-3">
                  <div className="space-y-1.5">
                    <Label htmlFor="tendered-cash" className="text-xs font-medium">
                      Cash Tendered ($)
                    </Label>
                    <div className="relative">
                      <DollarSign className="text-muted-foreground pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2" />
                      <Input
                        id="tendered-cash"
                        type="number"
                        step="0.01"
                        className="pl-8 font-mono text-base"
                        value={tenderedAmount}
                        onChange={(e) => setTenderedAmount(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className="h-7 text-xs"
                      onClick={() => setTenderedAmount(total.toFixed(2))}
                    >
                      Exact (${total.toFixed(2)})
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className="h-7 text-xs"
                      onClick={() => setTenderedAmount("20.00")}
                    >
                      $20
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className="h-7 text-xs"
                      onClick={() => setTenderedAmount("50.00")}
                    >
                      $50
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className="h-7 text-xs"
                      onClick={() => setTenderedAmount("100.00")}
                    >
                      $100
                    </Button>
                  </div>

                  <div className="flex items-center justify-between rounded-lg bg-muted/40 p-3">
                    <span className="text-xs font-medium text-muted-foreground">Change Due:</span>
                    <span className="font-mono text-lg font-bold text-emerald-600 dark:text-emerald-400">
                      ${changeDue.toFixed(2)}
                    </span>
                  </div>

                  {remainingDue > 0.01 && (
                    <p className="text-xs text-rose-500">Remaining due: ${remainingDue.toFixed(2)}</p>
                  )}
                </TabsContent>

                <TabsContent value="apple-pay" className="mt-4 space-y-4">
                  <div className="flex flex-col items-center justify-center rounded-xl border border-dashed p-6 text-center">
                    <div className="bg-primary/10 text-primary mb-3 flex size-12 items-center justify-center rounded-full animate-bounce">
                      <Smartphone className="size-6" />
                    </div>
                    <span className="font-medium text-foreground text-sm">Apple Pay & Google Pay</span>
                    <p className="text-muted-foreground mt-1 text-xs">
                      Hold customer phone or smartwatch near NFC reader.
                    </p>
                  </div>
                </TabsContent>
              </Tabs>
            </div>

            <DialogFooter className="gap-2 sm:gap-0">
              <Button variant="outline" type="button" onClick={() => onOpenChange(false)}>
                Cancel
              </Button>
              <Button type="button" disabled={method === "cash" && remainingDue > 0.01} onClick={handleProcessPayment}>
                Approve Payment (${total.toFixed(2)})
              </Button>
            </DialogFooter>
          </>
        ) : (
          <>
            <DialogHeader>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="size-5 text-emerald-500" />
                <DialogTitle>Transaction Approved</DialogTitle>
              </div>
              <DialogDescription>
                Ticket #{ticketId} • Paid via{" "}
                {method === "card" ? "Credit Card" : method === "cash" ? "Cash" : "Apple Pay"}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-3 rounded-lg border bg-muted/20 p-4 font-mono text-xs">
              <div className="border-b pb-2 text-center">
                <span className="font-bold text-sm tracking-wider text-foreground">AXPO COCKPIT POS</span>
                <p className="text-muted-foreground text-[11px]">Terminal #01 • Shift #104</p>
              </div>

              <div className="space-y-1.5 border-b pb-2">
                {items.map((item) => (
                  <div key={item.product.id} className="flex justify-between">
                    <span className="truncate pr-2">
                      {item.product.name} (x{item.quantity})
                    </span>
                    <span className="shrink-0 font-semibold">${(item.product.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-600">
                    <span>Discount</span>
                    <span>-${discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-muted-foreground">
                  <span>Sales Tax (8.25%)</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between border-t pt-1 font-bold text-sm text-foreground">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                {method === "cash" && (
                  <div className="flex justify-between text-muted-foreground text-xs pt-1">
                    <span>Change Returned</span>
                    <span>${changeDue.toFixed(2)}</span>
                  </div>
                )}
              </div>
            </div>

            <DialogFooter className="gap-2 sm:gap-0">
              <Button
                variant="outline"
                type="button"
                onClick={() => toast.info("Printing receipt to receipt printer...")}
              >
                <Printer data-icon="inline-start" />
                Print Receipt
              </Button>
              <Button type="button" onClick={handleFinish}>
                New Transaction
              </Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
