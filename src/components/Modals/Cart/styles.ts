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

export const ProductCard = styled.div`
  display: flex;
  width: 100%;
  flex: 1;
  min-height: 0;
  margin: 5px;
  padding: 10px;
  flex-direction: column;
  justify-content: flex-start;
  align-items: stretch;
  border-radius: 6px;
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
  flex: 1;
  min-width: 0;
  width: 100%;

  @media ${screenFromLg} {

    width: 180px;
    }
`;

export const ProductValue = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: auto;

  @media ${screenFromLg} {

    width: 100px;
    }
`;

export const Totals = styled.div`
  display: flex;
  align-self: flex-end;
  margin-top: 15px;
  margin-right: 15px;

  p {
    font-size: 1rem;
    font-weight: 600;
  }
`;

export const BtnGroup = styled.div`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  justify-content: center;
  flex-shrink: 0;
  padding-bottom: env(safe-area-inset-bottom, 0);

  @media ${screenFromLg} {

    flex-direction: row;
    align-items: center;
    }
`;

export const Button = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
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

export const ConfirmButton = styled.button`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: ${touchTargetMinPx}px;
  width: 100%;
  margin: 8px;
  padding: 10px;
  border: none;
  border-radius: 6px;
  color: ${({ theme }) => theme.colors.tertiary};
  background-color: ${({ theme }) => theme.colors.background};
  outline: solid 1px ${({ theme }) => theme.colors.tertiary};
  transition: all 0.1s linear;
  transition-duration: 0.3s;

  &:hover {
    color: ${({ theme }) => theme.colors.text};
    background: ${({ theme }) => theme.colors.tertiary};
  }

  &:disabled {
    color: ${({ theme }) => theme.colors.tertiary};
    background-color: ${({ theme }) => theme.colors.background};
    cursor: not-allowed;
    outline: solid 1px ${({ theme }) => theme.colors.tertiary};
  }
`;

export const Text = styled.p`
  color: ${({ theme }) => theme.colors.tertiary};
  font-weight: 600;
  font-size: 1rem;
  margin: 2px;
  padding: 0 5px;
  text-transform: capitalize;
`;

export const Title = styled.h1`
  color: ${({ theme }) => theme.colors.text};
  text-transform: capitalize;
  font-weight: 600;
  font-size: 1.5rem;
  margin: 0;
  padding: 0 8px;
`;