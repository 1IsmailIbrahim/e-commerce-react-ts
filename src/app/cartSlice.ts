import { PayloadAction, createSlice } from "@reduxjs/toolkit";
import { ICartItem } from "@/interfaces";

interface CartState {
  items: ICartItem[];
}

const initialState: CartState = { items: [] };

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem: (state, { payload }: PayloadAction<Omit<ICartItem, "quantity"> & { quantity?: number }>) => {
      const qty = payload.quantity ?? 1;
      const line = state.items.find((i) => i.id === payload.id);
      if (line) line.quantity = Math.min(line.quantity + qty, payload.stock || Infinity);
      else state.items.push({ ...payload, quantity: Math.min(qty, payload.stock || Infinity) });
    },
    setQuantity: (state, { payload }: PayloadAction<{ id: number; quantity: number }>) => {
      const line = state.items.find((i) => i.id === payload.id);
      if (!line) return;
      if (payload.quantity <= 0) state.items = state.items.filter((i) => i.id !== payload.id);
      else line.quantity = Math.min(payload.quantity, line.stock || Infinity);
    },
    removeItem: (state, { payload }: PayloadAction<number>) => {
      state.items = state.items.filter((i) => i.id !== payload);
    },
    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const { addItem, setQuantity, removeItem, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
