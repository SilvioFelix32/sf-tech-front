import { IProduct, IProductCategory } from "@/interfaces";

export const attachProductsToCategories = (
  categories: IProductCategory[],
  fallbackProducts: IProduct[],
): IProductCategory[] =>
  categories.map((category) => {
    const nested = category.products ?? [];

    if (nested.length > 0) {
      return { ...category, products: nested };
    }

    return {
      ...category,
      products: fallbackProducts.filter(
        (product) => product.category_id === category.category_id,
      ),
    };
  });

export const flattenCategoryProducts = (
  categories: IProductCategory[],
): IProduct[] =>
  categories.flatMap((category) => category.products ?? []);