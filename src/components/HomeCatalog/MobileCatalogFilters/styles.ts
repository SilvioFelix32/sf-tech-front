import styled from "styled-components";
import { screenFromLg } from "../../../styles/media";
import { touchTargetMinPx } from "../../../styles/themes/breakpoints";

export const MobileFilterBar = styled.div`
  display: block;
  position: sticky;
  top: 64px;
  z-index: 90;
  width: 100%;
  background-color: ${({ theme }) => theme.colors.background};
  border-bottom: 1px solid rgba(0, 0, 0, 0.08);
  box-shadow: 0 1px 0 rgba(0, 0, 0, 0.04);

  @media ${screenFromLg} {
    display: none;
  }
`;

export const MobileFilterBarInner = styled.div`
  display: flex;
  align-items: center;
  width: 100%;
  min-height: 48px;
  box-sizing: border-box;
`;

export const MobileFilterPillsScroll = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1;
  min-width: 0;
  overflow-x: auto;
  padding: 8px 12px;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
`;

export const MobileFilterPill = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
  min-height: 36px;
  padding: 0 14px;
  border-radius: 999px;
  border: 1px solid rgba(0, 0, 0, 0.12);
  background: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text};
  font-size: 0.8125rem;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;

  svg {
    width: 16px;
    height: 16px;
    opacity: 0.65;
  }
`;

export const MobileFilterBarDivider = styled.div`
  width: 1px;
  align-self: stretch;
  min-height: 32px;
  margin: 8px 0;
  background: rgba(0, 0, 0, 0.12);
  flex-shrink: 0;
`;

export const MobileFilterOpenButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  flex-shrink: 0;
  min-width: ${touchTargetMinPx}px;
  min-height: ${touchTargetMinPx}px;
  padding: 0 14px;
  border: none;
  background: transparent;
  color: ${({ theme }) => theme.colors.text};
  font-size: 0.8125rem;
  font-weight: 600;
  cursor: pointer;

  svg {
    width: 20px;
    height: 20px;
  }
`;

export const FilterSheetBackdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 210;
  background: rgba(0, 0, 0, 0.45);
  display: flex;
  align-items: flex-end;
  justify-content: center;
`;

export const FilterSheetPanel = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  max-height: 88vh;
  background: ${({ theme }) => theme.colors.background};
  border-radius: 16px 16px 0 0;
  overflow: hidden;
`;

export const FilterSheetBody = styled.div`
  display: flex;
  flex: 1;
  min-height: 0;
  max-height: calc(88vh - 64px);
`;

export const FilterSheetNav = styled.nav`
  display: flex;
  flex-direction: column;
  width: 38%;
  max-width: 140px;
  flex-shrink: 0;
  background: #f5f5f5;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
`;

interface FilterSheetNavItemProps {
  $active?: boolean;
}

export const FilterSheetNavItem = styled.button<FilterSheetNavItemProps>`
  display: flex;
  align-items: center;
  min-height: ${touchTargetMinPx}px;
  padding: 12px 14px;
  border: none;
  border-left: 3px solid
    ${({ theme, $active }) => ($active ? theme.colors.tertiary : "transparent")};
  background: ${({ $active }) => ($active ? "#ffffff" : "transparent")};
  color: ${({ theme, $active }) =>
    $active ? theme.colors.tertiary : theme.colors.text};
  font-size: 0.8125rem;
  font-weight: ${({ $active }) => ($active ? 600 : 400)};
  text-align: left;
  cursor: pointer;
`;

export const FilterSheetContent = styled.div`
  flex: 1;
  min-width: 0;
  overflow-y: auto;
  padding: 12px 16px;
  -webkit-overflow-scrolling: touch;
  background: ${({ theme }) => theme.colors.background};
`;

export const FilterSheetFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 16px calc(12px + env(safe-area-inset-bottom, 0px));
  border-top: 1px solid rgba(0, 0, 0, 0.08);
  background: ${({ theme }) => theme.colors.background};
`;

export const FilterSheetClearButton = styled.button`
  min-height: ${touchTargetMinPx}px;
  padding: 0 8px;
  border: none;
  background: transparent;
  color: ${({ theme }) => theme.colors.text};
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  opacity: 0.85;
`;

export const FilterSheetApplyButton = styled.button`
  flex: 1;
  max-width: 220px;
  min-height: ${touchTargetMinPx}px;
  margin-left: auto;
  padding: 0 20px;
  border: none;
  border-radius: 8px;
  background: ${({ theme }) => theme.colors.tertiary};
  color: ${({ theme }) => theme.colors.background};
  font-size: 0.9375rem;
  font-weight: 600;
  cursor: pointer;
`;