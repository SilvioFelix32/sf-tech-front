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
}

export const FavoritesButton: React.FC<ButtonProps> = ({
  fullWidth = false,
  showLabel = false,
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
        onClick={() => setIsOpenModal(true)}
      >
        <Content>
          <BsHeart />
          <FavoriteItems>{totalItemsCount}</FavoriteItems>
        </Content>
        {showLabel ? <Text>Favoritos</Text> : null}
      </Wrapper>
      <FavoriteModal isOpenModal={isOpenModal} setIsOpenModal={setIsOpenModal} />
    </>
  );
};
