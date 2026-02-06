import { RootState } from "../../store/store";

export const selectCatalogItems = (state: RootState) => state.catalog.items;

export const selectCatalogByCategory =
  (category: string) => (state: RootState) =>
    state.catalog.items.filter((p) => p.category === category);
