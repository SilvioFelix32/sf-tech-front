import router from "next/router";
import {
  Wrapper,
  LoginWrapper,
  MainContent,
  Sidebar,
  LoginTitle,
  LoginButton,
  DeliveryCard,
  Title,
  Button,
} from "./styles";
import { DeliverySection } from "./DeliverySection";
import { PaymentMethodSelector } from "./PaymentMethodSelector";
import { CartSummary } from "./CartSummary";
import { ModalAddress } from "../Modals";
import { useCheckoutPayment } from "../../hooks/useCheckoutPayment";

export function PaymentForm() {
  const {
    user,
    cartItems,
    cartTotalPriceWithoutDiscount,
    cartTotalPrice,
    isLoadingAddresses,
    isLoading,
    selectedPaymentMethod,
    hasAddress,
    isAddressModalOpen,
    setSelectedPaymentMethod,
    setIsAddressModalOpen,
    handleBackToCart,
    handleConfirmPayment,
    handleAddressModalSuccess,
  } = useCheckoutPayment();

  return user ? (
    <Wrapper>
      <MainContent>
        <DeliveryCard>
          <Title>Endereço de entrega:</Title>
          {isLoadingAddresses ? (
            <p style={{ color: "#666", fontSize: "0.9rem" }}>Carregando endereços...</p>
          ) : !hasAddress ? (
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <p style={{ color: "#d33", fontSize: "0.95rem", fontWeight: 500 }}>
                Você precisa cadastrar um endereço para continuar com a compra.
              </p>
              <Button onClick={() => setIsAddressModalOpen(true)}>
                Cadastrar Endereço
              </Button>
            </div>
          ) : (
            <DeliverySection user={user} />
          )}
        </DeliveryCard>

        {hasAddress && (
          <PaymentMethodSelector
            user={user}
            selectedMethod={selectedPaymentMethod}
            onMethodSelect={setSelectedPaymentMethod}
          />
        )}
      </MainContent>

      <Sidebar>
        <CartSummary
          cartItems={cartItems}
          cartTotalPriceWithoutDiscount={cartTotalPriceWithoutDiscount}
          cartTotalPrice={cartTotalPrice}
          isLoading={isLoading}
          onBackToCart={handleBackToCart}
          onConfirmPayment={handleConfirmPayment}
          disabled={!hasAddress}
        />
      </Sidebar>

      {user?.user_id && (
        <ModalAddress
          isOpen={isAddressModalOpen}
          setIsOpen={setIsAddressModalOpen}
          user_id={user.user_id}
          address={undefined}
          onSuccess={handleAddressModalSuccess}
        />
      )}
    </Wrapper>
  ) : (
    <LoginWrapper>
      <LoginTitle>
        Faça login primeiro para poder continuar com a compra
      </LoginTitle>
      <LoginButton onClick={() => router.push("/auth/signIn")}>
        Fazer Login
      </LoginButton>
    </LoginWrapper>
  );
}
