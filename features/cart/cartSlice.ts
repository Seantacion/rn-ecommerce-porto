import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "../../store/store";

export type CartItem = {
  productId: string;
  name: string;
  price: number;
  image?: string;
  qty: number;
};

export type CartState = {
  items: CartItem[];
};

const initialState: CartState = {
  items: [],
};

const DUMMY_IMAGE = "https://picsum.photos/seed/product/600/600";

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (
      state,
      action: PayloadAction<Omit<CartItem, "qty"> & { qty?: number }>,
    ) => {
      const { productId, name, price, image, qty } = action.payload;
      const existing = state.items.find((i) => i.productId === productId);

      if (existing) {
        existing.qty += qty ?? 1;
      } else {
        state.items.push({
          productId,
          name,
          price,
          image: image || DUMMY_IMAGE,
          qty: qty ?? 1,
        });
      }
    },

    removeFromCart: (state, action: PayloadAction<{ productId: string }>) => {
      state.items = state.items.filter(
        (i) => i.productId !== action.payload.productId,
      );
    },

    changeQty: (
      state,
      action: PayloadAction<{ productId: string; qty: number }>,
    ) => {
      const item = state.items.find(
        (i) => i.productId === action.payload.productId,
      );
      if (!item) return;

      // qty minimal 1
      item.qty = Math.max(1, action.payload.qty);
    },

    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const { addToCart, removeFromCart, changeQty, clearCart } =
  cartSlice.actions;
export default cartSlice.reducer;

/** ✅ Selectors (best practice: hitung totals gak ditaruh di UI) */
export const selectCartItems = (state: RootState) => state.cart.items;

export const selectCartSubtotal = (state: RootState) =>
  state.cart.items.reduce(
    (sum: any, item: any) => sum + item.price * item.qty,
    0,
  );

export const selectDummyFee = (state: RootState) => {
  // contoh fee: 2% subtotal minimal 3000, maksimal 20000
  const subtotal = selectCartSubtotal(state);
  const fee = Math.round(subtotal * 0.02);
  return Math.min(20000, Math.max(3000, fee));
};

export const selectCartTotal = (state: RootState) =>
  selectCartSubtotal(state) + selectDummyFee(state);
