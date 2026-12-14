import styled from "styled-components";
import { Theme } from "../components/Theme";
import { screenFromLg } from "../media";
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
  padding: 0 8px;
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