"use client";

import * as React from "react";

import { PosCart } from "./pos-cart";
import { PosPaymentModal } from "./pos-payment-modal";
import { PosProductCatalog } from "./pos-product-catalog";
import { usePosCart } from "./use-pos-cart";

export function PosTerminal() {
  const cart = usePosCart();
  const [isCheckoutOpen, setIsCheckoutOpen] = React.useState(false);

  return (
    <div className="grid grid-cols-1 gap-4 xl:grid-cols-12 md:gap-6">
      <div className="xl:col-span-8">
        <PosProductCatalog onSelectProduct={cart.addItem} />
      </div>

      <div className="xl:col-span-4">
        <PosCart cart={cart} onOpenCheckout={() => setIsCheckoutOpen(true)} />
      </div>

      <PosPaymentModal
        open={isCheckoutOpen}
        onOpenChange={setIsCheckoutOpen}
        total={cart.grandTotal}
        subtotal={cart.subtotal}
        tax={cart.taxAmount}
        discount={cart.discountAmount}
        itemCount={cart.itemCount}
        customer={cart.customer}
        items={cart.items}
        onPaymentSuccess={cart.clearCart}
      />
    </div>
  );
}
