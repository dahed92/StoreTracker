import { createSelector } from "@reduxjs/toolkit";
import type { CartItem, CartState } from "./types";

export const selectCartItems = (state: { cart: CartState }): CartItem[] =>
  state.cart.items;

export const selectCartTotal = createSelector([selectCartItems], (items) => {
  const totalInCents = items.reduce(
    (sum, item) => sum + Math.round(item.price * 100) * item.quantity,
    0,
  );
  return totalInCents / 100;
});
