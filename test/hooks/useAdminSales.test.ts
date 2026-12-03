import { filterSalesByTermAndStatus } from "../../src/hooks/helpers/adminSales.helpers";
import { ISale, PaymentMethod, SaleStatus } from "../../src/interfaces";

const salesMock: ISale[] = [
  {
    sale_id: "sale-1",
    company_id: "cmp",
    user_id: "usr",
    total: 100,
    items: [],
    payment_method: PaymentMethod.PIX,
    status: SaleStatus.UNDER_REVIEW,
    created_at: "2026-01-01T10:00:00.000Z",
  },
  {
    sale_id: "sale-2",
    company_id: "cmp",
    user_id: "usr",
    total: 200,
    items: [],
    payment_method: PaymentMethod.CREDIT_CARD,
    status: SaleStatus.DELIVERED,
    created_at: "2026-01-02T10:00:00.000Z",
  },
];

describe("useAdminSales helpers", () => {
  it("filters by status", () => {
    const filtered = filterSalesByTermAndStatus(
      salesMock,
      "",
      SaleStatus.DELIVERED,
    );

    expect(filtered).toHaveLength(1);
    expect(filtered[0].sale_id).toBe("sale-2");
  });

  it("filters by search term on sale id", () => {
    const filtered = filterSalesByTermAndStatus(salesMock, "sale-1", "all");
    expect(filtered).toHaveLength(1);
    expect(filtered[0].sale_id).toBe("sale-1");
  });
});
