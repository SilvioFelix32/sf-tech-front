import styled from "styled-components";
import { touchTargetMinPx } from "../themes/breakpoints";
import { screenFromLg } from "../media";

export const FavoritesList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
`;

export const FavoriteCard = styled.article`
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
  padding: 16px 0;
  border-bottom: 1px solid rgba(51, 193, 179, 0.3);
`;

export const FavoriteCardRow = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  width: 100%;
`;

export const FavoriteImageWrap = styled.div`
  flex-shrink: 0;
  width: 72px;
  height: 72px;
  border-radius: 50%;
  overflow: hidden;
  background: ${({ theme }) => theme.colors.background};
  border: 1px solid rgba(15, 23, 42, 0.08);

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
`;

export const FavoriteDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 1;
  min-width: 0;
`;

export const FavoriteTitle = styled.button`
  margin: 0;
  padding: 0;
  border: none;
  background: none;
  text-align: left;
  font-size: 1rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.tertiary};
  cursor: pointer;
  text-transform: capitalize;

  &:hover {
    text-decoration: underline;
  }
`;

export const FavoriteDescription = styled.p`
  margin: 0;
  font-size: 0.85rem;
  font-weight: 400;
  color: ${({ theme }) => theme.colors.text};
  opacity: 0.85;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

export const FavoritePriceRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  width: 100%;
`;

export const FavoritePrice = styled.p`
  margin: 0;
  font-size: 1rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.tertiary};
`;

export const FavoriteRemoveButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: ${touchTargetMinPx}px;
  min-height: ${touchTargetMinPx}px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  color: ${({ theme }) => theme.colors.text};
  background: transparent;

  &:hover {
    background: rgba(15, 23, 42, 0.06);
  }
`;

export const FavoriteActions = styled.div`
  width: 100%;

  @media ${screenFromLg} {
    max-width: 280px;
  }
`;