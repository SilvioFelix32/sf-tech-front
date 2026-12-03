import { useMemo, useState } from "react";
import { useQuery, useQueryClient } from "react-query";
import { saleService } from "../services/sale-service";
import { environment } from "../config/environment";
import { AdminSalesStatusFilter, ISale, SaleStatus } from "../interfaces";
import { filterSalesByTermAndStatus } from "./helpers/adminSales.helpers";

interface UseAdminSalesResult {
  companyId: string;
  sales: ISale[];
  isLoading: boolean;
  filteredSales: ISale[];
  totalVendas: number;
  totalFaturamento: number;
  entregues: number;
  pendentes: number;
  selectedSaleId: string | null;
  isDetailsOpen: boolean;
  updateSaleId: string | null;
  isUpdateModalOpen: boolean;
  selectedSaleStatus: SaleStatus | undefined;
  searchTerm: string;
  statusFilter: AdminSalesStatusFilter;
  setSelectedSaleId: (saleId: string | null) => void;
  setIsDetailsOpen: (isOpen: boolean) => void;
  setSearchTerm: (term: string) => void;
  setStatusFilter: (filter: AdminSalesStatusFilter) => void;
  setIsUpdateModalOpen: (isOpen: boolean) => void;
  handleRowClick: (sale: ISale) => void;
  handleUpdateStatusClick: (sale: ISale) => void;
  handleStatusUpdate: () => void;
}

export const useAdminSales = (): UseAdminSalesResult => {
  const queryClient = useQueryClient();
  const [selectedSaleId, setSelectedSaleId] = useState<string | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [updateSaleId, setUpdateSaleId] = useState<string | null>(null);
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const [selectedSaleStatus, setSelectedSaleStatus] = useState<
    SaleStatus | undefined
  >(undefined);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<AdminSalesStatusFilter>("all");
  const companyId = environment.companyId;

  const { data: sales = [], isLoading } = useQuery<ISale[]>(
    ["sales", companyId],
    () => saleService.getAll(companyId),
    {
      keepPreviousData: true,
      refetchOnMount: false,
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000,
      cacheTime: 30 * 60 * 1000,
      enabled: !!companyId,
    },
  );

  const filteredSales = useMemo(
    () => filterSalesByTermAndStatus(sales, searchTerm, statusFilter),
    [sales, searchTerm, statusFilter],
  );

  const totalVendas = sales.length;
  const totalFaturamento = sales.reduce(
    (accumulator, current) => accumulator + Number(current.total ?? 0),
    0,
  );
  const entregues = sales.filter(
    (sale) => sale.status === SaleStatus.DELIVERED,
  ).length;
  const pendentes = sales.filter(
    (sale) => sale.status === SaleStatus.UNDER_REVIEW,
  ).length;

  const handleRowClick = (sale: ISale): void => {
    setSelectedSaleId(sale.sale_id);
    setIsDetailsOpen(true);
  };

  const handleUpdateStatusClick = (sale: ISale): void => {
    setUpdateSaleId(sale.sale_id);
    setSelectedSaleStatus(sale.status);
    setIsUpdateModalOpen(true);
  };

  const handleStatusUpdate = (): void => {
    queryClient.invalidateQueries(["sales", companyId]);
    setIsUpdateModalOpen(false);
  };

  return {
    companyId,
    sales,
    isLoading,
    filteredSales,
    totalVendas,
    totalFaturamento,
    entregues,
    pendentes,
    selectedSaleId,
    isDetailsOpen,
    updateSaleId,
    isUpdateModalOpen,
    selectedSaleStatus,
    searchTerm,
    statusFilter,
    setSelectedSaleId,
    setIsDetailsOpen,
    setSearchTerm,
    setStatusFilter,
    setIsUpdateModalOpen,
    handleRowClick,
    handleUpdateStatusClick,
    handleStatusUpdate,
  };
};
