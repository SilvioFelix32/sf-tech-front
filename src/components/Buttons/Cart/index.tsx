import React, { useState } from "react";
//components
import { CartModal } from "../..";
import { BiCart } from "react-icons/bi";
//styles
import { CartValue, Content, Text, Wrapper } from "./styles";
import { useCart } from "../../../hooks/useCart";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  fullWidth?: boolean;
  showLabel?: boolean;
  menuList?: boolean;
  onOpen?: () => void;
}

export const CartButton: React.FC<ButtonProps> = ({
  fullWidth = false,
  showLabel = false,
  menuList = false,
  onOpen,
  onClick,
  ...rest
}) => {
  const { totalItemsCount } = useCart();
  const [openModal, setOpenModal] = useState(false);

  return (
    <>
      <Wrapper
        {...rest}
        type="button"
        $fullWidth={fullWidth}
        $menuList={menuList}
        onClick={(event) => {
          onClick?.(event);
          onOpen?.();
          setOpenModal(true);
        }}
      >
        <Content>
          <BiCart />
          <CartValue>{totalItemsCount}</CartValue>
        </Content>
        {showLabel || menuList ? <Text $menuList={menuList}>Carrinho</Text> : null}
      </Wrapper>
      <CartModal openModal={openModal} setOpenModal={setOpenModal} />
    </>
  );
};
