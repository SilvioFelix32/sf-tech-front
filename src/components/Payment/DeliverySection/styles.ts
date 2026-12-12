import styled from "styled-components";

export const SectionCard = styled.section`
  background: #fff;
  border-radius: 6px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
  padding: 20px 24px;
  width: 100%;
`;

export const SectionHeading = styled.h2`
  margin: 0 0 16px;
  font-size: 1.25rem;
  font-weight: 400;
  color: ${({ theme }) => theme.colors.text};
`;

export const DeliveryTabs = styled.div`
  display: inline-flex;
  border: 1px solid rgba(0, 0, 0, 0.12);
  border-radius: 6px;
  overflow: hidden;
  margin-bottom: 16px;
`;

export const DeliveryTab = styled.button<{ $active: boolean }>`
  border: none;
  padding: 10px 20px;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  background: ${({ $active }) => ($active ? "#fff" : "#f5f5f5")};
  color: ${({ $active, theme }) =>
    $active ? theme.colors.tertiary : theme.colors.text};
  box-shadow: ${({ $active, theme }) =>
    $active ? `inset 0 0 0 2px ${theme.colors.tertiary}` : "none"};

  &:not(:last-child) {
    border-right: 1px solid rgba(0, 0, 0, 0.08);
  }
`;

export const AddressBox = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 14px 16px;
  border-radius: 6px;
  border: 1px solid #b8d4ff;
  background: #f0f7ff;
  margin-bottom: 20px;
`;

export const AddressIcon = styled.span`
  font-size: 1.1rem;
  line-height: 1;
  margin-top: 2px;
`;

export const AddressContent = styled.div`
  flex: 1;
  min-width: 0;
`;

export const AddressLine = styled.p`
  margin: 0;
  font-size: 0.875rem;
  line-height: 1.45;
  color: ${({ theme }) => theme.colors.text};
`;

export const AddressLink = styled.button`
  margin-top: 6px;
  padding: 0;
  border: none;
  background: none;
  color: ${({ theme }) => theme.colors.tertiary};
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
`;

export const ShipmentBlockTitle = styled.h3`
  margin: 0 0 12px;
  font-size: 1rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
`;

export const ShippingOptions = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0;
`;

export const ShippingOption = styled.label<{ $selected: boolean }>`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 14px 4px;
  cursor: pointer;
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);

  &:last-child {
    border-bottom: none;
  }

  input {
    margin-top: 4px;
    accent-color: ${({ theme }) => theme.colors.tertiary};
  }
`;

export const ShippingOptionBody = styled.div`
  flex: 1;
  display: flex;
  justify-content: space-between;
  gap: 12px;
  align-items: flex-start;
`;

export const ShippingOptionText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const ShippingOptionTitle = styled.span`
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.text};
`;

export const ShippingOptionHint = styled.span`
  font-size: 0.8rem;
  color: #00a650;
  font-weight: 500;
`;

export const ShippingOptionPrice = styled.span`
  font-size: 0.9rem;
  font-weight: 600;
  color: #00a650;
  white-space: nowrap;
`;

export const PickupPlaceholder = styled.p`
  margin: 0;
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.text};
  opacity: 0.75;
`;