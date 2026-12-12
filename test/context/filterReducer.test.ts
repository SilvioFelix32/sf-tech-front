import { describe, expect, it } from "vitest";
import filterReducer from "../../src/context/reducers/filterReducer";
import { IProduct } from "@/interfaces";

const baseState = {
  filter_products: [],
  all_products: [],
  filters: {
    text: "",
    maxPrice: 0,
    price: 0,
    minPrice: 0,
    rangeMin: 0,
    minDiscountPercent: 0,
  },
};

describe("filterReducer", () => {
  it("LOAD_FILTER_PRODUCTS does not throw when payload has holes (missing nested products)", () => {
    const nextState = filterReducer(baseState, {
      type: "LOAD_FILTER_PRODUCTS",
      payload: [undefined as unknown as IProduct],
    });

    expect(nextState.all_products).toEqual([]);
    expect(nextState.filters.maxPrice).toBe(0);
    expect(nextState.filters.minPrice).toBe(0);
  });

  it("LOAD_FILTER_PRODUCTS computes price bounds from valid products", () => {
    const products: IProduct[] = [
      { product_id: "1", category_id: "c1", price: 500 },
      { product_id: "2", category_id: "c1", price: 1500 },
    ];

    const nextState = filterReducer(baseState, {
      type: "LOAD_FILTER_PRODUCTS",
      payload: products,
    });

    expect(nextState.filters.minPrice).toBe(500);
    expect(nextState.filters.maxPrice).toBe(1500);
    expect(nextState.filters.price).toBe(1500);
  });
});