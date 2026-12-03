import { useReducer, useMemo, useState, useEffect } from "react";
import { useQuery } from "react-query";
import { environment } from "../config/environment";
import { categoryService } from "../services";
import { ICategoryResponse, IProductCategory } from "@/interfaces";
import reducer, { CatalogFilters } from "../context/reducers/filterReducer";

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
    data: categoriesResponse = {
      data: [],
      meta: { total: 0, currentPage: 1, perPage: 20, next: 1 },
      message: "",
    },
    isLoading,
    isError,
    refetch,
  } = useQuery<ICategoryResponse>(
    ["productCategories", company_id, page, perPage],
    () => categoryService.getAll(company_id, { page, limit: perPage }),
    {
      select: ({ data, meta, message }) => ({ data, meta, message }),
      keepPreviousData: true,
      refetchOnMount: false,
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000, // 5 minutos
      cacheTime: 30 * 60 * 1000, // 30 minutos
      onSuccess: (response) => {
        const allProducts = response.data.flatMap(
          (category: IProductCategory) => category.products
        );
        dispatch({ type: "LOAD_FILTER_PRODUCTS", payload: allProducts });
      },
    }
  );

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
      productCategories: categoriesResponse.data,
      meta: categoriesResponse.meta,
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
      categoriesResponse.data,
      categoriesResponse.meta,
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
