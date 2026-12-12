import styled from "styled-components";

export const SectionCard = styled.section`
  background: #fff;
  border-radius: 6px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
  padding: 20px 24px;
  width: 100%;
`;

export const SectionHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
`;

export const SectionHeading = styled.h2`
  margin: 0;
  font-size: 1.25rem;
  font-weight: 400;
  color: ${({ theme }) => theme.colors.text};
`;

export const SectionLink = styled.span`
  font-size: 0.8rem;
  color: ${({ theme }) => theme.colors.tertiary};
  opacity: 0.85;
`;

export const MethodList = styled.div`
  display: flex;
  flex-direction: column;
`;

export const MethodOption = styled.button<{ $selected: boolean }>`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  width: 100%;
  padding: 16px 4px;
  border: none;
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
  background: transparent;
  text-align: left;
  cursor: pointer;

  &:last-of-type {
    border-bottom: none;
  }

  &:hover {
    background: rgba(0, 0, 0, 0.02);
  }
`;

export const RadioMark = styled.span<{ $checked: boolean }>`
  width: 18px;
  height: 18px;
  margin-top: 2px;
  border-radius: 50%;
  border: 2px solid
    ${({ $checked, theme }) =>
      $checked ? theme.colors.tertiary : "rgba(0, 0, 0, 0.25)"};
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  &::after {
    content: "";
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: ${({ theme }) => theme.colors.tertiary};
    opacity: ${({ $checked }) => ($checked ? 1 : 0)};
  }
`;

export const MethodContent = styled.div`
  flex: 1;
  min-width: 0;
`;

export const MethodTitleRow = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
`;

export const MethodTitle = styled.span`
  font-size: 0.95rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
`;

export const MethodBadge = styled.span`
  padding: 2px 8px;
  border-radius: 4px;
  background: #3483fa;
  color: #fff;
  font-size: 0.65rem;
  font-weight: 700;
`;

export const MethodDescription = styled.p`
  margin: 6px 0 0;
  font-size: 0.8rem;
  line-height: 1.4;
  color: ${({ theme }) => theme.colors.text};
  opacity: 0.75;
`;

export const MethodFormPanel = styled.div`
  margin-top: 8px;
  padding: 16px 0 8px 30px;
  border-top: 1px solid rgba(0, 0, 0, 0.06);
`;