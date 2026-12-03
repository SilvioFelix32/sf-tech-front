import { PageWrapper, PageTitle, PageText } from "../../../styles/pages/shared";
import { Addresses } from "./Addresses";

export default function MyAddresses() {
  return (
    <PageWrapper width="100%" padding="24px">
      <PageTitle fontSize="28px" margin="0 0 0.25rem 0">
        Endereços
      </PageTitle>
      <PageText fontSize="0.95rem" margin="0 0 1.5rem 0" color="text">
        Visualize, edite ou cadastre endereços de entrega
      </PageText>
      <Addresses />
    </PageWrapper>
  );
}