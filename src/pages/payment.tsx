import { NavHeader, Header, Footer } from "../components";
import { PaymentForm } from "../components/Payment";
import { Theme } from "../styles/components";

export default function Payment() {
  return (
    <Theme height="auto">
      <NavHeader />
      <Header
        showSignInButton={true}
        showCartButton={false}
        showFavoritesButton={true}
        showAdminButton={false}
        showSearchBar={false}
      />
      <PaymentForm />
      <Footer />
    </Theme>
  );
}