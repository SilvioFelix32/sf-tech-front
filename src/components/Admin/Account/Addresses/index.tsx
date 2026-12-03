import {
  AccountAddressActions,
  AccountAddressBadge,
  AccountAddressCard,
  AccountAddressHeader,
  AccountAddressHeaderText,
  AccountAddressInfo,
  AccountAddressList,
  AccountAddressName,
  AccountAddressText,
  AccountAddressTitle,
  AccountContent,
} from "@/styles/components/Account/styles";
import { PageTitle, PageText } from "../../../../styles/pages/shared";
import { Button } from "../../../../styles/components";
import { ModalAddress } from "../../../Modals";
import { useAccountAddresses } from "../../../../hooks/useAccountAddresses";

export function Addresses() {
  const {
    userId,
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
  } = useAccountAddresses();

  if (isLoading) {
    return (
      <AccountContent
        direction="column"
        align="flex-start"
        justify="flex-start"
        padding="0"
      >
        <PageText fontSize="0.95rem" margin="0" color="text">
          Carregando endereços...
        </PageText>
      </AccountContent>
    );
  }

  return (
    <AccountContent
      direction="column"
      align="flex-start"
      justify="flex-start"
      padding="0"
    >
      <AccountAddressHeader>
        <AccountAddressHeaderText>
          <PageTitle fontSize="1.4rem" margin="0 0 0.5rem 0">
            Meus Endereços
          </PageTitle>
          <PageText fontSize="1rem" margin="0" color="text">
            Gerencie seus endereços de entrega
          </PageText>
        </AccountAddressHeaderText>
        <Button width="160px" height="40px" onClick={handleAddAddress}>
          Adicionar Endereço
        </Button>
      </AccountAddressHeader>

      {addresses.length === 0 ? (
        <PageText fontSize="0.95rem" margin="20px 0 0 0" color="text">
          Nenhum endereço cadastrado
        </PageText>
      ) : (
        <AccountAddressList>
          {addresses.map((address) => {
            const isPrimary = address.address_preference === "Primary";
            return (
              <AccountAddressCard key={address.address_id} $isPrimary={isPrimary}>
                <AccountAddressInfo>
                  <AccountAddressTitle>
                    <AccountAddressName>
                      {getAddressTypeLabel(address.address_type)}
                    </AccountAddressName>
                    <AccountAddressBadge className={isPrimary ? "primary" : undefined}>
                      {isPrimary ? "Principal" : "Alternativo"}
                    </AccountAddressBadge>
                  </AccountAddressTitle>
                  <AccountAddressText>
                    {address.street}, {address.number}
                  </AccountAddressText>
                  <AccountAddressText>
                    {address.neighborhood} - {address.city}
                  </AccountAddressText>
                  <AccountAddressText>CEP: {address.cep}</AccountAddressText>
                </AccountAddressInfo>
                <AccountAddressActions>
                  <Button
                    width="80px"
                    height="32px"
                    backgroundColor="background"
                    textColor="text"
                    onClick={() => handleEditAddress(address)}
                  >
                    Editar
                  </Button>
                  <Button
                    width="90px"
                    height="32px"
                    backgroundColor="background"
                    textColor="text"
                    onClick={() => handleDeleteAddress(address)}
                  >
                    Remover
                  </Button>
                </AccountAddressActions>
              </AccountAddressCard>
            );
          })}
        </AccountAddressList>
      )}

      {userId && (
        <ModalAddress
          isOpen={isModalOpen}
          setIsOpen={setIsModalOpen}
          user_id={userId}
          address={editingAddress}
          onSuccess={handleModalSuccess}
        />
      )}
    </AccountContent>
  );
}

