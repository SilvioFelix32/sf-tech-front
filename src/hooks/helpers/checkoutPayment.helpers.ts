import { IAddress } from "../../interfaces/IDbUser";
import { ISaleItem, PaymentMethod } from "../../interfaces";
import { User } from "../../interfaces/IUser";
import { CartItemType } from "../../interfaces/ICart";

export type CheckoutPaymentMethodType = "credit" | "debit" | "pix" | null;

export const mapPaymentMethodToEnum = (
  method: CheckoutPaymentMethodType,
): PaymentMethod | undefined => {
  if (!method) return undefined;

  switch (method) {
    case "credit":
      return PaymentMethod.CREDIT_CARD;
    case "debit":
      return PaymentMethod.DEBIT_CARD;
    case "pix":
      return PaymentMethod.PIX;
    default:
      return undefined;
  }
};

export const mapCartItemsToSaleItems = (items: CartItemType[]): ISaleItem[] => {
  return items.map((item) => {
    const quantity = item.amount || 1;
    const itemPrice = item.price || 0;
    const itemDiscount = item.discount || 0;
    const totalValue = quantity * (itemPrice - itemDiscount);

    return {
      category_id: item.category_id || "",
      product_id: item.product_id,
      sku: item.sku || "",
      title: item.title || "",
      subtitle: item.subtitle || "",
      description: item.description || "",
      url_banner: item.urlBanner || "",
      quantity,
      total_value: Math.round(totalValue * 100) / 100,
    };
  });
};

export const getPrimaryAddress = (addresses: IAddress[]): IAddress | null => {
  if (addresses.length === 0) return null;

  const primaryAddress = addresses.find(
    (address) => address.address_preference === "Primary",
  );

  return primaryAddress || addresses[0] || null;
};

export const formatAddress = (address: IAddress | null, user: User): string => {
  const fullName = `${user.name || ""} ${user.lastName || ""}`.trim();

  if (!address) {
    return `Destinatário: ${fullName}\nEndereço não cadastrado`;
  }

  const addressTypeLabel =
    address.address_type === "House"
      ? "Residencial"
      : address.address_type === "Work"
        ? "Trabalho"
        : "Temporário";

  return `Destinatário: ${fullName} (${addressTypeLabel})\n${address.street}, ${address.number}\n${address.neighborhood} - ${address.city}\nCEP: ${address.cep}`;
};
