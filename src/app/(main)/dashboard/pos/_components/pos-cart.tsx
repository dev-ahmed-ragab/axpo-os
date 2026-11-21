"use client";

import * as React from "react";

import { CreditCard, Minus, PauseCircle, Percent, Plus, ShoppingBag, Trash2, User } from "lucide-react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Separator } from "@/components/ui/separator";

import type { PosCartState } from "./use-pos-cart";

interface PosCartProps {
  cart: PosCartState;
  onOpenCheckout: () => void;
}

const customerOptions = [
  "Walk-in Customer",
  "VIP Corporate - Sarah J.",
  "Member #402 - Alex H.",
  "Contractor - Liam G.",
];

export function PosCart({ cart, onOpenCheckout }: PosCartProps) {
  const {
    items,
    customer,
    setCustomer,
    discountPercentage,
    setDiscountPercentage,
    updateQuantity,
    removeItem,
    clearCart,
    itemCount,
    subtotal,
    discountAmount,
    taxAmount,
    grandTotal,
  } = cart;

  function handleHoldOrder() {
    if (items.length === 0) return;
    toast.info("Order parked to Active Registers", {
      description: `${itemCount} items held for ${customer}`,
    });
    clearCart();
  }

  return (
    <Card className="flex h-full flex-col">
      <CardHeader className="pb-3 border-b">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="h-8 gap-1.5 text-xs">
                  <User className="size-3.5 text-muted-foreground" />
                  <span className="max-w-[130px] truncate">{customer}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-52">
                {customerOptions.map((opt) => (
                  <DropdownMenuItem key={opt} onClick={() => setCustomer(opt)}>
                    {opt}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Badge variant="secondary" className="h-6 px-1.5 text-xs font-mono">
              {itemCount} {itemCount === 1 ? "item" : "items"}
            </Badge>
          </div>

          {items.length > 0 && (
            <Button
              variant="ghost"
              size="icon-xs"
              className="text-muted-foreground hover:text-destructive"
              onClick={clearCart}
              title="Clear register cart"
            >
              <Trash2 className="size-4" />
            </Button>
          )}
        </div>
      </CardHeader>

      <CardContent className="flex-1 overflow-y-auto p-3">
        {items.length === 0 ? (
          <div className="flex h-64 flex-col items-center justify-center text-center text-muted-foreground">
            <div className="bg-muted flex size-12 items-center justify-center rounded-full border">
              <ShoppingBag className="size-6 stroke-1 text-muted-foreground" />
            </div>
            <p className="mt-3 text-sm font-medium text-foreground">Current Cart is Empty</p>
            <p className="mt-1 max-w-[200px] text-xs">
              Tap any product on the left catalog to start building the register order.
            </p>
          </div>
        ) : (
          <div className="flex flex-col divide-y divide-border/60">
            {items.map(({ product, quantity }) => (
              <div key={product.id} className="flex items-center justify-between py-2.5 first:pt-1 last:pb-1">
                <div className="min-w-0 flex-1 pr-2">
                  <h5 className="truncate text-xs font-medium text-foreground">{product.name}</h5>
                  <p className="text-[11px] text-muted-foreground font-mono">${product.price.toFixed(2)} each</p>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex items-center rounded-md border bg-muted/30">
                    <button
                      type="button"
                      onClick={() => updateQuantity(product.id, quantity - 1)}
                      className="flex size-6 items-center justify-center text-muted-foreground hover:text-foreground"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="size-3" />
                    </button>
                    <span className="w-6 text-center font-mono text-xs font-semibold">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(product.id, quantity + 1)}
                      className="flex size-6 items-center justify-center text-muted-foreground hover:text-foreground"
                      aria-label="Increase quantity"
                    >
                      <Plus className="size-3" />
                    </button>
                  </div>

                  <span className="w-14 text-right font-mono text-xs font-semibold tabular-nums text-foreground">
                    ${(product.price * quantity).toFixed(2)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>

      <CardFooter className="flex-col gap-3 border-t p-3 pt-3 bg-muted/10">
        <div className="w-full space-y-1.5 text-xs">
          <div className="flex justify-between text-muted-foreground">
            <span>Subtotal</span>
            <span className="font-mono tabular-nums text-foreground">${subtotal.toFixed(2)}</span>
          </div>

          <div className="flex items-center justify-between text-muted-foreground">
            <div className="flex items-center gap-1">
              <span>Discount</span>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon-xs" className="h-5 px-1 text-[10px]">
                    <Percent className="size-2.5 mr-0.5" />
                    {discountPercentage}%
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-32">
                  {[0, 5, 10, 15, 20].map((pct) => (
                    <DropdownMenuItem key={pct} onClick={() => setDiscountPercentage(pct)}>
                      {pct}% Off
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            <span className="font-mono tabular-nums text-emerald-600">
              {discountAmount > 0 ? `-$${discountAmount.toFixed(2)}` : "$0.00"}
            </span>
          </div>

          <div className="flex justify-between text-muted-foreground">
            <span>Sales Tax (8.25%)</span>
            <span className="font-mono tabular-nums text-foreground">${taxAmount.toFixed(2)}</span>
          </div>

          <Separator className="my-1" />

          <div className="flex items-center justify-between text-sm font-semibold text-foreground">
            <span>Grand Total</span>
            <span className="font-mono text-lg font-bold tabular-nums text-primary">${grandTotal.toFixed(2)}</span>
          </div>
        </div>

        <div className="grid w-full grid-cols-2 gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={items.length === 0}
            onClick={handleHoldOrder}
            className="w-full text-xs"
          >
            <PauseCircle data-icon="inline-start" />
            Park Order
          </Button>
          <Button
            type="button"
            size="sm"
            disabled={items.length === 0}
            onClick={onOpenCheckout}
            className="w-full text-xs font-semibold"
          >
            <CreditCard data-icon="inline-start" />
            Pay ${grandTotal.toFixed(2)}
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
