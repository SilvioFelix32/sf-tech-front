import styled from "styled-components";
import { Theme } from "../components/Theme";
import { screenFromLg, screenUntilLg } from "../../styles/media";

const HOME_CANVAS_LIGHT = "#F5F5F5";

export const HomeTheme = styled(Theme)`
  background: ${({ theme }) =>
    theme.title === "light" ? HOME_CANVAS_LIGHT : theme.colors.background};
`;

export const HomePageWrapper = styled.div`
  height: 100%;
  width: 100%;
  max-width: 100%;
  margin: 0 auto;
  padding: 0 16px;
  position: relative;
  box-sizing: border-box;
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

  @media ${screenFromLg} {

    flex-direction: row;
    align-items: flex-start;
    padding: 10px;
    gap: 0;
    }
`;

export const FilterSidebar = styled.div`
  display: flex;
  width: 100%;
  flex-direction: column;
  flex-shrink: 0;

  @media ${screenFromLg} {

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

  @media ${screenUntilLg} {

    justify-content: center;
    align-items: center;
    flex-direction: column;
    }
`;
