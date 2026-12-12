import styled from "styled-components";

export const PaymentPage = styled.div`
  width: 100%;
  min-height: calc(100vh - 140px);
  background: #ededed;
  padding: 24px 16px 40px;

  @media (min-width: 768px) {
    padding: 32px 24px 48px;
  }
`;

export const PaymentContainer = styled.div`
  width: 100%;
  max-width: 1180px;
  margin: 0 auto;
`;

export const PageHeading = styled.h1`
  margin: 0 0 20px;
  font-size: 1.5rem;
  font-weight: 400;
  color: ${({ theme }) => theme.colors.text};
`;

export const LayoutGrid = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;

  @media (min-width: 1024px) {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 320px;
    gap: 24px;
    align-items: start;
  }
`;

export const MainColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
`;

export const SidebarColumn = styled.div`
  width: 100%;
  min-width: 0;
`;

export const OverviewCard = styled.section`
  background: #fff;
  border-radius: 6px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
  padding: 20px 24px;
`;

export const AlertCard = styled(OverviewCard)`
  border: 1px solid rgba(239, 68, 68, 0.35);
`;

export const AlertText = styled.p`
  margin: 0 0 16px;
  font-size: 0.95rem;
  font-weight: 500;
  color: #c53030;
`;

export const OutlineButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 10px 18px;
  border-radius: 6px;
  border: 1px solid ${({ theme }) => theme.colors.tertiary};
  background: transparent;
  color: ${({ theme }) => theme.colors.tertiary};
  font-weight: 600;
  cursor: pointer;

  &:hover {
    background: ${({ theme }) => theme.colors.tertiary};
    color: #fff;
  }
`;

export const LoadingText = styled.p`
  margin: 0;
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.text};
  opacity: 0.7;
`;

export const LoginWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 500px;
  padding: 20px;
  background: #ededed;
`;

export const LoginTitle = styled.h2`
  color: ${({ theme }) => theme.colors.title};
  font-size: 1.5rem;
  font-weight: 500;
  margin: 0 0 24px 0;
  line-height: 1.4;
  text-align: center;

  @media (min-width: 768px) {
    font-size: 1.75rem;
  }
`;

export const LoginButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  max-width: 300px;
  margin-top: 8px;
  padding: 14px 24px;
  border-radius: 8px;
  border: none;
  background-color: ${({ theme }) => theme.colors.tertiary};
  color: #fff;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: filter 0.2s ease;

  &:hover {
    filter: brightness(0.95);
  }

  @media (min-width: 768px) {
    max-width: 350px;
    padding: 16px 32px;
  }
`;

/* Legacy exports used by ClientDelivery — keep minimal */
export const DeliveryInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const DeliveryRecipient = styled.h3`
  color: ${({ theme }) => theme.colors.title};
  font-size: 1rem;
  font-weight: 700;
  margin: 0 0 8px 0;
`;

export const DeliveryText = styled.p`
  color: ${({ theme }) => theme.colors.tertiary};
  font-size: 1rem;
  font-weight: 400;
  margin: 0;
  line-height: 1.5;
`;