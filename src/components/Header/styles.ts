import styled, { css } from "styled-components";
import { touchTargetMinPx } from "../../styles/themes/breakpoints";
import { screenFromLg } from "../../styles/media";

interface HeaderContentProps {
  $hasSearchBar?: boolean;
}

export const HeaderWrapper = styled.header`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  background-color: ${({ theme }) => theme.colors.tertiary};
  position: sticky;
  top: 0;
  z-index: 100;
`;

export const HeaderContent = styled.div<HeaderContentProps>`
  width: 100%;
  max-width: 100%;
  min-height: 64px;
  padding: 8px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  box-sizing: border-box;

  @media ${screenFromLg} {
    width: 82%;
    max-width: 1400px;
    min-height: 80px;
    padding: 10px 20px;
    display: grid;
    align-items: center;
    gap: 16px 24px;

    ${({ $hasSearchBar }) =>
      $hasSearchBar
        ? css`
            grid-template-columns: minmax(0, 1fr) minmax(240px, 40%) minmax(0, 1fr);
          `
        : css`
            grid-template-columns: minmax(0, 1fr) auto;
          `}
  }
`;

export const DesktopLogoButton = styled.button`
  display: none;
  align-items: center;
  gap: 8px;
  border: none;
  outline: none;
  background: transparent;
  cursor: pointer;
  transition: opacity 0.2s ease, transform 0.2s ease;
  padding: 4px;
  border-radius: 4px;
  flex-shrink: 0;

  &:hover {
    opacity: 0.85;
    transform: scale(1.02);
  }

  &:active {
    transform: scale(0.98);
  }

  @media ${screenFromLg} {
    display: flex;
    grid-column: 1;
    justify-self: start;
  }
`;

export const MobileLogoButton = styled.button`
  display: flex;
  align-items: center;
  border: none;
  outline: none;
  background: transparent;
  cursor: pointer;
  transition: opacity 0.2s ease, transform 0.2s ease;
  padding: 4px;
  border-radius: 4px;
  flex-shrink: 0;
  min-width: ${touchTargetMinPx}px;
  min-height: ${touchTargetMinPx}px;
  justify-content: center;

  &:hover {
    opacity: 0.85;
    transform: scale(1.05);
  }

  &:active {
    transform: scale(0.95);
  }

  @media ${screenFromLg} {

    display: none;
    }
`;

export const LogoText = styled.span`
  color: ${({ theme }) => theme.colors.text};
  font-size: 0.875rem;
  font-weight: 500;
  opacity: 0.7;
  transition: opacity 0.2s ease;
  white-space: nowrap;

  ${DesktopLogoButton}:hover & {
    opacity: 1;
  }
`;

export const Text = styled.p`
  color: ${({ theme }) => theme.colors.text};
  font-weight: 500;
  font-size: 0.8rem;
`;

export const DesktopSearchBarSlot = styled.div`
  display: none;

  @media ${screenFromLg} {
    display: flex;
    grid-column: 2;
    justify-self: center;
    width: 100%;
    max-width: 100%;
  }
`;

export const DesktopHeaderEnd = styled.div<HeaderContentProps>`
  display: none;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;

  @media ${screenFromLg} {
    display: flex;
    grid-column: ${({ $hasSearchBar }) => ($hasSearchBar ? 3 : 2)};
    justify-self: end;
  }
`;

export const HeaderActions = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
`;

export const MobileMenuButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  margin-left: auto;
  min-width: ${touchTargetMinPx}px;
  min-height: ${touchTargetMinPx}px;
  padding: 0;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  color: ${({ theme }) => theme.colors.primary};
  background: transparent;

  svg {
    width: 28px;
    height: 28px;
  }

  &:hover {
    filter: brightness(0.95);
  }

  @media ${screenFromLg} {

    display: none;
    }
`;

export const MobileMenuSearch = styled.div`
  margin-bottom: 16px;
`;

export const MobileMenuNav = styled.nav`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  width: 100%;
  margin-top: 8px;
`;

export const MobileMenuRow = styled.button`
  display: flex;
  align-items: center;
  gap: 16px;
  width: 100%;
  min-height: ${touchTargetMinPx}px;
  padding: 14px 4px;
  border: none;
  border-bottom: 1px solid rgba(15, 23, 42, 0.08);
  border-radius: 0;
  background: transparent;
  color: ${({ theme }) => theme.colors.title};
  font-size: 1rem;
  font-weight: 600;
  text-align: left;
  cursor: pointer;
  box-sizing: border-box;

  svg {
    width: 24px;
    height: 24px;
    flex-shrink: 0;
    color: ${({ theme }) => theme.colors.title};
  }

  &:hover {
    background: rgba(15, 23, 42, 0.04);
  }
`;

export const AdminButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: ${touchTargetMinPx}px;
  min-height: ${touchTargetMinPx}px;
  padding: 10px;
  color: ${({ theme }) => theme.colors.primary};
  background-color: ${({ theme }) => theme.colors.tertiary};
  border: none;

  svg {
    height: 32px;
    width: 32px;
    transition: filter 0.2s;

    &:hover {
      filter: brightness(0.9);
    }
  }
`;