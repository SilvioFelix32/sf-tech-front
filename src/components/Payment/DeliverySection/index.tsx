import { useMemo, useState } from "react";
import { useQuery } from "react-query";
import { User } from "../../../interfaces/IUser";
import { IAddress } from "../../../interfaces/IDbUser";
import { addressService } from "../../../services/address-service";
import { getPrimaryAddress } from "../../../hooks/helpers/checkoutPayment.helpers";
import {
  SectionCard,
  SectionHeading,
  DeliveryTabs,
  DeliveryTab,
  AddressBox,
  AddressIcon,
  AddressContent,
  AddressLine,
  AddressLink,
  ShipmentBlockTitle,
  ShippingOptions,
  ShippingOption,
  ShippingOptionBody,
  ShippingOptionText,
  ShippingOptionTitle,
  ShippingOptionHint,
  ShippingOptionPrice,
  PickupPlaceholder,
} from "./styles";

interface DeliverySectionProps {
  user: User;
  onChangeAddress?: () => void;
}

type DeliveryMode = "shipping" | "pickup";

const WEEKDAYS = [
  "domingo",
  "segunda-feira",
  "terça-feira",
  "quarta-feira",
  "quinta-feira",
  "sexta-feira",
  "sábado",
];

function formatDeliveryDay(offsetDays: number): string {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);
  const dayName = WEEKDAYS[date.getDay()];
  return `Chegará ${dayName}`;
}

function getAddressTypeLabel(type: string): string {
  const labels: Record<string, string> = {
    House: "Residencial",
    Work: "Trabalho",
    Temporary: "Temporário",
  };
  return labels[type] || type;
}

export function DeliverySection({ user, onChangeAddress }: DeliverySectionProps) {
  const [deliveryMode, setDeliveryMode] = useState<DeliveryMode>("shipping");
  const [selectedShipping, setSelectedShipping] = useState("standard");

  const { data: addresses = [], isLoading } = useQuery<IAddress[]>(
    ["addresses", user?.user_id],
    () => {
      if (!user?.user_id) throw new Error("user_id não disponível");
      return addressService.findAll(user.user_id);
    },
    {
      enabled: !!user?.user_id,
      refetchOnMount: true,
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000,
      cacheTime: 30 * 60 * 1000,
    },
  );

  const primaryAddress = getPrimaryAddress(addresses);

  const shippingOptions = useMemo(
    () => [
      {
        id: "standard",
        title: formatDeliveryDay(5),
        hint: "Você ganha benefício na entrega padrão",
        price: "Grátis",
      },
      {
        id: "express",
        title: formatDeliveryDay(2),
        hint: "Entrega mais rápida para sua região",
        price: "Grátis",
      },
      {
        id: "flex",
        title: formatDeliveryDay(7),
        hint: "Agende o melhor dia para receber",
        price: "Grátis",
      },
    ],
    [],
  );

  return (
    <SectionCard>
      <SectionHeading>Forma de entrega</SectionHeading>

      <DeliveryTabs role="tablist" aria-label="Modalidade de entrega">
        <DeliveryTab
          type="button"
          role="tab"
          $active={deliveryMode === "shipping"}
          aria-selected={deliveryMode === "shipping"}
          onClick={() => setDeliveryMode("shipping")}
        >
          Frete
        </DeliveryTab>
        <DeliveryTab
          type="button"
          role="tab"
          $active={deliveryMode === "pickup"}
          aria-selected={deliveryMode === "pickup"}
          onClick={() => setDeliveryMode("pickup")}
        >
          Retirada
        </DeliveryTab>
      </DeliveryTabs>

      {deliveryMode === "pickup" ? (
        <PickupPlaceholder>
          Retirada em loja parceira estará disponível em breve. Continue com
          frete para finalizar sua compra.
        </PickupPlaceholder>
      ) : (
        <>
          <AddressBox>
            <AddressIcon aria-hidden>📍</AddressIcon>
            <AddressContent>
              {isLoading ? (
                <AddressLine>Carregando endereço...</AddressLine>
              ) : primaryAddress ? (
                <>
                  <AddressLine>
                    Envio para {primaryAddress.street}, {primaryAddress.number}
                  </AddressLine>
                  <AddressLine>
                    {primaryAddress.neighborhood} - {primaryAddress.city}
                  </AddressLine>
                  <AddressLine>
                    {user.name} {user.lastName} (
                    {getAddressTypeLabel(primaryAddress.address_type)}) · CEP{" "}
                    {primaryAddress.cep}
                  </AddressLine>
                </>
              ) : (
                <AddressLine>Nenhum endereço cadastrado.</AddressLine>
              )}
              {onChangeAddress && (
                <AddressLink type="button" onClick={onChangeAddress}>
                  Alterar endereço
                </AddressLink>
              )}
            </AddressContent>
          </AddressBox>

          <ShipmentBlockTitle>Envio 1</ShipmentBlockTitle>
          <ShippingOptions>
            {shippingOptions.map((option) => (
              <ShippingOption
                key={option.id}
                $selected={selectedShipping === option.id}
              >
                <input
                  type="radio"
                  name="shipping-option"
                  value={option.id}
                  checked={selectedShipping === option.id}
                  onChange={() => setSelectedShipping(option.id)}
                />
                <ShippingOptionBody>
                  <ShippingOptionText>
                    <ShippingOptionTitle>{option.title}</ShippingOptionTitle>
                    <ShippingOptionHint>{option.hint}</ShippingOptionHint>
                  </ShippingOptionText>
                  <ShippingOptionPrice>{option.price}</ShippingOptionPrice>
                </ShippingOptionBody>
              </ShippingOption>
            ))}
          </ShippingOptions>
        </>
      )}
    </SectionCard>
  );
}