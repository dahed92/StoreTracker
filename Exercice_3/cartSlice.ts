import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type {
  AddCartItemPayload,
  CartState,
  UpdateCartQuantityPayload,
} from "./types";

const initialState: CartState = {
  items: [],
};

function canAdd(price: number, quantity: number): boolean {
  return Number.isFinite(price) && price >= 0 && Number.isFinite(quantity) && quantity > 0;
}

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem(state, action: PayloadAction<AddCartItemPayload>) {
      const { id, name, price, quantity = 1 } = action.payload;
      if (!id || !canAdd(price, quantity)) return;

      const existing = state.items.find((item) => item.id === id);
      if (existing) {
        existing.quantity += quantity;
        return;
      }

      state.items.push({ id, name, price, quantity });
    },
    removeItem(state, action: PayloadAction<string>) {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    updateQuantity(state, action: PayloadAction<UpdateCartQuantityPayload>) {
      const { id, quantity } = action.payload;
      const index = state.items.findIndex((item) => item.id === id);
      if (index === -1) return;

      if (!Number.isFinite(quantity) || quantity <= 0) {
        state.items.splice(index, 1);
        return;
      }

      state.items[index].quantity = quantity;
    },
    clearCart(state) {
      state.items = [];
    },
  },
});

export const { addItem, clearCart, removeItem, updateQuantity } =
  cartSlice.actions;

export const cartReducer = cartSlice.reducer;
