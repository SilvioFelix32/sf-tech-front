import styled, { css, keyframes } from "styled-components";
import { touchTargetMinPx } from "../../styles/themes/breakpoints";
import { screenUntilLg } from "../../styles/media";

const slideInLeft = keyframes`
  from { transform: translateX(-100%); }
  to { transform: translateX(0); }
`;

const slideInRight = keyframes`
  from { transform: translateX(100%); }
  to { transform: translateX(0); }
`;

const slideInBottom = keyframes`
  from { transform: translateY(100%); }
  to { transform: translateY(0); }
`;

export const DrawerBackdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 200;
  background: rgba(0, 0, 0, 0.45);
  display: flex;
  align-items: stretch;
  justify-content: flex-start;
`;

interface DrawerPanelProps {
  $side: "left" | "right" | "bottom";
}

export const DrawerPanel = styled.div<DrawerPanelProps>`
  display: flex;
  flex-direction: column;
  max-height: 100%;
  background: ${({ theme }) => theme.colors.background};
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
  animation-duration: 0.25s;
  animation-timing-function: ease-out;
  animation-fill-mode: forwards;

  ${({ $side }) =>
    $side === "left" &&
    css`
      width: min(320px, 88vw);
      height: 100%;
      animation-name: ${slideInLeft};
    `}

  ${({ $side }) =>
    $side === "right" &&
    css`
      margin-left: auto;
      width: min(320px, 88vw);
      height: 100%;
      animation-name: ${slideInRight};
    `}

  ${({ $side }) =>
    $side === "bottom" &&
    css`
      margin-top: auto;
      width: 100%;
      max-height: 92vh;
      border-radius: 16px 16px 0 0;
      animation-name: ${slideInBottom};
    `}

  @media ${screenUntilLg} {

    width: 100%;
    max-width: 100%;
    }
`;

export const DrawerHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 16px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.tertiary};
  flex-shrink: 0;
`;

export const DrawerTitle = styled.h2`
  margin: 0;
  font-size: 1.125rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.title};
`;

export const DrawerCloseButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: ${touchTargetMinPx}px;
  min-height: ${touchTargetMinPx}px;
  padding: 0;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  color: ${({ theme }) => theme.colors.text};
  background: transparent;

  svg {
    width: 22px;
    height: 22px;
  }

  &:hover {
    background: rgba(0, 0, 0, 0.06);
  }
`;

export const DrawerBody = styled.div`
  flex: 1;
  overflow: auto;
  padding: 16px;
  -webkit-overflow-scrolling: touch;
`;