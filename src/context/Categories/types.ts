import { ReactNode } from "react";
import { IProductCategory, IProduct } from "../../interfaces";
import type { CatalogFilters } from "../reducers/filterReducer";

export interface ProductFilterContextData {
  productCategories: IProductCategory[];
  filteredProducts: IProduct[];
  filter: string;
  filters: CatalogFilters;
  setFilter: (filter: string) => void;
  isSelected: string;
  setIsSelected: (iSelected: string) => void;
  updateFilterValue: (event: React.ChangeEvent<HTMLInputElement>) => void;
  clearFilters: () => void;
  applyPriceRange: (min: number, max: number) => void;
  setMinDiscountPercent: (percent: number) => void;
}

export interface ProductProviderProps {
  children: ReactNode;
  page?: number;
  perPage?: number;
}
