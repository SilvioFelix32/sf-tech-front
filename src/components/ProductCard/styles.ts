import styled, { css } from "styled-components";
import { screenFromLg, screenUntilLg } from "../../styles/media";
import { touchTargetMinPx } from "../../styles/themes/breakpoints";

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
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;

  @media ${screenFromLg} {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 18px;
  }
`;

export const ProductListPagination = styled.div`
  display: flex;
  min-height: ${touchTargetMinPx}px;
  width: 100%;
  justify-content: center;
  margin: 8px 0 16px;
  box-sizing: border-box;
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
  aspect-ratio: 1;
  flex-shrink: 0;
  overflow: hidden;
  background-color: ${({ theme }) => theme.colors.background};

  @media ${screenFromLg} {
    aspect-ratio: 4 / 3;
  }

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
  gap: 4px;
  padding: 8px 10px 6px;
  width: 100%;
  min-height: 0;

  @media ${screenFromLg} {
    gap: 6px;
    padding: 12px 14px 8px;
  }
`;

export const ProductPrices = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  width: 100%;
  height: 100%;
`;

const favoriteIconButtonBase = css`
  position: absolute;
  left: 4px;
  top: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: ${touchTargetMinPx}px;
  min-height: ${touchTargetMinPx}px;
  padding: 0;
  z-index: 2;
  outline: none;
  border: none;
  color: ${({ theme }) => theme.colors.tertiary};
  background: rgba(255, 255, 255, 0.85);
  border-radius: 999px;
  transition: filter 0.2s;

  svg {
    height: 26px;
    width: 26px;
  }
`;

export const FavoriteButton = styled.button`
  ${favoriteIconButtonBase}
`;

export const NotFavoriteIconButton = styled.button`
  display: none;
  ${favoriteIconButtonBase}

  ${ProductCardContainer}:hover & {
    display: flex;
  }

  @media (hover: none) {
    display: flex;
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
  font-size: 0.8125rem;
  line-height: 1.3;
  text-align: left;
  margin: 0;
  width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  min-height: calc(0.8125rem * 1.3 * 2);

  @media ${screenFromLg} {
    font-size: 0.95rem;
    min-height: calc(0.95rem * 1.3 * 2);
  }
`;

export const ProductDescriptionText = styled.p`
  display: none;
  color: ${({ theme }) => theme.colors.text};
  margin: 0;
  text-align: left;
  font-size: 0.8rem;
  line-height: 1.35;
  font-weight: 400;
  width: 100%;
  opacity: 0.85;

  @media ${screenFromLg} {
    display: -webkit-box;
    overflow: hidden;
    text-overflow: ellipsis;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    white-space: normal;
    min-height: calc(0.8rem * 1.35 * 2);
  }
`;

export const ProductPriceText = styled.p`
  color: ${({ theme }) => theme.colors.tertiary};
  font-weight: 600;
  font-size: 0.8rem;
  margin: 2px;
  text-transform: capitalize;

  @media ${screenUntilLg} {

    font-size: 0.75rem;
    }
`;

export const ProductCardFooter = styled.div`
  width: 100%;
  flex-shrink: 0;
  padding: 0 10px 10px;
  margin-top: auto;

  button {
    width: 100%;
    font-weight: 600;
    font-size: 0.75rem;
  }

  @media ${screenFromLg} {
    padding: 0 14px 14px;

    button {
      font-size: inherit;
    }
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
