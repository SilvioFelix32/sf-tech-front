import styled from "styled-components";
import { touchTargetMinPx } from "../../styles/themes/breakpoints";
import { screenFromLg } from "../../styles/media";

export const Wrapper = styled.div`
  display: none;
  width: 100%;
  height: 48px;
  padding: 0 16px;
  align-items: center;
  justify-content: flex-end;
  box-sizing: border-box;

  @media ${screenFromLg} {

    display: flex;
    height: 60px;
    padding: 0 25px;
    }
`;

export const Navigation = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  width: 90%;

  a {
    display: flex;
    align-items: center;
    justify-content: center;
    min-width: ${touchTargetMinPx}px;
    min-height: ${touchTargetMinPx}px;
    margin: 0 5px;
    color: ${({ theme }) => theme.colors.text};

    svg {
      height: 28px;
      width: 28px;
      color: ${({ theme }) => theme.colors.tertiary};
      background-color: ${({ theme }) => theme.colors.background};

      &:hover {
        color: ${({ theme }) => theme.colors.quaternary};
      }
    }
  }
`;
