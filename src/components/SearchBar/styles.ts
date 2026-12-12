import styled, { css } from "styled-components";
import { touchTargetMinPx } from "../../styles/themes/breakpoints";

interface WrapperProps {
  $layout: "inline" | "stacked";
}

export const Wrapper = styled.div<WrapperProps>`
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  background-color: ${({ theme }) => theme.colors.background};

  ${({ $layout }) =>
    $layout === "inline" &&
    css`
      width: 100%;
      height: 40px;
    `}

  ${({ $layout }) =>
    $layout === "stacked" &&
    css`
      width: 100%;
      min-height: ${touchTargetMinPx}px;
    `}
`;

export const InputContainer = styled.div<WrapperProps>`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  width: 100%;
  box-sizing: border-box;

  ${({ $layout }) =>
    $layout === "stacked" &&
    css`
      min-height: ${touchTargetMinPx}px;
      padding: 0 8px;
    `}

  > svg {
    color: ${({ theme }) => theme.colors.text};
    width: 20px;
    height: 20px;
    margin: 0 10px;
    flex-shrink: 0;
  }
`;

export const SearchInput = styled.input<WrapperProps>`
  border: none;
  outline: none;
  text-align: start;
  height: 100%;
  width: 100%;
  color: ${({ theme }) => theme.colors.text};
  background-color: ${({ theme }) => theme.colors.background};

  ${({ $layout }) =>
    $layout === "stacked" &&
    css`
      min-height: ${touchTargetMinPx}px;
      font-size: 1rem;
    `}
`;