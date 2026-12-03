import { useState } from "react";
import { useQuery, useQueryClient } from "react-query";
import router from "next/router";
import { useCart } from "../hooks/useCart";
import { useAuth } from "../hooks/useAuth";
import { saleService } from "../services";
import { addressService } from "../services/address-service";
import { environment } from "../config/environment";
import { GetSwallAlert } from "../utils";
import { logger } from "../utils/logger";
import { IAddress } from "../interfaces/IDbUser";
import { ICreateSaleRequest } from "../interfaces";
import { User } from "../interfaces/IUser";
import { CartItemType } from "../interfaces/ICart";
import {
  CheckoutPaymentMethodType,
  formatAddress,
  getPrimaryAddress,
  mapCartItemsToSaleItems,
  mapPaymentMethodToEnum,
} from "./helpers/checkoutPayment.helpers";

type PaymentMethodType = CheckoutPaymentMethodType;

interface UseCheckoutPaymentResult {
  user: User | null;
  cartItems: CartItemType[];
  cartTotalPriceWithoutDiscount: string;
  cartTotalPrice: string;
  addresses: IAddress[];
  isLoadingAddresses: boolean;
  isLoading: boolean;
  selectedPaymentMethod: PaymentMethodType;
  hasAddress: boolean;
  isAddressModalOpen: boolean;
  setSelectedPaymentMethod: (method: PaymentMethodType) => void;
  setIsAddressModalOpen: (value: boolean) => void;
  handleBackToCart: () => void;
  handleConfirmPayment: () => Promise<void>;
  handleAddressModalSuccess: () => void;
}

export const useCheckoutPayment = (): UseCheckoutPaymentResult => {
  const { user } = useAuth();
  const { cartItems, cartTotalPriceWithoutDiscount, cartTotalPrice, clearCart } =
    useCart();
  const queryClient = useQueryClient();

  const [isLoading, setIsLoading] = useState(false);
  const [selectedPaymentMethod, setSelectedPaymentMethod] =
    useState<PaymentMethodType>(null);
  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);

  const { data: addresses = [], isLoading: isLoadingAddresses } = useQuery<
    IAddress[]
  >(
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

  const handleConfirmPayment = async (): Promise<void> => {
    if (!user?.user_id) {
      GetSwallAlert("center", "error", "Usuário não autenticado", 3000);
      return;
    }

    if (cartItems.length === 0) {
      GetSwallAlert("center", "error", "Carrinho vazio", 3000);
      return;
    }

    if (!selectedPaymentMethod) {
      GetSwallAlert(
        "center",
        "warning",
        "Por favor, selecione uma forma de pagamento",
        3000,
      );
      return;
    }

    const primaryAddress = getPrimaryAddress(addresses);
    if (!primaryAddress) {
      GetSwallAlert(
        "center",
        "warning",
        "Por favor, cadastre um endereço antes de finalizar a compra",
        3000,
      );
      return;
    }

    const saleItems = mapCartItemsToSaleItems(cartItems);
    const hasMissingCategoryId = saleItems.some((item) => !item.category_id);

    if (hasMissingCategoryId) {
      GetSwallAlert(
        "center",
        "error",
        "Alguns produtos não possuem categoria. Por favor, recarregue a página e tente novamente.",
        4000,
      );
      return;
    }

    setIsLoading(true);

    try {
      const saleData: ICreateSaleRequest = {
        items: saleItems,
        total: Math.round(Number(cartTotalPrice) * 100) / 100,
        payment_method: mapPaymentMethodToEnum(selectedPaymentMethod),
        deliver_address: formatAddress(primaryAddress, user),
      };

      const createdSale = await saleService.create(
        environment.companyId,
        user.user_id,
        saleData,
      );

      clearCart();
      GetSwallAlert("center", "success", "Compra realizada com sucesso!", 2000);

      setTimeout(() => {
        router.push(`/confirmation?sale_id=${createdSale.sale_id}`);
      }, 2000);
    } catch (error) {
      logger.error("UseCheckoutPayment.handleConfirmPayment() - Failed to create sale", {
        error,
      });
      GetSwallAlert(
        "center",
        "error",
        "Erro ao processar pagamento. Tente novamente.",
        3000,
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackToCart = (): void => {
    router.push("/checkout");
  };

  const handleAddressModalSuccess = (): void => {
    queryClient.invalidateQueries(["addresses", user?.user_id]);
    setIsAddressModalOpen(false);
  };

  return {
    user: user || null,
    cartItems,
    cartTotalPriceWithoutDiscount,
    cartTotalPrice,
    addresses,
    isLoadingAddresses,
    isLoading,
    selectedPaymentMethod,
    hasAddress: addresses.length > 0,
    isAddressModalOpen,
    setSelectedPaymentMethod,
    setIsAddressModalOpen,
    handleBackToCart,
    handleConfirmPayment,
    handleAddressModalSuccess,
  };
};
