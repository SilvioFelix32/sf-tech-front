import { useCallback, useState, useEffect } from "react";
import { useRouter } from "next/router";
import { HiOutlineMenuAlt2 } from "react-icons/hi";
import { PageLayout, Drawer } from "../../components";
import {
  AccountSidebar,
  MyAccount,
  MyFavorites,
  MyShopping,
} from "../../components/Admin/Account";
import {
  AccountContainer,
  AccountSection,
  AccountMobileToolbar,
  AccountOpenMenuButton,
  AccountMobileSectionTitle,
} from "../../styles/pages/account";
import { useAuth } from "../../hooks/useAuth";
import { useMinWidth } from "../../hooks/useMinWidth";
import { breakpointValues } from "../../styles/themes/breakpoints";

const ACCOUNT_PAGE_LABELS: Record<string, string> = {
  myaccount: "Meu Perfil",
  favorites: "Favoritos",
  shopping: "Minhas Compras",
};

export default function Account() {
  const router = useRouter();
  const { page } = router.query;
  const [actualPage, setActualPage] = useState("myaccount");
  const [isAccountDrawerOpen, setAccountDrawerOpen] = useState(false);
  const { user } = useAuth();
  const isDesktopLayout = useMinWidth(breakpointValues.lg);

  useEffect(() => {
    if (page === "shopping" || page === "favorites") {
      setActualPage(String(page));
    }
  }, [page]);

  const handlePageChange = useCallback(
    (nextPage: string) => {
      setActualPage(nextPage);
      setAccountDrawerOpen(false);

      if (nextPage === "favorites" || nextPage === "shopping") {
        void router.replace(
          { pathname: "/account", query: { page: nextPage } },
          undefined,
          { shallow: true },
        );
        return;
      }

      if (nextPage === "myaccount") {
        void router.replace("/account", undefined, { shallow: true });
      }
    },
    [router],
  );

  const displayUser = {
    name: user?.name,
    email: user?.email,
    role: user?.role,
  };

  const sectionTitle = ACCOUNT_PAGE_LABELS[actualPage] ?? "Minha conta";

  const sidebar = (
    <AccountSidebar
      actualPage={actualPage}
      setActualPage={handlePageChange}
      name={displayUser.name}
      email={displayUser.email}
      role={displayUser.role}
    />
  );

  return (
    <PageLayout
      showSignInButton={true}
      showCartButton={false}
      showFavoritesButton={false}
      showAdminButton={true}
      showSearchBar={false}
      wrapperWidth="80%"
      wrapperShadow="vertical"
      contentProps={{
        direction: "row",
        align: "stretch",
        justify: "flex-start",
        minHeight: "100%",
        height: "100%",
        padding: "0",
        fullWidth: true,
      }}
    >
      <AccountContainer>
        {isDesktopLayout ? sidebar : null}
        <AccountSection>
          {!isDesktopLayout ? (
            <AccountMobileToolbar>
              <AccountOpenMenuButton
                type="button"
                onClick={() => setAccountDrawerOpen(true)}
                aria-expanded={isAccountDrawerOpen}
                aria-controls="account-nav-drawer"
              >
                <HiOutlineMenuAlt2 aria-hidden size={22} />
                Menu
              </AccountOpenMenuButton>
              <AccountMobileSectionTitle>{sectionTitle}</AccountMobileSectionTitle>
            </AccountMobileToolbar>
          ) : null}
          {actualPage === "myaccount" && <MyAccount />}
          {actualPage === "favorites" && <MyFavorites />}
          {actualPage === "shopping" && <MyShopping />}
        </AccountSection>
      </AccountContainer>
      {!isDesktopLayout ? (
        <Drawer
          open={isAccountDrawerOpen}
          onClose={() => setAccountDrawerOpen(false)}
          title="Minha conta"
          side="left"
          titleId="account-nav-drawer"
        >
          {sidebar}
        </Drawer>
      ) : null}
    </PageLayout>
  );
}