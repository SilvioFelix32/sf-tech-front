import styled, { css } from "styled-components";
import { menuRowControlStyles } from "../../../styles/components/menuRow";

export const Wrapper = styled.div<{ $fullWidth?: boolean; $menuList?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: ${({ $fullWidth, $menuList }) =>
    $fullWidth || $menuList ? "stretch" : "center"};
  width: ${({ $fullWidth, $menuList }) =>
    $fullWidth || $menuList ? "100%" : "auto"};
`;

export const Button = styled.button<{ $fullWidth?: boolean; $menuList?: boolean }>`
  display: flex;
  align-items: center;
  border: none;
  height: 50px;
  padding: 10px 16px;
  color: ${({ theme }) => theme.colors.primary};
  background-color: ${({ theme }) => theme.colors.tertiary};

  ${({ $fullWidth }) =>
    $fullWidth &&
    css`
      width: 100%;
      justify-content: flex-start;
      gap: 12px;
    `}

  ${({ $menuList }) =>
    $menuList &&
    css`
      width: 100%;
      ${menuRowControlStyles}
    `}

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
    color: inherit;
    font-size: ${({ $menuList }) => ($menuList ? "1rem" : "0.8rem")};
    font-weight: ${({ $menuList }) => ($menuList ? 600 : 500)};
  }
`;
