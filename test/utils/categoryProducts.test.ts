import { describe, expect, it } from "vitest";
import {
  attachProductsToCategories,
  flattenCategoryProducts,
} from "../../src/utils/categoryProducts";
import { IProduct, IProductCategory } from "@/interfaces";

const category: IProductCategory = {
  category_id: "cat-1",
  company_id: "company-1",
  title: "NOTEBOOK",
};

const product: IProduct = {
  product_id: "prod-1",
  category_id: "cat-1",
  title: "Notebook X",
  price: 1000,
};

describe("categoryProducts utils", () => {
  it("uses nested products when the API returns them", () => {
    const categories = attachProductsToCategories(
      [{ ...category, products: [product] }],
      [],
    );

    expect(flattenCategoryProducts(categories)).toEqual([product]);
  });

  it("merges products from /products when categories omit nested products", () => {
    const categories = attachProductsToCategories([category], [product]);

    expect(categories[0].products).toEqual([product]);
    expect(flattenCategoryProducts(categories)).toEqual([product]);
  });
});