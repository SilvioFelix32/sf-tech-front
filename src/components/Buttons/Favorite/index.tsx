import React, { useState } from "react";
import { useFavorite } from "../../../hooks/useFavorite";
//components
import { FavoriteModal } from "../..";
import { BsHeart } from "react-icons/bs";
//styles
import { FavoriteItems, Content, Text, Wrapper } from "./styles";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  fullWidth?: boolean;
  showLabel?: boolean;
  menuList?: boolean;
  onOpen?: () => void;
}

export const FavoritesButton: React.FC<ButtonProps> = ({
  fullWidth = false,
  showLabel = false,
  menuList = false,
  onOpen,
  onClick,
  ...rest
}) => {
  const { totalItemsCount } = useFavorite();
  const [isOpenModal, setIsOpenModal] = useState(false);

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
          setIsOpenModal(true);
        }}
      >
        <Content>
          <BsHeart />
          <FavoriteItems>{totalItemsCount}</FavoriteItems>
        </Content>
        {showLabel || menuList ? (
          <Text $menuList={menuList}>Favoritos</Text>
        ) : null}
      </Wrapper>
      <FavoriteModal isOpenModal={isOpenModal} setIsOpenModal={setIsOpenModal} />
    </>
  );
};
