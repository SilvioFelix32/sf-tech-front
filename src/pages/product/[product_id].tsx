import { CSSProperties, useEffect, useMemo, useState } from "react";
import { useFavorite } from "../../hooks/useFavorite";
import dynamic from "next/dynamic";
const MoonLoader = dynamic(() => import("react-spinners").then(m => m.MoonLoader), { ssr: false });
import { useRouter } from "next/router";
import { NavHeader, Header, Footer } from "../../components";
import {
  ProductBreadcrumb,
  ProductImageGallery,
  ProductHeaderComponent,
  ProductPurchaseAside,
  ProductTabs,
  RelatedProducts,
  ProductStickyCta,
} from "../../components/Product";
import { useMinWidth } from "../../hooks/useMinWidth";
import { breakpointValues } from "../../styles/themes/breakpoints";
import { useQuery } from "react-query";
import { categoryService, productsService } from "../../services";
import { IProductCategory } from "../../interfaces";
import {
  ProductPageTheme,
  Container,
  ProductHeroPanel,
  ProductSection,
  ProductDetailsColumn,
  ProductDetailsPanel,
  Description,
} from "../../styles/pages/product";
import { mockReviews, mockRating, mockReviewsCount } from "../../utils/mockData";

const override: CSSProperties = {
  display: "block",
  margin: "0 auto",
};

export default function Product() {
  const router = useRouter();
  const { product_id } = router.query;
  const { favoriteItems, handleAddToFavorites, removeItemFromFavorites } = useFavorite();
  const [isFavorite, setIsFavorite] = useState(false);
  const isDesktopLayout = useMinWidth(breakpointValues.lg);

  const { data: product, isLoading: isProductLoading } = useQuery(
    ["product", product_id],
    () => productsService.getById(String(product_id)),
    {
      enabled: !!product_id,
      onSuccess: (data) => {
        const favorite = favoriteItems.find(
          (item) => item.product_id === data.product_id
        );
        setIsFavorite(!!favorite);
      },
    }
  );

  const category_id = product?.category_id;

  const { data: category } = useQuery<IProductCategory, Error>(
    ["category", category_id],
    () => categoryService.getById(category_id),
    {
      enabled: !!category_id,
    }
  );

  const { data: catalogProducts } = useQuery(
    ["products", "related", product_id],
    () => productsService.getAll({ page: 1, limit: 24 }),
    {
      enabled: !!product_id,
      staleTime: 5 * 60 * 1000,
    }
  );

  const relatedProducts = useMemo(() => {
    if (!catalogProducts?.data || !product) return [];
    return catalogProducts.data
      .filter((item) => item.product_id !== product.product_id)
      .slice(0, 5);
  }, [catalogProducts?.data, product]);

  useEffect(() => {
    if (product) {
      const favorite = favoriteItems.find(
        (item) => item.product_id === product.product_id
      );
      setIsFavorite(!!favorite);
    }
  }, [favoriteItems, product]);

  const productImages = product?.urlBanner
    ? [product.urlBanner, product.urlBanner, product.urlBanner]
    : ["https://i.imgur.com/2HFGvvT.png"];

  const discountPercentage =
    product && product.price && product.discount
      ? Math.round((product.discount / product.price) * 100)
      : 0;

  const finalPrice = product
    ? (product.price || 0) - (product.discount || 0)
    : 0;

  const handleToggleFavorite = () => {
    if (!product) return;
    if (isFavorite) {
      removeItemFromFavorites(product.product_id);
    } else {
      handleAddToFavorites(product);
    }
    setIsFavorite(!isFavorite);
  };

  if (isProductLoading)
    return (
      <div
        className="sweet-loading"
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          width: "100%",
          height: "100vh",
          maxWidth: "100%",
        }}
      >
        <MoonLoader
          size={150}
          color="#1A615A"
          loading={true}
          cssOverride={override}
          speedMultiplier={0.5}
        />
      </div>
    );

  if (!product) return null;

  return (
    <ProductPageTheme height="auto">
      <NavHeader />
      <Header
        showSignInButton={true}
        showCartButton={true}
        showFavoritesButton={true}
        showAdminButton={true}
        showSearchBar={false}
      />
      <Container>
        <ProductBreadcrumb
          categoryName={category?.title}
          productName={product.title || ""}
        />

        <ProductHeroPanel>
          <ProductSection>
            <ProductImageGallery
              images={productImages}
              productTitle={product.title || ""}
              discountPercentage={discountPercentage}
            />

            <ProductDetailsColumn>
              <ProductHeaderComponent
                title={product.title || ""}
                rating={mockRating}
                reviewsCount={mockReviewsCount}
              />

              <Description>{product.description}</Description>
            </ProductDetailsColumn>

            <ProductPurchaseAside
              product={product}
              isFavorite={isFavorite}
              onToggleFavorite={handleToggleFavorite}
              finalPrice={finalPrice}
              originalPrice={product.price || 0}
              hasDiscount={discountPercentage > 0}
            />
          </ProductSection>
        </ProductHeroPanel>

        {relatedProducts.length > 0 && (
          <ProductDetailsPanel>
            <RelatedProducts products={relatedProducts} />
          </ProductDetailsPanel>
        )}

        <ProductDetailsPanel>
          <ProductTabs
            product={product}
            categoryName={category?.title}
            reviews={mockReviews}
          />
        </ProductDetailsPanel>
      </Container>
      {!isDesktopLayout ? (
        <ProductStickyCta
          product={product}
          isFavorite={isFavorite}
          onToggleFavorite={handleToggleFavorite}
          finalPrice={finalPrice}
        />
      ) : null}
      <Footer />
    </ProductPageTheme>
  );
}
