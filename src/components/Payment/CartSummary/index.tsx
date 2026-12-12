import { CartItemType } from "../../../interfaces/ICart";
import { formatPrice } from "../../../utils/formatPrice";
import {
  SummaryCard,
  SummaryTitle,
  SummaryRows,
  DetailRow,
  DetailLabel,
  DetailValue,
  CouponLink,
  Divider,
  TotalBlock,
  TotalStrike,
  TotalValue,
  SavingsText,
  PrimaryButton,
  SecondaryLink,
} from "./styles";

const SHIPPING_FEE = 10;

interface CartSummaryProps {
  cartItems: CartItemType[];
  cartTotalPriceWithoutDiscount: string;
  cartTotalPrice: string;
  isLoading: boolean;
  onBackToCart: () => void;
  onConfirmPayment: () => void;
  disabled?: boolean;
}

export function CartSummary({
  cartTotalPriceWithoutDiscount,
  cartTotalPrice,
  isLoading,
  onBackToCart,
  onConfirmPayment,
  disabled = false,
}: CartSummaryProps) {
  const productTotal = Number(cartTotalPrice);
  const subtotalWithoutDiscount = Number(cartTotalPriceWithoutDiscount);
  const productDiscount = Math.max(subtotalWithoutDiscount - productTotal, 0);
  const savings = productDiscount;
  return (
    <SummaryCard>
      <SummaryTitle>Resumo da compra</SummaryTitle>

      <SummaryRows>
        <DetailRow>
          <DetailLabel>Produto</DetailLabel>
          <DetailValue>R$ {formatPrice(productTotal)}</DetailValue>
        </DetailRow>
        {productDiscount > 0 && (
          <DetailRow>
            <DetailLabel>Desconto do produto</DetailLabel>
            <DetailValue $success>
              − R$ {formatPrice(productDiscount)}
            </DetailValue>
          </DetailRow>
        )}
        <DetailRow>
          <DetailLabel>Frete</DetailLabel>
          <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            {SHIPPING_FEE > 0 && (
              <DetailValue $strike>
                R$ {formatPrice(SHIPPING_FEE)}
              </DetailValue>
            )}
            <DetailValue $success>Grátis</DetailValue>
          </span>
        </DetailRow>
      </SummaryRows>

      <CouponLink type="button">Inserir código do cupom</CouponLink>

      <Divider />

      <TotalBlock>
        {savings > 0 && (
          <TotalStrike>R$ {formatPrice(subtotalWithoutDiscount)}</TotalStrike>
        )}
        <TotalValue>R$ {formatPrice(productTotal)}</TotalValue>
      </TotalBlock>

      {savings > 0 && (
        <SavingsText>Você economizou R$ {formatPrice(savings)}</SavingsText>
      )}

      <PrimaryButton
        type="button"
        onClick={onConfirmPayment}
        disabled={productTotal <= 0 || isLoading || disabled}
      >
        {isLoading ? "Processando..." : "Pagar e finalizar"}
      </PrimaryButton>

      <SecondaryLink type="button" onClick={onBackToCart}>
        Voltar para o carrinho
      </SecondaryLink>
    </SummaryCard>
  );
}