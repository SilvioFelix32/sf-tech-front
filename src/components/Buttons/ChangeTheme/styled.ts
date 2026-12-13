import styled, { css } from "styled-components";

export const Wrapper = styled.div<{ $fullWidth?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: ${({ $fullWidth }) => ($fullWidth ? "stretch" : "center")};
  width: ${({ $fullWidth }) => ($fullWidth ? "100%" : "auto")};
`;

export const Button = styled.button<{ $fullWidth?: boolean }>`
  display: flex;
  align-items: center;
  border: none;
  height: 50px;
  padding: 10px 16px;
  ${({ $fullWidth }) =>
    $fullWidth &&
    css`
      width: 100%;
      justify-content: flex-start;
      gap: 12px;
    `}
  /* color: ${({ theme }) => theme.colors.primary}; */
  color: yellow;
  background-color: ${({ theme }) => theme.colors.tertiary};

  svg {
    height: 32px;
    width: 32px;
    flex-shrink: 0;
    transition: filter 0.2s;

    &:hover {
      filter: brightness(0.9);
    }
  }

  span {
    color: ${({ theme }) => theme.colors.primary};
    font-size: 0.8rem;
    font-weight: 500;
  }
`;
