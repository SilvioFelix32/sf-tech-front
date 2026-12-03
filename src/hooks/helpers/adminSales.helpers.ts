import { AdminSalesStatusFilter, ISale } from "../../interfaces";

export const filterSalesByTermAndStatus = (
  sales: ISale[],
  searchTerm: string,
  statusFilter: AdminSalesStatusFilter,
): ISale[] => {
  const term = searchTerm.toLowerCase();

  return sales.filter((sale) => {
    const totalAsString = String(sale.total ?? "").toLowerCase();
    const matchesSearch =
      sale.sale_id.toLowerCase().includes(term) || totalAsString.includes(term);
    const matchesStatus = statusFilter === "all" || sale.status === statusFilter;

    return matchesSearch && matchesStatus;
  });
};
