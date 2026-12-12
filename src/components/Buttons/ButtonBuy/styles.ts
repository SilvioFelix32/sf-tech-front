import styled from "styled-components";
import { touchTargetMinPx } from "../../../styles/themes/breakpoints";

export const Wrapper = styled.div`
  display: flex;
  align-items: stretch;
  justify-content: center;
  width: 100%;
  height: 100%;
  min-height: 0;
`;

export const Button = styled.button`
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: ${touchTargetMinPx}px;
  height: auto;
  width: 100%;
  border-radius: 6px;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.background};
  background: ${({ theme }) => theme.colors.tertiary};
  border: 1px solid ${({ theme }) => theme.colors.background};
  transition: all 0.1s linear;
  transition-duration: 0.3s;

  &:hover {
    color: ${({ theme }) => theme.colors.text};
    background: ${({ theme }) => theme.colors.tertiary};
  }
`;

export const Content = styled.div`
  box-sizing: border-box;
  display: flex;
  align-items: stretch;
  justify-content: center;
  min-height: ${touchTargetMinPx}px;
  height: auto;
  width: 100%;
  overflow: hidden;
  border: solid 1px ${({ theme }) => theme.colors.tertiary};
  border-radius: 6px;
`;

export const ButtonAdd = styled.button`
  box-sizing: border-box;
  display: flex;
  flex: 1 1 0;
  align-items: center;
  justify-content: center;
  min-width: 0;
  min-height: 0;
  margin: 0;
  padding: 0;
  font-size: 0.8rem;
  background: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.tertiary};
  border-top-right-radius: 5px;
  border-bottom-right-radius: 5px;
  border: none;
  transition: background-color 0.2s ease, color 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.text};
    background: ${({ theme }) => theme.colors.secondary};
  }
`;

export const ButtonRemove = styled.button`
  box-sizing: border-box;
  display: flex;
  flex: 1 1 0;
  align-items: center;
  justify-content: center;
  min-width: 0;
  min-height: 0;
  margin: 0;
  padding: 0;
  font-weight: bold;
  font-size: 0.8rem;
  background: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.tertiary};
  border-top-left-radius: 5px;
  border-bottom-left-radius: 5px;
  border: none;
  transition: background-color 0.2s ease, color 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.text};
    background: ${({ theme }) => theme.colors.secondary};
  }
`;

export const Text = styled.div`
  box-sizing: border-box;
  display: flex;
  flex: 1 1 0;
  justify-content: center;
  align-items: center;
  min-width: 0;
  min-height: 0;
  margin: 0;
  padding: 0;
  font-size: 1rem;
  font-weight: bold;
  color: ${({ theme }) => theme.colors.text};
  background: ${({ theme }) => theme.colors.tertiary};
`;
