import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { CartItem } from "../cart/cartSlice";

export type OrderStatus = "PAID" | "FAILED" | "PENDING" | "SHIPPED";

export type OrderItem = {
  productId: string;
  name: string;
  price: number;
  image: string; // ✅ snapshot juga
  qty: number;
};

export type Order = {
  id: string;
  userId: string;
  items: OrderItem[];
  subtotal: number;
  fee: number;
  total: number;
  status: OrderStatus;
  createdAt: string; // ISO
  paymentMethod?: string;
};

export type OrdersState = {
  items: Order[];
};

const initialState: OrdersState = {
  items: [],
};

const DUMMY_IMAGE = "https://picsum.photos/seed/product/600/600";

function mapCartToOrderItems(cartItems: CartItem[]): OrderItem[] {
  return cartItems.map((c) => ({
    productId: c.productId,
    name: c.name,
    price: c.price,
    image: c.image || DUMMY_IMAGE, // ✅ FIX HERE
    qty: c.qty,
  }));
}

const ordersSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {
    createOrder: (
      state,
      action: PayloadAction<{
        userId: string;
        cartItems: CartItem[];
        subtotal: number;
        fee: number;
        total: number;
        status: OrderStatus;
        paymentMethod?: string;
        id?: string; // ✅ optional kalau lo mau supply dari luar
      }>,
    ) => {
      const now = new Date().toISOString();

      const newOrder: Order = {
        id: action.payload.id ?? `ord-${Date.now()}`, // ✅ pakai payload kalau ada
        userId: action.payload.userId,
        items: mapCartToOrderItems(action.payload.cartItems),
        subtotal: action.payload.subtotal,
        fee: action.payload.fee,
        total: action.payload.total,
        status: action.payload.status,
        createdAt: now,
        paymentMethod: action.payload.paymentMethod,
      };

      state.items.unshift(newOrder);
    },

    setOrderStatus: (
      state,
      action: PayloadAction<{ orderId: string; status: OrderStatus }>,
    ) => {
      const order = state.items.find((o) => o.id === action.payload.orderId);
      if (!order) return;
      order.status = action.payload.status;
    },

    clearOrders: (state) => {
      state.items = [];
    },
  },
});

export const { createOrder, setOrderStatus, clearOrders } = ordersSlice.actions;
export default ordersSlice.reducer;
