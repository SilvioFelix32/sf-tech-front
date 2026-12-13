import styled from "styled-components";

export const Wrapper = styled.div<{ $fullWidth?: boolean }>`
  width: ${({ $fullWidth }) => ($fullWidth ? "100%" : "auto")};

  .Wrapper {
    width: ${({ $fullWidth }) => ($fullWidth ? "100%" : "auto")};
    height: ${({ $fullWidth }) => ($fullWidth ? "auto" : "50px")};
  }

  .Button {
    display: flex;
    align-items: center;
    justify-content: ${({ $fullWidth }) => ($fullWidth ? "flex-start" : "center")};
    width: ${({ $fullWidth }) => ($fullWidth ? "100%" : "auto")};
    color: ${({ theme }) => theme.colors.primary};
    background-color: ${({ theme }) => theme.colors.tertiary};
    outline: none;
    border: none;
  }

  .DropMenu {
    background-color: ${({ theme }) => theme.colors.tertiary};
    outline: none;
    border: none;
  }

  .OptionBtn {
    display: flex;
    align-items: center;
    justify-content: space-between;
    cursor: pointer;
    background-color: ${({ theme }) => theme.colors.tertiary};

    transition: filter 0.2s;

    &:hover {
      filter: brightness(0.9);
    }
  }
`;

export const Button = styled.div<{ $fullWidth?: boolean }>`
  cursor: pointer;
  display: flex;
  align-items: center;
  height: 50px;
  width: ${({ $fullWidth }) => ($fullWidth ? "100%" : "100%")};
  padding: 10px 16px;
  gap: ${({ $fullWidth }) => ($fullWidth ? "8px" : "0")};
  border-radius: ${({ $fullWidth }) => ($fullWidth ? "8px" : "0")};
  box-sizing: border-box;
  color: ${({ theme }) => theme.colors.primary};
  background-color: ${({ theme }) => theme.colors.tertiary};
  font-size: 0.8rem;
  outline: none;
  border: none;
`;

export const Svg = styled.div`
  height: 50px;
  svg {
    height: 32px;
    width: 32px;
    transition: filter 0.2s;
  }

  &:hover {
    filter: brightness(0.9);
  }
`;

export const Text = styled.p`
  margin-top: 7px;
  margin-left: 3px;
  color: ${({ theme }) => theme.colors.primary};
  font-size: 0.8rem;
`;
