import { useReducer, useMemo, useState, useEffect, useRef } from "react";
import { useQuery } from "react-query";
import { environment } from "../config/environment";
import { categoryService, productsService } from "../services";
import { ICategoryResponse, IProduct, IProductCategory } from "@/interfaces";
import reducer, { CatalogFilters } from "../context/reducers/filterReducer";
import {
  attachProductsToCategories,
  flattenCategoryProducts,
} from "../utils/categoryProducts";

const CATALOG_PRODUCTS_LIMIT = 500;

const EMPTY_PRODUCTS: IProduct[] = [];
const EMPTY_CATEGORIES: IProductCategory[] = [];
const EMPTY_CATEGORY_META = {
  total: 0,
  currentPage: 1,
  perPage: 20,
  next: 1,
} as const;

const initialState = {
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

interface useCategoryFilterOptions {
  page: number;
  perPage: number;
}

interface FilterState {
  filter_products: IProductCategory["products"][number][];
  all_products: IProductCategory["products"][number][];
  filters: CatalogFilters;
}

export const useCategoryFilter = ({
  page,
  perPage,
}: useCategoryFilterOptions) => {
  const company_id = environment.companyId;
  const [filteredProducts, dispatch] = useReducer(
    reducer,
    initialState as FilterState,
  );
  const [isSelected, setIsSelected] = useState<string>("");

  const {
    data: categoriesResponse,
    isLoading: isLoadingCategories,
    isError: isCategoriesError,
    refetch: refetchCategories,
  } = useQuery<ICategoryResponse>(
    ["productCategories", company_id, page, perPage],
    () => categoryService.getAll(company_id, { page, limit: perPage }),
    {
      select: ({ data, meta, message }) => ({ data, meta, message }),
      keepPreviousData: true,
      refetchOnMount: false,
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000,
      cacheTime: 30 * 60 * 1000,
    },
  );

  const {
    data: catalogProducts,
    isLoading: isLoadingProducts,
    isError: isProductsError,
    refetch: refetchProducts,
  } = useQuery<IProduct[]>(
    ["catalogProducts", company_id],
    async () => {
      const response = await productsService.getAll({
        page: 1,
        limit: CATALOG_PRODUCTS_LIMIT,
      });
      return response.data ?? [];
    },
    {
      refetchOnMount: false,
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000,
      cacheTime: 30 * 60 * 1000,
    },
  );

  const categoriesData = categoriesResponse?.data ?? EMPTY_CATEGORIES;
  const catalogProductsList = catalogProducts ?? EMPTY_PRODUCTS;
  const categoryMeta = categoriesResponse?.meta ?? EMPTY_CATEGORY_META;

  const productCategories = useMemo(
    () => attachProductsToCategories(categoriesData, catalogProductsList),
    [catalogProductsList, categoriesData],
  );

  const lastCatalogLoadKeyRef = useRef<string>("");

  useEffect(() => {
    const payload = flattenCategoryProducts(productCategories);
    const loadKey = payload.map((product) => product.product_id).join("|");

    if (loadKey === lastCatalogLoadKeyRef.current) {
      return;
    }

    lastCatalogLoadKeyRef.current = loadKey;
    dispatch({ type: "LOAD_FILTER_PRODUCTS", payload });
  }, [productCategories]);

  const isLoading = isLoadingCategories || isLoadingProducts;
  const isError = isCategoriesError || isProductsError;

  const refetch = async () => {
    await Promise.all([refetchCategories(), refetchProducts()]);
  };

  const setFilter = (filter: string) => {
    dispatch({ type: "SET_FILTER", payload: filter });
  };

  const updateFilterValue = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    dispatch({ type: "UPDATE_FILTERS_VALUE", payload: { name, value } });
  };

  const clearFilters = () => {
    dispatch({ type: "CLEAR_FILTERS" });
  };

  const applyPriceRange = (min: number, max: number) => {
    dispatch({ type: "APPLY_PRICE_RANGE", payload: { min, max } });
  };

  const setMinDiscountPercent = (percent: number) => {
    dispatch({ type: "SET_MIN_DISCOUNT_PERCENT", payload: percent });
  };

  useEffect(() => {
    dispatch({ type: "FILTER_PRODUCTS" });
  }, [
    filteredProducts.filters.price,
    filteredProducts.filters.rangeMin,
    filteredProducts.filters.minDiscountPercent,
    filteredProducts.filters.text,
  ]);

  const value = useMemo(
    () => ({
      productCategories,
      meta: categoryMeta,
      filteredProducts: filteredProducts.filter_products,
      filter: filteredProducts.filters.text,
      filters: filteredProducts.filters,
      setFilter,
      isSelected,
      setIsSelected,
      updateFilterValue,
      clearFilters,
      applyPriceRange,
      setMinDiscountPercent,
    }),
    [
      productCategories,
      categoryMeta,
      filteredProducts,
      isSelected,
    ]
  );

  return {
    value,
    isLoading,
    isError,
    refetch,
  };
};
