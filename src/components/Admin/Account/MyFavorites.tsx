import Image from "next/image";
import { useRouter } from "next/router";
import { useFavorite } from "../../../hooks/useFavorite";
import { BuyButton } from "../../Buttons";
import { IFavoriteItem } from "../../../interfaces/IFavorite";
import { formatPrice } from "../../../utils/formatPrice";
import { BsXLg } from "react-icons/bs";
import { PageWrapper, PageTitle } from "../../../styles/pages/shared";
import {
  FavoritesList,
  FavoriteCard,
  FavoriteCardRow,
  FavoriteImageWrap,
  FavoriteDetails,
  FavoriteTitle,
  FavoriteDescription,
  FavoritePriceRow,
  FavoritePrice,
  FavoriteRemoveButton,
  FavoriteActions,
} from "../../../styles/pages/favorites";

export default function MyFavorites() {
  const router = useRouter();
  const { removeItemFromFavorites, favoriteItems } = useFavorite();

  if (favoriteItems.length === 0) {
    return (
      <PageWrapper width="100%" padding="20px">
        <PageTitle fontSize="1.5rem" textAlign="center" margin="3rem 0 0 0">
          Nenhum favorito ainda
        </PageTitle>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper width="100%" padding="20px">
      <PageTitle fontSize="22px" margin="0 0 1.5rem 0">
        Meus Itens Favoritos
      </PageTitle>
      <FavoritesList>
        {favoriteItems.map((item: IFavoriteItem) => (
          <FavoriteCard key={item.product_id}>
            <FavoriteCardRow>
              <FavoriteImageWrap>
                <Image
                  src={item.urlBanner || "https://i.imgur.com/2HFGvvT.png"}
                  alt={item.title}
                  width={72}
                  height={72}
                />
              </FavoriteImageWrap>
              <FavoriteDetails>
                <FavoriteTitle
                  type="button"
                  onClick={() => router.push(`/product/${item.product_id}`)}
                >
                  {item.title}
                </FavoriteTitle>
                <FavoriteDescription>{item.description}</FavoriteDescription>
                <FavoritePriceRow>
                  <FavoritePrice>
                    R$ {formatPrice(item.price - item.discount)}
                  </FavoritePrice>
                  <FavoriteRemoveButton
                    type="button"
                    aria-label={`Remover ${item.title} dos favoritos`}
                    onClick={() => removeItemFromFavorites(item.product_id)}
                  >
                    <BsXLg />
                  </FavoriteRemoveButton>
                </FavoritePriceRow>
              </FavoriteDetails>
            </FavoriteCardRow>
            <FavoriteActions>
              <BuyButton product={item} />
            </FavoriteActions>
          </FavoriteCard>
        ))}
      </FavoritesList>
    </PageWrapper>
  );
}