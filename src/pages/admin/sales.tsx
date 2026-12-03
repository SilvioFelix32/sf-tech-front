import { memo } from "react";
import {
  AdminWrapper,
  AdminTitle,
  AdminSubtitle,
  AdminContent,
} from "@/styles/pages/admin";
import {
  AdminSalesTable,
} from "../../components/Admin/Sale/AdminSalesTable";
import { AdminSalesStats } from "../../components/Admin/Sale/AdminSalesStats";
import { useAdminSales } from "../../hooks/useAdminSales";
import {
  ModalSaleDetails,
  ModalUpdateSaleStatus,
} from "../../components/Modals";

function AdminSales() {
  const {
    companyId,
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
  } = useAdminSales();

  return (
    <>
      <AdminWrapper>
        <AdminTitle>Administrar Vendas</AdminTitle>
        <AdminSubtitle>Acompanhe e gerencie todas as vendas da loja</AdminSubtitle>

        <AdminContent fullWidth>
          <AdminSalesStats
            totalVendas={totalVendas}
            totalFaturamento={totalFaturamento}
            entregues={entregues}
            pendentes={pendentes}
          />

          <AdminSalesTable
            isLoading={isLoading}
            salesCount={filteredSales.length}
            filteredSales={filteredSales}
            searchTerm={searchTerm}
            statusFilter={statusFilter}
            onSearchChange={setSearchTerm}
            onStatusFilterChange={setStatusFilter}
            onRowClick={handleRowClick}
            onUpdateStatusClick={handleUpdateStatusClick}
            setSelectedSaleId={setSelectedSaleId}
            setIsDetailsOpen={setIsDetailsOpen}
          />
        </AdminContent>
      </AdminWrapper>

      {selectedSaleId && (
        <ModalSaleDetails
          saleId={selectedSaleId}
          company_id={companyId}
          isOpen={isDetailsOpen}
          setIsOpen={setIsDetailsOpen}
          onUpdateStatusClick={(sale) => {
            setIsDetailsOpen(false);
            handleUpdateStatusClick(sale);
          }}
        />
      )}
      {updateSaleId && (
        <ModalUpdateSaleStatus
          saleId={updateSaleId}
          currentStatus={selectedSaleStatus}
          isOpen={isUpdateModalOpen}
          setIsOpen={setIsUpdateModalOpen}
          onUpdate={handleStatusUpdate}
        />
      )}
    </>
  );
}

export default memo(AdminSales);

