import { CardForm } from "../Card";
import { PixForm } from "../Pix";
import { User } from "../../../interfaces/IUser";
import {
  SectionCard,
  SectionHeader,
  SectionHeading,
  SectionLink,
  MethodList,
  MethodOption,
  RadioMark,
  MethodContent,
  MethodTitleRow,
  MethodTitle,
  MethodBadge,
  MethodDescription,
  MethodFormPanel,
} from "./styles";

export type PaymentMethodType = "credit" | "debit" | "pix" | null;

interface PaymentMethodSelectorProps {
  user: User;
  selectedMethod: PaymentMethodType;
  onMethodSelect: (method: PaymentMethodType) => void;
}

const PAYMENT_METHODS: {
  id: Exclude<PaymentMethodType, null>;
  title: string;
  description: string;
  badge?: string;
}[] = [
  {
    id: "credit",
    title: "Cartão de crédito",
    description: "Parcele em até 12x sem juros no cartão.",
    badge: "RECOMENDADO",
  },
  {
    id: "debit",
    title: "Cartão de débito",
    description: "Pagamento à vista com débito em conta.",
  },
  {
    id: "pix",
    title: "Pix",
    description: "Aprovação imediata após o pagamento.",
  },
];

export function PaymentMethodSelector({
  user,
  selectedMethod,
  onMethodSelect,
}: PaymentMethodSelectorProps) {
  const handleSelect = (method: Exclude<PaymentMethodType, null>) => {
    onMethodSelect(selectedMethod === method ? null : method);
  };

  return (
    <SectionCard>
      <SectionHeader>
        <SectionHeading>Meios de pagamento</SectionHeading>
        <SectionLink>Escolha uma opção</SectionLink>
      </SectionHeader>

      <MethodList role="radiogroup" aria-label="Meios de pagamento">
        {PAYMENT_METHODS.map((method) => {
          const isSelected = selectedMethod === method.id;

          return (
            <MethodOption
              key={method.id}
              type="button"
              $selected={isSelected}
              role="radio"
              aria-checked={isSelected}
              onClick={() => handleSelect(method.id)}
            >
              <RadioMark $checked={isSelected} aria-hidden />
              <MethodContent>
                <MethodTitleRow>
                  <MethodTitle>{method.title}</MethodTitle>
                  {method.badge && <MethodBadge>{method.badge}</MethodBadge>}
                </MethodTitleRow>
                <MethodDescription>{method.description}</MethodDescription>
              </MethodContent>
            </MethodOption>
          );
        })}
      </MethodList>

      {selectedMethod === "credit" && (
        <MethodFormPanel>
          <CardForm user={user} />
        </MethodFormPanel>
      )}
      {selectedMethod === "debit" && (
        <MethodFormPanel>
          <CardForm user={user} />
        </MethodFormPanel>
      )}
      {selectedMethod === "pix" && (
        <MethodFormPanel>
          <PixForm />
        </MethodFormPanel>
      )}
    </SectionCard>
  );
}