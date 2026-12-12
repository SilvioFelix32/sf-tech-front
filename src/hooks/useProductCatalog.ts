import { useContext, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/router";
import { CategoriesContext, ProductFilterContext } from "../context";
import { useFavorite } from "./useFavorite";
import { IProduct } from "../interfaces";
import {
  getProductDiscountPercent,
  getProductFinalPrice,
} from "../utils/productPrice";

interface UseProductCatalogOptions {
  isSelected?: string;
  productsPerPage?: number;
}

interface UseProductCatalogResult {
  filteredProducts: IProduct[];
  hasMore: boolean;
  loadMoreRef: React.RefObject<HTMLDivElement | null>;
  isFavorite: (productId: string) => boolean;
  toggleFavorite: (product: IProduct) => void;
  navigateToDetails: (productId: string) => void;
}

export const useProductCatalog = ({
  isSelected,
  productsPerPage = 12,
}: UseProductCatalogOptions): UseProductCatalogResult => {
  const router = useRouter();
  const {
    filters: { price, rangeMin, minDiscountPercent },
    productCategories,
  } = useContext(CategoriesContext);
  const { filteredProduct } = useContext(ProductFilterContext);
  const { favoriteItems, removeItemFromFavorites, handleAddToFavorites } =
    useFavorite();

  const [currentPage, setCurrentPage] = useState(1);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const loadMoreRef = useRef<HTMLDivElement | null>(null);

  const products = useMemo(
    () =>
      productCategories?.reduce<IProduct[]>((accumulator, category) => {
        if (isSelected && category.category_id !== isSelected) {
          return accumulator;
        }

        return [...accumulator, ...(category.products ?? [])];
      }, []),
    [isSelected, productCategories],
  );

  const baseFilteredProducts = useMemo(
    () =>
      products
        ?.filter((product) => {
          const finalPrice = getProductFinalPrice(product);
          if (finalPrice < rangeMin || finalPrice > price) {
            return false;
          }
          if (minDiscountPercent > 0) {
            if (getProductDiscountPercent(product) < minDiscountPercent) {
              return false;
            }
          }
          return true;
        })
        .filter((product) => {
          if (filteredProduct?.length === 0) {
            return true;
          }
          return filteredProduct?.includes(product.title);
        }) || [],
    [filteredProduct, minDiscountPercent, price, products, rangeMin],
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [price, rangeMin, minDiscountPercent, isSelected, filteredProduct]);

  const filteredProducts = useMemo(
    () => baseFilteredProducts.slice(0, currentPage * productsPerPage),
    [baseFilteredProducts, currentPage, productsPerPage],
  );

  const hasMore = filteredProducts.length < baseFilteredProducts.length;

  useEffect(() => {
    if (!hasMore) return;

    if (observerRef.current) {
      observerRef.current.disconnect();
    }

    observerRef.current = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;

        if (entry.isIntersecting) {
          setCurrentPage((previousPage) => previousPage + 1);
        }
      },
      {
        rootMargin: "200px",
      },
    );

    if (loadMoreRef.current) {
      observerRef.current.observe(loadMoreRef.current);
    }

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [hasMore]);

  const isFavorite = (productId: string): boolean =>
    favoriteItems.some((favoriteItem) => favoriteItem.product_id === productId);

  const toggleFavorite = (product: IProduct): void => {
    if (isFavorite(product.product_id)) {
      removeItemFromFavorites(product.product_id);
      return;
    }
    handleAddToFavorites(product);
  };

  const navigateToDetails = (productId: string): void => {
    router.push(`/product/${productId}`);
  };

  return {
    filteredProducts,
    hasMore,
    loadMoreRef,
    isFavorite,
    toggleFavorite,
    navigateToDetails,
  };
};
