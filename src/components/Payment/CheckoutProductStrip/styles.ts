import styled from "styled-components";

export const ProductStripList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0;
`;

export const ProductStripItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 16px 0;
  border-bottom: 1px solid rgba(0, 0, 0, 0.08);

  &:first-child {
    padding-top: 0;
  }

  &:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }
`;

export const ProductStripImage = styled.div`
  position: relative;
  width: 56px;
  height: 56px;
  flex-shrink: 0;
  border-radius: 4px;
  overflow: hidden;
  border: 1px solid rgba(0, 0, 0, 0.08);
  background: #fff;
`;

export const ProductStripBody = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const ProductStripBadge = styled.span`
  align-self: flex-start;
  padding: 2px 6px;
  border-radius: 4px;
  background: #ff7733;
  color: #fff;
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.02em;
`;

export const ProductStripTitle = styled.p`
  margin: 0;
  font-size: 0.9rem;
  font-weight: 400;
  line-height: 1.35;
  color: ${({ theme }) => theme.colors.text};
`;

export const ProductStripMeta = styled.p`
  margin: 0;
  font-size: 0.8rem;
  color: ${({ theme }) => theme.colors.text};
  opacity: 0.65;
`;