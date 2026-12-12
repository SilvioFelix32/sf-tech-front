import styled from "styled-components";
import { touchTargetMinPx } from "../../../styles/themes/breakpoints";
import { screenFromLg, screenUntilLg } from "../../../styles/media";

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  width: 100%;
  max-width: 100vw;
  max-height: 100vh;
  padding: 10px;
  background-color: ${({ theme }) => theme.colors.background};
  box-sizing: border-box;

  @media ${screenFromLg} {

    width: 800px;
    max-width: 90vw;
    max-height: calc(100vh - 48px);
    }
`;

export const FavoriteItems = styled.div`
  display: flex;
  width: 100%;
  flex: 1;
  min-height: 0;
  margin: 5px;
  padding: 10px;
  flex-direction: column;
  justify-content: flex-start;
  align-items: stretch;
  border-radius: 8px;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
`;

export const Product = styled.div`
  display: flex;
  width: 100%;
  padding: 10px 4px;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  border-bottom: solid 1px ${({ theme }) => theme.colors.tertiary};

  .image {
    width: 64px;
    height: 64px;
    border-radius: 100%;
    flex-shrink: 0;
  }

  @media ${screenUntilLg} {

    flex-direction: column;
    align-items: flex-start;
    }
`;

export const ProductQuantity = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`;

export const ProductContent = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  min-width: 0;
  width: 100%;

  @media ${screenFromLg} {

    min-width: 120px;
    }
`;

export const ProductDescription = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  width: 100%;
  max-width: 100%;

  @media ${screenFromLg} {

    max-width: 250px;
    }
`;

export const ProductValue = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 0;
  width: auto;

  @media ${screenFromLg} {

    min-width: 100px;
    }
`;

export const Button = styled.button`
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: ${touchTargetMinPx}px;
  min-height: ${touchTargetMinPx}px;
  margin: 8px;
  padding: 10px;
  border-radius: 8px;
  color: ${({ theme }) => theme.colors.text};
  background-color: ${({ theme }) => theme.colors.tertiary};
  border: none;
  transition: filter(0.2s);

  &:hover {
    filter: brightness(0.9);
  }
`;

export const Text = styled.p`
  color: ${({ theme }) => theme.colors.tertiary};
  font-weight: 600;
  font-size: 1rem;
  margin: 2px;
  text-transform: capitalize;
`;

export const Description = styled.p`
  color: ${({ theme }) => theme.colors.tertiary};
  text-transform: capitalize;
  margin: 0;
  text-align: left;
  font-size: 0.9rem;
  font-weight: 400;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  white-space: normal;
`;

export const Title = styled.h1`
  color: ${({ theme }) => theme.colors.text};
  text-transform: capitalize;
  font-weight: 600;
  font-size: 1.5rem;
  margin: 0;
  padding: 0 8px;
`;