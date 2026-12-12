import Image from "next/image";
import { memo } from "react";
import { MdFavoriteBorder, MdFavorite } from "react-icons/md";
import { useProductCatalog } from "../../hooks/useProductCatalog";
import { useCan } from "../../hooks/useCan";
import {
  IProductListProps,
  IProductCardItemProps,
  IProduct,
} from "../../interfaces";
import { BuyButton } from "../Buttons";
import { formatPrice } from "../../utils/formatPrice";
//styles
import {
  ProductListContainer,
  ProductGrid,
  ProductListPagination,
  ProductCardContainer,
  ProductImageWrapper,
  ProductInfoContainer,
  ProductTitle,
  ProductDescriptionText,
  ProductPriceContainer,
  ProductPriceText,
  FavoriteButton,
  NotFavoriteIconButton,
  ProductCardFooter,
  DiscountBadge,
} from "./styles";

const ProductCardItem = ({
  product,
  isFavorite,
  onToggleFavorite,
  onNavigateToDetails,
  priorityImage = false,
}: IProductCardItemProps) => {
  const userIsAuthenticated = useCan({ role: ["USER", "ADMIN", "MASTER"] });
  const hasDiscount = product.discount > 0;
  const discountPercentage =
    hasDiscount && product.price > 0
      ? Math.round((product.discount / product.price) * 100)
      : 0;

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleFavorite();
  };

  return (
    <ProductCardContainer>
      <ProductImageWrapper onClick={onNavigateToDetails}>
        <Image
          src={
            product.urlBanner ? product.urlBanner : "https://i.imgur.com/2HFGvvT.png"
          }
          alt={product?.title ?? "Produto"}
          fill
          sizes="(max-width: 700px) 100vw, (max-width: 1200px) 50vw, 25vw"
          quality={85}
          priority={priorityImage}
          loading={priorityImage ? "eager" : "lazy"}
          style={{ objectFit: "cover" }}
        />
        {discountPercentage > 0 && (
          <DiscountBadge>-{discountPercentage}%</DiscountBadge>
        )}
        {userIsAuthenticated &&
          (isFavorite ? (
            <FavoriteButton className="favorite" onClick={handleToggleFavorite}>
              <MdFavorite />
            </FavoriteButton>
          ) : (
            <NotFavoriteIconButton className="favorite" onClick={handleToggleFavorite}>
              <MdFavoriteBorder />
            </NotFavoriteIconButton>
          ))}
      </ProductImageWrapper>
      <ProductInfoContainer onClick={onNavigateToDetails}>
        <ProductTitle>{product.title}</ProductTitle>
        <ProductDescriptionText>
          {product.description}
        </ProductDescriptionText>
        <ProductPriceContainer>
          {hasDiscount && (
            <ProductPriceText
              style={{
                textDecoration: "line-through",
                fontSize: "0.8rem",
                opacity: 0.7,
              }}
            >
              De R$
              {formatPrice(product?.price)}
            </ProductPriceText>
          )}
          <ProductPriceText style={{ fontSize: "1.25rem", lineHeight: 1.2 }}>
            Por R$
            {formatPrice(product?.price - product?.discount)}
          </ProductPriceText>
        </ProductPriceContainer>
      </ProductInfoContainer>
      <ProductCardFooter>
        <BuyButton product={product} />
      </ProductCardFooter>
    </ProductCardContainer>
  );
};

export const ProductList = memo(({ isSelected }: IProductListProps) => {
  const {
    filteredProducts,
    hasMore,
    loadMoreRef,
    isFavorite,
    toggleFavorite,
    navigateToDetails,
  } = useProductCatalog({ isSelected });

  return filteredProducts && filteredProducts.length > 0 ? (
    <ProductListContainer>
      <ProductGrid>
        {filteredProducts.map((product: IProduct, index: number) => (
          <ProductCardItem
            key={product.product_id}
            product={product}
            isFavorite={isFavorite(product.product_id)}
            onToggleFavorite={() => toggleFavorite(product)}
            onNavigateToDetails={() => navigateToDetails(product.product_id)}
            priorityImage={index < 4}
          />
        ))}
      </ProductGrid>

      {hasMore && (
        <ProductListPagination>
          <div
            ref={loadMoreRef}
            style={{
              width: "100%",
              height: "40px",
            }}
          />
        </ProductListPagination>
      )}
    </ProductListContainer>
  ) : (
    <ProductListContainer>
      <ProductGrid>
        <ProductCardContainer
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <ProductTitle>Carregando produtos</ProductTitle>
        </ProductCardContainer>
      </ProductGrid>
    </ProductListContainer>
  );
});

ProductList.displayName = "ProductList";

export { ProductList as ProductCard };
