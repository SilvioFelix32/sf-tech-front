import styled, { css } from "styled-components";
import { touchTargetMinPx } from "../../styles/themes/breakpoints";

interface WrapperProps {
  $layout: "inline" | "stacked";
}

export const Wrapper = styled.div<WrapperProps>`
  width: 100%;
  min-height: ${touchTargetMinPx}px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  background-color: ${({ theme }) => theme.colors.background};

  ${({ $layout }) =>
    $layout === "inline" &&
    css`
      flex: 1;
      max-width: 420px;
      margin: 0 12px;
    `}
`;

export const InputContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  width: 100%;
  min-height: ${touchTargetMinPx}px;
  padding: 0 8px;
  box-sizing: border-box;

  > svg {
    color: ${({ theme }) => theme.colors.text};
    width: 22px;
    height: 22px;
    margin: 0 10px;
    flex-shrink: 0;
  }
`;

export const SearchInput = styled.input`
  border: none;
  outline: none;
  text-align: start;
  height: 100%;
  min-height: ${touchTargetMinPx}px;
  width: 100%;
  font-size: 1rem;
  color: ${({ theme }) => theme.colors.text};
  background-color: ${({ theme }) => theme.colors.background};
`;