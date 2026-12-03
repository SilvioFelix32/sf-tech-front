import { describe, expect, it } from "vitest";
import {
  getProductDiscountPercent,
  getProductFinalPrice,
  parsePriceInput,
} from "../../src/utils/productPrice";

describe("productPrice utils", () => {
  it("calculates final price from price and discount", () => {
    expect(getProductFinalPrice({ product_id: "1", category_id: "c", price: 100, discount: 10 })).toBe(90);
  });

  it("calculates discount percentage", () => {
    expect(
      getProductDiscountPercent({
        product_id: "1",
        category_id: "c",
        price: 200,
        discount: 50,
      }),
    ).toBe(25);
  });

  it("parses Brazilian price input", () => {
    expect(parsePriceInput("1.234,56")).toBe(1234.56);
    expect(parsePriceInput("99,9")).toBe(99.9);
  });
});