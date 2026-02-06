import { PRODUCTS } from "@/constants/product";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// ✅ Product type FINAL (jelas & stabil)
export type Product = {
  id: string;
  name: string;
  price: number;
  image: string; // ✅ selalu string
  description?: string;
  category?: string;
};

// ✅ Dummy image global
const DUMMY_IMAGE = "https://picsum.photos/seed/product/600/600";

// ✅ Seed: ambil PRODUCTS, normalisasi jadi Product[]
const seededProducts: Product[] = (PRODUCTS as any[]).map((p) => ({
  id: String(p.id),
  name: String(p.name ?? ""),
  price: Number(p.price ?? 0),
  image: String(p.image ?? DUMMY_IMAGE),
  description: p.description ? String(p.description) : undefined,
  category: p.category ? String(p.category) : undefined,
}));

type CatalogState = {
  items: Product[];
};

const initialState: CatalogState = {
  items: seededProducts,
};

const catalogSlice = createSlice({
  name: "catalog",
  initialState,
  reducers: {
    addProduct(
      state,
      action: PayloadAction<Omit<Product, "image"> & { image?: string }>,
    ) {
      state.items.push({
        ...action.payload,
        image: action.payload.image?.trim() || DUMMY_IMAGE, // ✅ normalized
      });
    },

    updateProduct(
      state,
      action: PayloadAction<Partial<Product> & { id: string }>,
    ) {
      const idx = state.items.findIndex((p) => p.id === action.payload.id);
      if (idx !== -1) {
        const current = state.items[idx];
        state.items[idx] = {
          ...current,
          ...action.payload,
          image: (action.payload.image ?? current.image).trim?.()
            ? (action.payload.image ?? current.image).trim()
            : current.image || DUMMY_IMAGE,
        };
      }
    },

    deleteProduct(state, action: PayloadAction<string>) {
      state.items = state.items.filter((p) => p.id !== action.payload);
    },

    resetCatalog(state) {
      state.items = seededProducts;
    },
  },
});

export const { addProduct, updateProduct, deleteProduct, resetCatalog } =
  catalogSlice.actions;

export default catalogSlice.reducer;
