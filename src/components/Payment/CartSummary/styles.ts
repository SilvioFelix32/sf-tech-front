import styled from "styled-components";

export const SummaryCard = styled.aside`
  background: #fff;
  border-radius: 6px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
  padding: 20px 24px;
  width: 100%;

  @media (min-width: 1024px) {
    position: sticky;
    top: 16px;
  }
`;

export const SummaryTitle = styled.h2`
  margin: 0 0 16px;
  font-size: 1.25rem;
  font-weight: 400;
  color: ${({ theme }) => theme.colors.text};
`;

export const SummaryRows = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const DetailRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
`;

export const DetailLabel = styled.span`
  font-size: 0.875rem;
  color: ${({ theme }) => theme.colors.text};
`;

export const DetailValue = styled.span<{ $success?: boolean; $strike?: boolean }>`
  font-size: 0.875rem;
  font-weight: 600;
  color: ${({ $success, theme }) => ($success ? "#00a650" : theme.colors.text)};
  text-decoration: ${({ $strike }) => ($strike ? "line-through" : "none")};
  opacity: ${({ $strike }) => ($strike ? 0.5 : 1)};
`;

export const CouponLink = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 14px 0 4px;
  padding: 0;
  border: none;
  background: none;
  color: ${({ theme }) => theme.colors.tertiary};
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
`;

export const Divider = styled.hr`
  border: none;
  border-top: 1px solid rgba(0, 0, 0, 0.08);
  margin: 16px 0;
`;

export const TotalBlock = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 6px;
  margin-bottom: 12px;
`;

export const TotalStrike = styled.span`
  font-size: 0.8rem;
  color: ${({ theme }) => theme.colors.text};
  opacity: 0.55;
  text-decoration: line-through;
`;

export const TotalValue = styled.span`
  font-size: 2rem;
  font-weight: 300;
  line-height: 1;
  color: ${({ theme }) => theme.colors.text};
`;

export const SavingsText = styled.p`
  margin: 0 0 20px;
  text-align: right;
  font-size: 0.875rem;
  font-weight: 600;
  color: #00a650;
`;

export const PrimaryButton = styled.button`
  width: 100%;
  height: 48px;
  border: none;
  border-radius: 6px;
  background: ${({ theme }) => theme.colors.tertiary};
  color: #fff;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: filter 0.2s ease;

  &:hover:not(:disabled) {
    filter: brightness(0.95);
  }

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }
`;

export const SecondaryLink = styled.button`
  width: 100%;
  margin-top: 12px;
  padding: 8px;
  border: none;
  background: none;
  color: ${({ theme }) => theme.colors.tertiary};
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
`;