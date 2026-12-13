import styled from "styled-components";

export const Wrapper = styled.button<{ $fullWidth?: boolean }>`
  display: flex;
  align-items: center;
  width: ${({ $fullWidth }) => ($fullWidth ? "100%" : "auto")};
  justify-content: ${({ $fullWidth }) => ($fullWidth ? "flex-start" : "center")};
  gap: ${({ $fullWidth }) => ($fullWidth ? "12px" : "0")};
  border: none;
  height: 50px;
  padding: 10px 16px;
  border-radius: ${({ $fullWidth }) => ($fullWidth ? "8px" : "0")};
  box-sizing: border-box;
  color: ${({ theme }) => theme.colors.primary};
  background-color: ${({ theme }) => theme.colors.tertiary};

  svg {
    height: 32px;
    width: 32px;
    transition: filter 0.2s;

    &:hover {
      filter: brightness(0.9);
    }
  }
`;

export const Content = styled.div`
  display: flex;
  position: relative;
  flex-shrink: 0;
`;

export const Text = styled.p`
  margin-left: 12px;
  font-size: 0.8rem;;
`;

export const FavoriteItems = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;

  position: absolute;
  border-radius: 100%;
  font-size: 0.85em;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.text};
  transform: translate(19px, -11px);
  background-color: ${({ theme }) => theme.colors.primary};
  width: 20px;
  height: 20px;
  margin: 3px;
`;

export const Icon = styled.div``;
