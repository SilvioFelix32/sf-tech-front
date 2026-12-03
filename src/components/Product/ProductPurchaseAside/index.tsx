import { useMemo, useState } from "react";
import { useRouter } from "next/router";
import { useCart } from "../../../hooks/useCart";
import { BuyButton } from "../../Buttons";
import { IProduct } from "../../../interfaces/IProducts";
import { formatPrice } from "../../../utils/formatPrice";
import { ProductBenefits } from "../ProductBenefits";
import { BsHeart, BsHeartFill } from "react-icons/bs";
import {
  PurchaseAside,
  PurchaseAsideCard,
  AsidePrice,
  AsideOriginalPrice,
  AsideInstallment,
  AsideStockSection,
  AsideStock,
  AsideQuantityLabel,
  AsideQuantityRow,
  AsideQuantitySelect,
  AsideQuantityHint,
  AsideActions,
  AsideBuyButtonSlot,
  AsideSecondaryButton,
  AsideFavoriteButton,
} from "../../../styles/pages/product";

interface ProductPurchaseAsideProps {
  product: IProduct;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  finalPrice: number;
  originalPrice: number;
  hasDiscount: boolean;
}

const formatUnitLabel = (quantity: number) =>
  quantity === 1 ? "1 unidade" : `${quantity} unidades`;

export function ProductPurchaseAside({
  product,
  isFavorite,
  onToggleFavorite,
  finalPrice,
  originalPrice,
  hasDiscount,
}: ProductPurchaseAsideProps) {
  const router = useRouter();
  const { totalItemsCount } = useCart();
  const installmentValue = finalPrice / 12;

  const availableStock = Math.max(product.stock ?? 0, 0);
  const hasStock = availableStock > 0;

  const [quantity, setQuantity] = useState(1);

  const quantityOptions = useMemo(() => {
    if (!hasStock) return [1];
    return Array.from({ length: availableStock }, (_, index) => index + 1);
  }, [availableStock, hasStock]);

  const remainingStock = Math.max(availableStock - quantity, 0);

  return (
    <PurchaseAside>
      <PurchaseAsideCard>
        {hasDiscount && originalPrice > finalPrice && (
          <AsideOriginalPrice>De R$ {formatPrice(originalPrice)}</AsideOriginalPrice>
        )}
        <AsidePrice>R$ {formatPrice(finalPrice)}</AsidePrice>
        <AsideInstallment>
          em 12x R$ {formatPrice(installmentValue)} sem juros
        </AsideInstallment>

        <AsideStockSection>
          <AsideStock $available={hasStock}>
            {hasStock ? "Estoque disponível" : "Sem estoque"}
          </AsideStock>

          {hasStock && (
            <>
              <AsideQuantityLabel>Quantidade:</AsideQuantityLabel>
              <AsideQuantityRow>
                <AsideQuantitySelect
                  value={quantity}
                  onChange={(event) =>
                    setQuantity(Number(event.target.value))
                  }
                  aria-label="Quantidade do produto"
                >
                  {quantityOptions.map((option) => (
                    <option key={option} value={option}>
                      {formatUnitLabel(option)}
                    </option>
                  ))}
                </AsideQuantitySelect>
                {remainingStock > 0 && (
                  <AsideQuantityHint>
                    (+{remainingStock} disponíveis)
                  </AsideQuantityHint>
                )}
              </AsideQuantityRow>
            </>
          )}
        </AsideStockSection>

        <AsideActions>
          <AsideBuyButtonSlot>
            <BuyButton
              product={product}
              styles={{ height: "30px", minHeight: "30px", width: "100%" }}
            />
          </AsideBuyButtonSlot>
          <AsideSecondaryButton
            type="button"
            onClick={() => totalItemsCount > 0 && router.push("/checkout")}
            disabled={totalItemsCount <= 0}
          >
            Confirmar compra
          </AsideSecondaryButton>
          <AsideFavoriteButton type="button" onClick={onToggleFavorite}>
            {isFavorite ? <BsHeartFill /> : <BsHeart />}
            {isFavorite ? "Remover dos favoritos" : "Adicionar aos favoritos"}
          </AsideFavoriteButton>
        </AsideActions>

        <ProductBenefits />
      </PurchaseAsideCard>
    </PurchaseAside>
  );
}