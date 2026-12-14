import styled from "styled-components";
import { menuRowControlStyles } from "../../../styles/components/menuRow";

export const Wrapper = styled.button<{ $fullWidth?: boolean; $menuList?: boolean }>`
  display: flex;
  align-items: center;
  width: ${({ $fullWidth, $menuList }) =>
    $fullWidth || $menuList ? "100%" : "auto"};
  justify-content: ${({ $fullWidth, $menuList }) =>
    $fullWidth || $menuList ? "flex-start" : "center"};
  gap: ${({ $fullWidth, $menuList }) =>
    $fullWidth || $menuList ? "16px" : "0"};
  border: none;
  height: 50px;
  padding: 10px 16px;
  border-radius: ${({ $fullWidth }) => ($fullWidth ? "8px" : "0")};
  box-sizing: border-box;
  color: ${({ theme }) => theme.colors.primary};
  background-color: ${({ theme }) => theme.colors.tertiary};

  ${({ $menuList }) => $menuList && menuRowControlStyles}

  svg {
    height: 32px;
    width: 32px;
    transition: filter 0.2s;

    &:hover {
      filter: brightness(0.9);
    }
  }
`;

export const Content = styled.div`
  display: flex;
  position: relative;
  flex-shrink: 0;
`;

export const Text = styled.p<{ $menuList?: boolean }>`
  margin: 0;
  margin-left: ${({ $menuList }) => ($menuList ? "0" : "12px")};
  font-size: ${({ $menuList }) => ($menuList ? "1rem" : "0.8rem")};
  font-weight: ${({ $menuList }) => ($menuList ? 600 : 400)};
  color: inherit;
`;

export const FavoriteItems = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;

  position: absolute;
  border-radius: 100%;
  font-size: 0.85em;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.text};
  transform: translate(19px, -11px);
  background-color: ${({ theme }) => theme.colors.primary};
  width: 20px;
  height: 20px;
  margin: 3px;
`;

export const Icon = styled.div``;
