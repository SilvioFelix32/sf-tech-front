import router from "next/router";
import {
  PaymentPage,
  PaymentContainer,
  PageHeading,
  LayoutGrid,
  MainColumn,
  SidebarColumn,
  OverviewCard,
  AlertCard,
  AlertText,
  OutlineButton,
  LoadingText,
  LoginWrapper,
  LoginTitle,
  LoginButton,
} from "./styles";
import { DeliverySection } from "./DeliverySection";
import { PaymentMethodSelector } from "./PaymentMethodSelector";
import { CartSummary } from "./CartSummary";
import { CheckoutProductStrip } from "./CheckoutProductStrip";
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

  if (!user) {
    return (
      <LoginWrapper>
        <LoginTitle>
          Faça login primeiro para poder continuar com a compra
        </LoginTitle>
        <LoginButton type="button" onClick={() => router.push("/auth/signIn")}>
          Fazer login
        </LoginButton>
      </LoginWrapper>
    );
  }

  return (
    <PaymentPage>
      <PaymentContainer>
        <PageHeading>Finalize sua compra</PageHeading>

        <LayoutGrid>
          <MainColumn>
            <OverviewCard>
              <CheckoutProductStrip cartItems={cartItems} />
            </OverviewCard>

            {isLoadingAddresses ? (
              <OverviewCard>
                <LoadingText>Carregando endereços...</LoadingText>
              </OverviewCard>
            ) : !hasAddress ? (
              <AlertCard>
                <AlertText>
                  Você precisa cadastrar um endereço para continuar com a compra.
                </AlertText>
                <OutlineButton
                  type="button"
                  onClick={() => setIsAddressModalOpen(true)}
                >
                  Cadastrar endereço
                </OutlineButton>
              </AlertCard>
            ) : (
              <DeliverySection
                user={user}
                onChangeAddress={() => setIsAddressModalOpen(true)}
              />
            )}

            {hasAddress && (
              <PaymentMethodSelector
                user={user}
                selectedMethod={selectedPaymentMethod}
                onMethodSelect={setSelectedPaymentMethod}
              />
            )}
          </MainColumn>

          <SidebarColumn>
            <CartSummary
              cartItems={cartItems}
              cartTotalPriceWithoutDiscount={cartTotalPriceWithoutDiscount}
              cartTotalPrice={cartTotalPrice}
              isLoading={isLoading}
              onBackToCart={handleBackToCart}
              onConfirmPayment={handleConfirmPayment}
              disabled={!hasAddress}
            />
          </SidebarColumn>
        </LayoutGrid>
      </PaymentContainer>

      {user.user_id && (
        <ModalAddress
          isOpen={isAddressModalOpen}
          setIsOpen={setIsAddressModalOpen}
          user_id={user.user_id}
          address={undefined}
          onSuccess={handleAddressModalSuccess}
        />
      )}
    </PaymentPage>
  );
}