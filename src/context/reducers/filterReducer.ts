import { IProduct } from "../../interfaces";
import {
  getProductDiscountPercent,
  getProductFinalPrice,
} from "../../utils/productPrice";

export interface CatalogFilters {
  text: string;
  maxPrice: number;
  price: number;
  minPrice: number;
  rangeMin: number;
  minDiscountPercent: number;
}

interface FilterState {
  filter_products: IProduct[];
  all_products: IProduct[];
  filters: CatalogFilters;
}

type FilterAction =
  | { type: "LOAD_FILTER_PRODUCTS"; payload: IProduct[] }
  | { type: "UPDATE_FILTERS_VALUE"; payload: { name: string; value: string } }
  | { type: "SET_FILTER"; payload: string }
  | { type: "APPLY_PRICE_RANGE"; payload: { min: number; max: number } }
  | { type: "SET_MIN_DISCOUNT_PERCENT"; payload: number }
  | { type: "FILTER_PRODUCTS" }
  | { type: "CLEAR_FILTERS" };

const getValidProducts = (products: IProduct[]): IProduct[] =>
  products.filter((product): product is IProduct => product != null);

const getCatalogPriceBounds = (products: IProduct[]) => {
  const prices = getValidProducts(products).map(
    (product) => product.price ?? 0,
  );

  if (prices.length === 0) {
    return { minPrice: 0, maxPrice: 0 };
  }

  return {
    minPrice: Math.min(...prices),
    maxPrice: Math.max(...prices),
  };
};

const matchesCatalogFilters = (
  product: IProduct,
  filters: CatalogFilters,
): boolean => {
  const finalPrice = getProductFinalPrice(product);
  if (finalPrice < filters.rangeMin || finalPrice > filters.price) {
    return false;
  }

  if (filters.minDiscountPercent > 0) {
    if (getProductDiscountPercent(product) < filters.minDiscountPercent) {
      return false;
    }
  }

  return true;
};

const filterReducer = (state: FilterState, action: FilterAction): FilterState => {
  switch (action.type) {
    case "LOAD_FILTER_PRODUCTS": {
      const allProducts = getValidProducts(action.payload);
      const { minPrice, maxPrice } = getCatalogPriceBounds(allProducts);

      return {
        ...state,
        filter_products: [...allProducts],
        all_products: [...allProducts],
        filters: {
          ...state.filters,
          maxPrice,
          price: maxPrice,
          minPrice,
          rangeMin: minPrice,
        },
      };
    }

    case "APPLY_PRICE_RANGE": {
      const catalogMin = state.filters.minPrice;
      const catalogMax = state.filters.maxPrice;
      const nextMin = Math.max(catalogMin, Math.min(action.payload.min, catalogMax));
      const nextMax = Math.min(catalogMax, Math.max(action.payload.max, catalogMin));

      return {
        ...state,
        filters: {
          ...state.filters,
          rangeMin: Math.min(nextMin, nextMax),
          price: Math.max(nextMin, nextMax),
        },
      };
    }

    case "SET_MIN_DISCOUNT_PERCENT": {
      const current = state.filters.minDiscountPercent;
      const next =
        current === action.payload && action.payload > 0 ? 0 : action.payload;

      return {
        ...state,
        filters: {
          ...state.filters,
          minDiscountPercent: next,
        },
      };
    }

    case "UPDATE_FILTERS_VALUE":
      const { name, value } = action.payload;
      const numericValue = Number(value);

      return {
        ...state,
        filters: {
          ...state.filters,
          [name]: Number.isNaN(numericValue) ? state.filters.price : numericValue,
        },
      };

    case "SET_FILTER":
      return {
        ...state,
        filters: {
          ...state.filters,
          text: action.payload.toLowerCase(),
        },
      };

    case "FILTER_PRODUCTS": {
      const { all_products, filters } = state;
      let tempFilterProduct = [...all_products];

      if (filters.text) {
        tempFilterProduct = tempFilterProduct.filter((product) =>
          product.title?.toLowerCase().includes(filters.text),
        );
      }

      tempFilterProduct = tempFilterProduct.filter((product) =>
        matchesCatalogFilters(product, filters),
      );

      return {
        ...state,
        filter_products: tempFilterProduct,
      };
    }

    case "CLEAR_FILTERS": {
      const { maxPrice: prodMaxPrice } = getCatalogPriceBounds(state.all_products);

      return {
        ...state,
        filters: {
          ...state.filters,
          text: "",
          minPrice: state.filters.minPrice,
          maxPrice: prodMaxPrice,
          price: prodMaxPrice,
          rangeMin: state.filters.minPrice,
          minDiscountPercent: 0,
        },
      };
    }

    default:
      return state;
  }
};

export default filterReducer;
