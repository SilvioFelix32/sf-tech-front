import { useState } from "react";
import { useQuery, useQueryClient } from "react-query";
import Swal from "sweetalert2";
import { useAuth } from "./useAuth";
import { addressService } from "../services/address-service";
import { IAddress, AddressTypeEnum } from "../interfaces/IDbUser";
import { GetSwallAlert } from "../utils";

interface UseAccountAddressesResult {
  userId?: string;
  addresses: IAddress[];
  isLoading: boolean;
  isModalOpen: boolean;
  editingAddress?: IAddress;
  getAddressTypeLabel: (type: AddressTypeEnum) => string;
  handleAddAddress: () => void;
  handleEditAddress: (address: IAddress) => void;
  handleDeleteAddress: (address: IAddress) => Promise<void>;
  handleModalSuccess: () => void;
  setIsModalOpen: (value: boolean) => void;
}

const getAddressTypeLabel = (type: AddressTypeEnum): string => {
  const labels: Record<AddressTypeEnum, string> = {
    House: "Casa",
    Work: "Trabalho",
    Temporary: "Temporário",
  };
  return labels[type] || type;
};

export const useAccountAddresses = (): UseAccountAddressesResult => {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState<IAddress | undefined>();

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

  const handleAddAddress = (): void => {
    setEditingAddress(undefined);
    setIsModalOpen(true);
  };

  const handleEditAddress = (address: IAddress): void => {
    setEditingAddress(address);
    setIsModalOpen(true);
  };

  const handleDeleteAddress = async (address: IAddress): Promise<void> => {
    const result = await Swal.fire({
      title: "Tem certeza?",
      text: `Deseja realmente remover o endereço ${getAddressTypeLabel(address.address_type)}?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Sim, remover",
      cancelButtonText: "Cancelar",
    });

    if (result.isConfirmed && address.address_id) {
      try {
        await addressService.remove(address.address_id);
        queryClient.invalidateQueries(["addresses", user?.user_id]);
        GetSwallAlert("center", "success", "Endereço removido com sucesso!", 2000);
      } catch (error: unknown) {
        const message =
          error instanceof Error ? error.message : "Erro ao remover endereço";
        GetSwallAlert("center", "error", message, 2000);
      }
    }
  };

  const handleModalSuccess = (): void => {
    queryClient.invalidateQueries(["addresses", user?.user_id]);
  };

  return {
    userId: user?.user_id,
    addresses,
    isLoading,
    isModalOpen,
    editingAddress,
    getAddressTypeLabel,
    handleAddAddress,
    handleEditAddress,
    handleDeleteAddress,
    handleModalSuccess,
    setIsModalOpen,
  };
};
