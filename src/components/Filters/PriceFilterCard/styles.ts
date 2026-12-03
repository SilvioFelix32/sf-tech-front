import styled from "styled-components";

export const Wrapper = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-start;
  position: relative;
  margin-top: 10px;
`;

export const ProductInfo = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  padding: 0 15px;
  width: 100%;
  margin-bottom: 10px;
`;

export const ProductFilter = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 0 15px 15px 15px;
  gap: 6px;
`;

export const Text = styled.p`
  color: ${({ theme }) => theme.colors.text};
  font-weight: 700;
  font-size: 1.2rem;
  margin: 0;
`;

export const FilterOptionButton = styled.button<{ $active?: boolean }>`
  border: none;
  background: transparent;
  padding: 4px 0;
  text-align: left;
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: ${({ $active }) => ($active ? 600 : 400)};
  color: ${({ theme, $active }) =>
    $active ? theme.colors.tertiary : theme.colors.text};
  transition: color 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.tertiary};
  }
`;

export const CustomRangeRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  width: 100%;
  margin-top: 0.5rem;
`;

export const PriceInput = styled.input`
  flex: 1;
  min-width: 0;
  height: 36px;
  padding: 0 0.5rem;
  font-size: 0.85rem;
  border-radius: 6px;
  border: 1px solid ${({ theme }) => theme.colors.tertiary};
  color: ${({ theme }) => theme.colors.text};
  background-color: ${({ theme }) => theme.colors.background};
  outline: none;

  &::placeholder {
    color: ${({ theme }) => theme.colors.text};
    opacity: 0.55;
  }

  &:focus-visible {
    border-color: ${({ theme }) => theme.colors.secondary};
    box-shadow: 0 0 0 2px rgba(26, 97, 90, 0.2);
  }
`;

export const ApplyRangeButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  flex-shrink: 0;
  border-radius: 50%;
  border: 1px solid ${({ theme }) => theme.colors.tertiary};
  background-color: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.tertiary};
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease;

  &:hover {
    background-color: ${({ theme }) => theme.colors.tertiary};
    color: ${({ theme }) => theme.colors.background};
  }
`;