import styled from "styled-components";

export const ProductListContainer = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: flex-start;
  flex-wrap: wrap;
  width: 100%;
`;

export const ProductGrid = styled.div`
  display: grid;
  width: 100%;
  min-width: 0;
  align-items: stretch;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 18px;

  @media (max-width: 1200px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 700px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const ProductListPagination = styled.div`
  display: flex;
  height: 40px;
  width: 100%;
  justify-content: flex-end;
  margin-right: 30px;
`;

export const ProductCardContainer = styled.div`
  display: flex;
  flex-direction: column;
  position: relative;
  width: 100%;
  min-width: 0;
  height: 100%;
  margin: 0;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.colors.tertiary};
  background-color: ${({ theme }) => theme.colors.background};
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.15);
  transition: box-shadow 0.3s ease, transform 0.3s ease;

  &:hover {
    box-shadow: 0 10px 18px rgba(0, 0, 0, 0.3);
    transform: translateY(-2px);
    cursor: pointer;

    .favorite {
      display: block;
    }

    img {
      transform: scale(1.04);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;

    &:hover {
      transform: none;

      img {
        transform: none;
      }
    }
  }
`;

export const ProductImageWrapper = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 3;
  flex-shrink: 0;
  overflow: hidden;
  background-color: ${({ theme }) => theme.colors.background};

  img {
    object-fit: cover;
    transition: transform 0.3s ease;
  }

  @media (prefers-reduced-motion: reduce) {
    img {
      transition: none;
    }
  }
`;

export const ProductInfoContainer = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
  padding: 12px 14px 8px;
  width: 100%;
  min-height: 0;
`;

export const ProductPrices = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  width: 100%;
  height: 100%;
`;

export const FavoriteButton = styled.button`
  position: absolute;
  left: 8px;
  top: 8px;
  padding: 0;
  z-index: 2;
  outline: none;
  border: none;
  color: ${({ theme }) => theme.colors.tertiary};
  background: none;
  transition: filter 0.2s;

  svg {
    margin: 8px;
    height: 35px;
    width: 35px;
  }
`;

export const NotFavoriteIconButton = styled.button`
  display: none;
  position: absolute;
  left: 8px;
  top: 8px;
  padding: 0;
  z-index: 2;
  outline: none;
  border: none;
  background: none;
  color: ${({ theme }) => theme.colors.tertiary};
  transition: filter 0.2s;

  svg {
    margin: 8px;
    height: 35px;
    width: 35px;
  }
`;

export const ProductPriceContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  text-align: left;
  width: 100%;
  margin-top: auto;
  padding-top: 4px;
`;

export const ProductDescription = styled.div``;

export const ProductTitle = styled.p`
  color: ${({ theme }) => theme.colors.text};
  font-weight: 600;
  font-size: 0.95rem;
  line-height: 1.3;
  text-align: left;
  margin: 0;
  width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  min-height: calc(0.95rem * 1.3 * 2);

  @media (min-width: 768px) and (max-width: 1280px) {
    font-size: 0.85rem;
    min-height: calc(0.85rem * 1.3 * 2);
  }
`;

export const ProductDescriptionText = styled.p`
  color: ${({ theme }) => theme.colors.text};
  margin: 0;
  text-align: left;
  font-size: 0.8rem;
  line-height: 1.35;
  font-weight: 400;
  width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  white-space: normal;
  min-height: calc(0.8rem * 1.35 * 2);
  opacity: 0.85;

  @media (min-width: 768px) and (max-width: 1280px) {
    font-size: 0.72rem;
    min-height: calc(0.72rem * 1.35 * 2);
  }
`;

export const ProductPriceText = styled.p`
  color: ${({ theme }) => theme.colors.tertiary};
  font-weight: 600;
  font-size: 0.8rem;
  margin: 2px;
  text-transform: capitalize;

  @media (min-width: 768px) and (max-width: 1280px) {
    font-size: 0.7rem;
  }
`;

export const ProductCardFooter = styled.div`
  width: 100%;
  flex-shrink: 0;
  padding: 0 14px 14px;

  button {
    width: 100%;
    font-weight: 600;
  }
`;

export const DiscountBadge = styled.span`
  position: absolute;
  top: 8px;
  right: 8px;
  padding: 4px 10px;
  border-radius: 999px;
  background-color: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.background};
  font-size: 0.75rem;
  font-weight: 600;
`;

export const Button = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 36px;
  width: 100%;
  margin-top: auto;
  padding: 8px;
  border-radius: 6px;
  color: ${({ theme }) => theme.colors.tertiary};
  background-color: ${({ theme }) => theme.colors.background};
  border: 1px solid ${({ theme }) => theme.colors.tertiary};
  transition: all 0.1s linear;
  transition-duration: 0.3s;

  &:hover {
    background-color: ${({ theme }) => theme.colors.tertiary};
    color: ${({ theme }) => theme.colors.text};
  }
`;
