import Image from "next/image";
import { CartItemType } from "../../../interfaces/ICart";
import {
  ProductStripList,
  ProductStripItem,
  ProductStripImage,
  ProductStripBody,
  ProductStripBadge,
  ProductStripTitle,
  ProductStripMeta,
} from "./styles";

interface CheckoutProductStripProps {
  cartItems: CartItemType[];
}

export function CheckoutProductStrip({ cartItems }: CheckoutProductStripProps) {
  if (cartItems.length === 0) return null;

  return (
    <ProductStripList>
      {cartItems.map((item) => (
        <ProductStripItem key={item.product_id}>
          <ProductStripImage>
            <Image
              src={item.urlBanner || "https://i.imgur.com/2HFGvvT.png"}
              alt={item.title || "Produto"}
              fill
              sizes="56px"
              style={{ objectFit: "contain" }}
            />
          </ProductStripImage>
          <ProductStripBody>
            {item.highlighted && (
              <ProductStripBadge>MAIS VENDIDO</ProductStripBadge>
            )}
            <ProductStripTitle>{item.title}</ProductStripTitle>
            {item.subtitle && (
              <ProductStripMeta>{item.subtitle}</ProductStripMeta>
            )}
            {item.amount != null && item.amount > 1 && (
              <ProductStripMeta>Quantidade: {item.amount}</ProductStripMeta>
            )}
          </ProductStripBody>
        </ProductStripItem>
      ))}
    </ProductStripList>
  );
}