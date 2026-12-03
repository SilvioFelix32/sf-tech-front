import styled from "styled-components";

export const Wrapper = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-start;
  margin-top: 1.25rem;
`;

export const ProductInfo = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  padding: 0 15px;
  margin-bottom: 10px;
`;

export const ProductFilter = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 100%;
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