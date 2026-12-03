import React, { CSSProperties, useEffect, useState } from "react";
import { useCart } from "../../../hooks/useCart";
import { CartItemType } from "../../../interfaces/ICart";
//styles
import {
  Button,
  ButtonAdd,
  ButtonRemove,
  Content,
  Wrapper,
  Text,
} from "./styles";

interface ButtonProps {
  product: CartItemType;
  styles?: CSSProperties;
}

function dimensionStyles(styles?: CSSProperties): CSSProperties {
  if (!styles) return {};
  const { height, width, minHeight } = styles;
  return {
    ...(height != null && { height, minHeight: minHeight ?? height }),
    ...(width != null && { width }),
    ...(minHeight != null && { minHeight }),
  };
}

export function BuyButton({ product, styles }: ButtonProps) {
  const sizes = dimensionStyles(styles);
  const [buttonType, setButtonType] = useState("buy");
  const {
    cartItems,
    handleRemoveFromCart,
    handleAddToCart,
    handleUpdateAmountProduct,
  } = useCart();

  useEffect(() => {
    const isInCart = cartItems.some(
      (cartItem: CartItemType) => cartItem.product_id === product.product_id
    );
    if (isInCart) {
      setButtonType("howMany");
    } else {
      setButtonType("buy");
    }
  }, [cartItems, product.product_id]);

  function handleReset() {
    if (
      cartItems.length === 0 ||
      !cartItems.some(
        (cartItem: CartItemType) => cartItem.product_id === product.product_id
      )
    ) {
      setButtonType("buy");
    }
  }

  return (
    <Wrapper style={styles}>
      {buttonType === "buy" && (
        <Button
          style={sizes}
          onClick={() => {
            handleAddToCart(product);
            setButtonType("howMany");
          }}
        >
          Comprar
        </Button>
      )}

      {buttonType === "howMany" && (
        <Content style={sizes}>
          <ButtonRemove
            onClick={() => {
              handleRemoveFromCart(product.product_id);
              handleReset();
            }}
          >
            -
          </ButtonRemove>
          <Text style={sizes.height != null ? { height: sizes.height } : undefined}>
            {cartItems.find(
              (cartItem: CartItemType) =>
                cartItem.product_id === product.product_id
            )?.amount || 0}
          </Text>
          <ButtonAdd onClick={() => handleUpdateAmountProduct(product)}>
            +
          </ButtonAdd>
        </Content>
      )}
    </Wrapper>
  );
}
