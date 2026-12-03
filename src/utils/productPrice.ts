import { IProduct } from "../interfaces";

export const getProductFinalPrice = (product: IProduct): number =>
  (product.price ?? 0) - (product.discount ?? 0);

export const getProductDiscountPercent = (product: IProduct): number => {
  const price = product.price ?? 0;
  if (price <= 0) return 0;
  return ((product.discount ?? 0) / price) * 100;
};

export const parsePriceInput = (value: string): number => {
  const trimmed = value.trim();
  if (!trimmed) return Number.NaN;
  const normalized = trimmed.replace(/\./g, "").replace(",", ".");
  return Number.parseFloat(normalized);
};