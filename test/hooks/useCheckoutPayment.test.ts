import {
  formatAddress,
  getPrimaryAddress,
  mapCartItemsToSaleItems,
  mapPaymentMethodToEnum,
} from "../../src/hooks/helpers/checkoutPayment.helpers";
import { PaymentMethod } from "../../src/interfaces";
import { IAddress } from "../../src/interfaces/IDbUser";
import { User } from "../../src/interfaces/IUser";

describe("useCheckoutPayment helpers", () => {
  it("maps payment method to enum", () => {
    expect(mapPaymentMethodToEnum("credit")).toBe(PaymentMethod.CREDIT_CARD);
    expect(mapPaymentMethodToEnum("debit")).toBe(PaymentMethod.DEBIT_CARD);
    expect(mapPaymentMethodToEnum("pix")).toBe(PaymentMethod.PIX);
    expect(mapPaymentMethodToEnum(null)).toBeUndefined();
  });

  it("maps cart items with rounded total_value", () => {
    const items = [
      {
        product_id: "p-1",
        category_id: "c-1",
        sku: "sku-1",
        title: "Notebook",
        subtitle: "Gamer",
        description: "Desc",
        urlBanner: "img",
        amount: 2,
        price: 1999.99,
        discount: 100,
      },
    ];

    const [mappedItem] = mapCartItemsToSaleItems(items);
    expect(mappedItem.quantity).toBe(2);
    expect(mappedItem.total_value).toBe(3799.98);
  });

  it("returns primary address first", () => {
    const addresses: IAddress[] = [
      {
        address_id: "a-1",
        user_id: "u-1",
        address_type: "House",
        address_preference: "Secondary",
        street: "Rua A",
        number: "10",
        neighborhood: "Centro",
        city: "SP",
        cep: "00000-000",
      },
      {
        address_id: "a-2",
        user_id: "u-1",
        address_type: "Work",
        address_preference: "Primary",
        street: "Rua B",
        number: "20",
        neighborhood: "Bairro B",
        city: "SP",
        cep: "11111-111",
      },
    ];

    expect(getPrimaryAddress(addresses)?.address_id).toBe("a-2");
  });

  it("formats address safely without full user data", () => {
    const user: User = { name: "Ana", lastName: "Silva" };
    const formatted = formatAddress(null, user);

    expect(formatted).toContain("Destinatário: Ana Silva");
    expect(formatted).toContain("Endereço não cadastrado");
  });
});
