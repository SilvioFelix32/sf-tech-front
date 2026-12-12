import styled from "styled-components";

export const CartProductCard = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  width: 100%;
  padding: 1rem;
  margin-bottom: 1rem;
  background-color: ${({ theme }) => theme.colors.background};
  border: 1px solid ${({ theme }) => theme.colors.tertiary};
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`;

export const ProductImageWrapper = styled.div`
  position: relative;
  width: 104px;
  height: 104px;
  flex-shrink: 0;
  background-color: ${({ theme }) => theme.colors.background};
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.colors.tertiary};
  padding: 0.5rem;
`;

export const ProductBody = styled.div`
  flex: 1;
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  min-width: 0;
`;

export const ProductInfo = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  min-width: 0;
`;

export const ProductTitle = styled.h3`
  font-size: 1rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.tertiary};
  margin: 0;
  line-height: 1.35;
`;

export const ProductSubtitle = styled.p`
  font-size: 0.875rem;
  color: ${({ theme }) => theme.colors.text};
  opacity: 0.8;
  margin: 0;
  line-height: 1.35;
`;

export const ProductAside = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.35rem;
  flex-shrink: 0;
`;

export const ProductPrice = styled.p`
  font-size: 1.15rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.tertiary};
  margin: 0;
  white-space: nowrap;
`;

export const RemoveButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border: none;
  background: transparent;
  color: ${({ theme }) => theme.colors.text};
  opacity: 0.6;
  cursor: pointer;
  transition: all 0.2s;
  border-radius: 4px;

  &:hover {
    opacity: 1;
    color: #ef4444;
    background-color: rgba(239, 68, 68, 0.1);
  }

  svg {
    width: 20px;
    height: 20px;
  }
`;

export const QuantityRow = styled.div`
  display: flex;
  align-items: center;
  margin-top: 0.35rem;
`;

export const QuantityControls = styled.div`
  display: flex;
  align-items: stretch;
  height: 32px;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.colors.tertiary};
  border-radius: 6px;
`;

export const QuantityButton = styled.button`
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  min-height: 0;
  margin: 0;
  padding: 0;
  border: none;
  background-color: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.tertiary};
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease;

  &:hover {
    background-color: ${({ theme }) => theme.colors.tertiary};
    color: ${({ theme }) => theme.colors.background};
  }
`;

export const QuantityValue = styled.span`
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 36px;
  padding: 0 0.25rem;
  font-weight: 600;
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.text};
  background-color: ${({ theme }) => theme.colors.tertiary};
  border-left: 1px solid ${({ theme }) => theme.colors.tertiary};
  border-right: 1px solid ${({ theme }) => theme.colors.tertiary};
`;