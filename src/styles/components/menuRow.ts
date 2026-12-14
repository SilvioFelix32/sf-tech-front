import { css } from "styled-components";
import { touchTargetMinPx } from "../themes/breakpoints";

export const menuRowControlStyles = css`
  width: 100%;
  min-height: ${touchTargetMinPx}px;
  height: auto;
  padding: 14px 4px;
  margin: 0;
  gap: 16px;
  justify-content: flex-start;
  align-items: center;
  border: none;
  border-radius: 0;
  border-bottom: 1px solid rgba(15, 23, 42, 0.08);
  background: transparent;
  color: ${({ theme }) => theme.colors.title};
  font-size: 1rem;
  font-weight: 600;
  text-align: left;
  box-sizing: border-box;

  svg {
    width: 24px;
    height: 24px;
    flex-shrink: 0;
    color: ${({ theme }) => theme.colors.title};
  }

  &:hover {
    filter: none;
    background: rgba(15, 23, 42, 0.04);
  }
`;