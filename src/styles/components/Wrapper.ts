import styled from "styled-components";
import { breakpointValues } from "../themes/breakpoints";

interface WrapperProps extends React.ButtonHTMLAttributes<HTMLDivElement> {
  display: string;
  alignItems: string;
  justifyContent: string;
  flexWrap: string;
  width?: string;
  height?: string;
  margin?: string;
}

export const Wrapper = styled.div<WrapperProps>`
  display: ${({ display }) => display};
  align-items: ${({ alignItems }) => alignItems};
  justify-content: ${({ justifyContent }) => justifyContent};
  flex-wrap: ${({ flexWrap }) => flexWrap};

  height: ${({ height }) => height};
  width: ${({ width }) => width || "100%"};

  background: ${({ theme }) => theme.colors.background};
  position: relative;
  box-shadow: rgba(0, 0, 0, 0.24) 0px 3px 8px;
  background-color: ${({ theme }) => theme.colors.background};

  @media (min-width: ${breakpointValues.lg}px) {
    width: ${({ width }) => width || "80%"};
    max-width: 1400px;
  }
`;

Wrapper.defaultProps = {
  display: "flex",
  alignItems: "flex-start",
  justifyContent: "flex-start",
  flexWrap: "wrap",
  width: "100%",
  height: "100%",
  margin: "0 auto",
};
