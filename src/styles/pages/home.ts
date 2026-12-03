import styled from "styled-components";
import { Theme } from "../components/Theme";

const HOME_CANVAS_LIGHT = "#F5F5F5";

export const HomeTheme = styled(Theme)`
  background: ${({ theme }) =>
    theme.title === "light" ? HOME_CANVAS_LIGHT : theme.colors.background};
`;

export const HomePageWrapper = styled.div`
  height: 100%;
  width: 100%;
  margin: 0 auto;
  position: relative;
  background-color: ${({ theme }) =>
    theme.title === "light" ? HOME_CANVAS_LIGHT : theme.colors.background};

  @media (min-width: 768px) and (max-width: 1280px) {
    width: 81.6%;
  }
  @media (min-width: 1281px) and (max-width: 2560px) {
    width: 79.9%;
  }
`;

export const HomeContent = styled.div`
  width: 100%;
  min-height: 76.7vh;
  padding: 10px;
  display: flex;
  align-items: flex-start;
  justify-content: flex-start;

  @media screen and (max-width: 1200px) {
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }
`;

export const FilterSidebar = styled.div`
  display: flex;
  width: 100%;
  flex-direction: column;
  flex-shrink: 0;

  @media screen and (min-width: 1025px) {
    width: 272px;
  }
`;

export const ProductListSection = styled.div`
  height: 100%;
  width: 100%;
  min-width: 0;
  flex: 1;
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: flex-start;
  align-items: flex-start;

  @media screen and (max-width: 1200px) {
    justify-content: center;
    align-items: center;
    flex-direction: column;
  }
`;
