export type ProductCategory = "food" | "drink" | "fashion" | "tech" | "other";

export interface Product {
  id: string;
  name: string;
  price: number;
  category: ProductCategory;
  image?: string;
  description?: string;
}

export interface CatalogState {
  items: Product[];
  lastFetchedAt: number | null;
}
