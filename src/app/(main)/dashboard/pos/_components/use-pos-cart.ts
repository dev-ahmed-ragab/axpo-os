"use client";

import * as React from "react";

import type { PosProduct } from "./pos-data";

export interface CartItem {
  product: PosProduct;
  quantity: number;
}

export function usePosCart() {
  const [items, setItems] = React.useState<CartItem[]>([]);
  const [customer, setCustomer] = React.useState("Walk-in Customer");
  const [discountPercentage, setDiscountPercentage] = React.useState(0);
  const taxRate = 0.0825; // 8.25% standard sales tax

  const addItem = React.useCallback((product: PosProduct) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) => (item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item));
      }
      return [...prev, { product, quantity: 1 }];
    });
  }, []);

  const updateQuantity = React.useCallback((productId: string, quantity: number) => {
    setItems((prev) => {
      if (quantity <= 0) {
        return prev.filter((item) => item.product.id !== productId);
      }
      return prev.map((item) => (item.product.id === productId ? { ...item, quantity } : item));
    });
  }, []);

  const removeItem = React.useCallback((productId: string) => {
    setItems((prev) => prev.filter((item) => item.product.id !== productId));
  }, []);

  const clearCart = React.useCallback(() => {
    setItems([]);
    setDiscountPercentage(0);
    setCustomer("Walk-in Customer");
  }, []);

  const itemCount = React.useMemo(() => {
    return items.reduce((total, item) => total + item.quantity, 0);
  }, [items]);

  const subtotal = React.useMemo(() => {
    return items.reduce((total, item) => total + item.product.price * item.quantity, 0);
  }, [items]);

  const discountAmount = React.useMemo(() => {
    return (subtotal * discountPercentage) / 100;
  }, [subtotal, discountPercentage]);

  const taxableAmount = Math.max(0, subtotal - discountAmount);
  const taxAmount = taxableAmount * taxRate;
  const grandTotal = taxableAmount + taxAmount;

  return {
    items,
    customer,
    setCustomer,
    discountPercentage,
    setDiscountPercentage,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    itemCount,
    subtotal,
    discountAmount,
    taxRate,
    taxAmount,
    grandTotal,
  };
}

export type PosCartState = ReturnType<typeof usePosCart>;
