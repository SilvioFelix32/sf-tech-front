import { BuyButton } from "../../Buttons";
import { IProduct } from "../../../interfaces/IProducts";
import { formatPrice } from "../../../utils/formatPrice";
import { BsHeart, BsHeartFill } from "react-icons/bs";
import {
  ProductStickyBar,
  ProductStickyInner,
  ProductStickyPrice,
  ProductStickyActions,
  ProductStickyBuySlot,
  ProductStickyFavoriteButton,
} from "../../../styles/pages/product";

interface ProductStickyCtaProps {
  product: IProduct;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  finalPrice: number;
}

export function ProductStickyCta({
  product,
  isFavorite,
  onToggleFavorite,
  finalPrice,
}: ProductStickyCtaProps) {
  return (
    <ProductStickyBar role="region" aria-label="Ações de compra">
      <ProductStickyInner>
        <ProductStickyPrice>R$ {formatPrice(finalPrice)}</ProductStickyPrice>
        <ProductStickyActions>
          <ProductStickyFavoriteButton
            type="button"
            onClick={onToggleFavorite}
            aria-label={
              isFavorite ? "Remover dos favoritos" : "Adicionar aos favoritos"
            }
          >
            {isFavorite ? <BsHeartFill /> : <BsHeart />}
          </ProductStickyFavoriteButton>
          <ProductStickyBuySlot>
            <BuyButton product={product} />
          </ProductStickyBuySlot>
        </ProductStickyActions>
      </ProductStickyInner>
    </ProductStickyBar>
  );
}