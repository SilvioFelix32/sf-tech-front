import styled from "styled-components";
import {
  Header,
  HeaderTitle,
  Footer,
  PrimaryButton,
} from "../Category/styles";
import { screenFromLg } from "../../../styles/media";

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  max-height: 100vh;
  padding: 16px;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  background-color: ${({ theme }) => theme.colors.background};
  box-sizing: border-box;

  @media ${screenFromLg} {

    padding: 20px;
    max-height: calc(100vh - 48px);
    }
`;

export const ContentBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 4px 0 12px;
  flex: 1;
  min-height: 0;
`;

export const TextBlock = styled.p`
  width: 100%;
  margin: 0;
  font-size: 1rem;
  font-weight: 400;
  color: ${({ theme }) => theme.colors.text};
  opacity: 0.95;
  line-height: 1.5;

  @media ${screenFromLg} {

    font-size: 1.2rem;
    }
`;

  export { Header, HeaderTitle, Footer, PrimaryButton };