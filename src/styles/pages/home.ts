import styled from "styled-components";
import { Theme } from "../components/Theme";
import { screenFromLg } from "../media";
import { touchTargetMinPx } from "../themes/breakpoints";

const HOME_CANVAS_LIGHT = "#F5F5F5";

export const HomeTheme = styled(Theme)`
  background: ${({ theme }) =>
    theme.title === "light" ? HOME_CANVAS_LIGHT : theme.colors.background};
  overflow-x: hidden;
`;

export const HomePageWrapper = styled.div`
  height: 100%;
  width: 100%;
  max-width: 100%;
  margin: 0 auto;
  padding: 0 16px;
  position: relative;
  box-sizing: border-box;
  overflow-x: hidden;
  background-color: ${({ theme }) =>
    theme.title === "light" ? HOME_CANVAS_LIGHT : theme.colors.background};

  @media ${screenFromLg} {
    width: 80%;
    max-width: 1400px;
    padding: 0;
  }
`;

export const HomeContent = styled.div`
  width: 100%;
  min-height: 76.7vh;
  padding: 10px 0;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  justify-content: flex-start;
  gap: 16px;
  box-sizing: border-box;

  @media ${screenFromLg} {
    flex-direction: row;
    align-items: flex-start;
    padding: 10px;
    gap: 16px;
  }
`;

export const DesktopFilterSidebar = styled.aside`
  display: none;
  width: 100%;
  flex-direction: column;
  flex-shrink: 0;
  gap: 12px;
  min-width: 0;

  @media ${screenFromLg} {
    display: flex;
    width: 272px;
  }
`;

/** @deprecated Use DesktopFilterSidebar */
export const FilterSidebar = DesktopFilterSidebar;

export const MobileFiltersToolbar = styled.div`
  display: flex;
  width: 100%;
  justify-content: flex-start;
  align-items: center;
  padding: 4px 0 8px;
  box-sizing: border-box;

  @media ${screenFromLg} {
    display: none;
  }
`;

export const OpenFiltersButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: ${touchTargetMinPx}px;
  padding: 0 16px;
  border-radius: 8px;
  border: 1px solid ${({ theme }) => theme.colors.tertiary};
  background: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.tertiary};
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.tertiary};
    color: ${({ theme }) => theme.colors.background};
  }
`;

export const MobileFilterStack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
`;

export const ProductListSection = styled.section`
  width: 100%;
  min-width: 0;
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  justify-content: flex-start;
  box-sizing: border-box;
`;