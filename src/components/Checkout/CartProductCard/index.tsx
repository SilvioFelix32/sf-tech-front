import Image from "next/image";
import { BsXLg, BsPlus, BsDash } from "react-icons/bs";
import { CartItemType } from "../../../interfaces/ICart";
import { formatPrice } from "../../../utils/formatPrice";
import { useCart } from "../../../hooks/useCart";
import {
  CartProductCard,
  ProductImageWrapper,
  ProductBody,
  ProductInfo,
  ProductTitle,
  ProductSubtitle,
  ProductAside,
  ProductPrice,
  RemoveButton,
  QuantityRow,
  QuantityControls,
  QuantityButton,
  QuantityValue,
} from "./styles";

interface CartProductCardProps {
  item: CartItemType;
  onRemove?: (id: string) => void;
}

export function CartProductCardComponent({
  item,
  onRemove,
}: CartProductCardProps) {
  const { handleUpdateAmountProduct, handleRemoveFromCart } = useCart();

  const itemPrice = item.price || 0;
  const itemDiscount = item.discount || 0;
  const finalPrice = itemPrice - itemDiscount;
  const totalPrice = (item.amount || 1) * finalPrice;

  const handleIncrease = () => {
    handleUpdateAmountProduct({ ...item, amount: (item.amount || 1) + 1 });
  };

  const handleDecrease = () => {
    if ((item.amount || 1) > 1) {
      handleUpdateAmountProduct({ ...item, amount: (item.amount || 1) - 1 });
    } else {
      handleRemoveFromCart(item.product_id);
    }
  };

  return (
    <CartProductCard>
      <ProductImageWrapper>
        <Image
          src={item.urlBanner || "https://i.imgur.com/2HFGvvT.png"}
          alt={item.title || "Produto"}
          fill
          sizes="96px"
          style={{ objectFit: "contain" }}
        />
      </ProductImageWrapper>

      <ProductBody>
        <ProductInfo>
          <ProductTitle>{item.title}</ProductTitle>
          {item.subtitle && <ProductSubtitle>{item.subtitle}</ProductSubtitle>}
          <QuantityRow>
            <QuantityControls>
              <QuantityButton type="button" onClick={handleDecrease} aria-label="Diminuir quantidade">
                <BsDash />
              </QuantityButton>
              <QuantityValue>{item.amount}</QuantityValue>
              <QuantityButton type="button" onClick={handleIncrease} aria-label="Aumentar quantidade">
                <BsPlus />
              </QuantityButton>
            </QuantityControls>
          </QuantityRow>
        </ProductInfo>

        <ProductAside>
          <RemoveButton
            type="button"
            onClick={() => onRemove?.(item.product_id)}
            aria-label="Remover item"
          >
            <BsXLg />
          </RemoveButton>
          <ProductPrice>R$ {formatPrice(totalPrice)}</ProductPrice>
        </ProductAside>
      </ProductBody>
    </CartProductCard>
  );
}