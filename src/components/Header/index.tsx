import { CSSProperties, memo, useState } from "react";
import { useMinWidth } from "../../hooks/useMinWidth";
import { breakpointValues } from "../../styles/themes/breakpoints";
import Image from "next/image";
import { useCan } from "../../hooks/useCan";
import { BiStore } from "react-icons/bi";
import { HiMenu } from "react-icons/hi";
import { SearchBar } from "../SearchBar";
import { Drawer } from "../Drawer";
import { useRouter } from "next/router";
import {
  CartButton,
  FavoritesButton,
  SignInButton,
  ThemeToggle,
} from "../Buttons";
import {
  HeaderWrapper,
  HeaderContent,
  DesktopLogoButton,
  MobileLogoButton,
  HeaderActions,
  DesktopHeaderEnd,
  DesktopSearchBarSlot,
  MobileMenuButton,
  AdminButton,
  LogoText,
  MobileMenuActions,
  MobileMenuSearch,
  MobileMenuItem,
} from "./styles";

interface HeaderProps {
  showSignInButton?: boolean;
  showCartButton?: boolean;
  showFavoritesButton?: boolean;
  showAdminButton?: boolean;
  showSearchBar?: boolean;
  styles?: CSSProperties;
}

export const Header = memo(function Header({
  showSignInButton = true,
  showCartButton = true,
  showFavoritesButton = true,
  showAdminButton = false,
  showSearchBar = true,
  styles,
}: HeaderProps) {
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const isDesktopLayout = useMinWidth(breakpointValues.lg);
  const userHasAdminPermissions = useCan({ role: ["ADMIN", "MASTER"] });
  const userIsAuthenticated = useCan({ role: ["USER", "ADMIN", "MASTER"] });

  const handleCloseMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <HeaderWrapper>
      <HeaderContent $hasSearchBar={showSearchBar} style={styles}>
        <DesktopLogoButton
          onClick={() => router.push("/")}
          aria-label="Voltar para a página inicial"
          title="Voltar para a página inicial"
        >
          <Image
            src="/images/logo_sftech.png"
            alt="sftech"
            width={200}
            height={60}
            priority={true}
          />
          <LogoText>Home</LogoText>
        </DesktopLogoButton>
        <MobileLogoButton
          onClick={() => router.push("/")}
          aria-label="Voltar para a página inicial"
          title="Voltar para a página inicial"
        >
          <Image
            src="/images/logo_60x60.png"
            alt="sftech"
            width={60}
            height={60}
          />
        </MobileLogoButton>
        {showSearchBar && (
          <DesktopSearchBarSlot>
            <SearchBar layout="inline" />
          </DesktopSearchBarSlot>
        )}
        <DesktopHeaderEnd $hasSearchBar={showSearchBar}>
          <ThemeToggle />
          <HeaderActions>
            {showSignInButton && <SignInButton />}
            {userIsAuthenticated && showFavoritesButton && <FavoritesButton />}
            {showCartButton && <CartButton />}
            {isDesktopLayout && userHasAdminPermissions && showAdminButton && (
              <AdminButton
                type="button"
                onClick={() => router.push("/admin")}
                aria-label="Abrir painel administrativo"
              >
                <BiStore />
              </AdminButton>
            )}
          </HeaderActions>
        </DesktopHeaderEnd>
        <MobileMenuButton
          type="button"
          onClick={() => setIsMobileMenuOpen(true)}
          aria-label="Abrir menu"
          aria-expanded={isMobileMenuOpen}
        >
          <HiMenu />
        </MobileMenuButton>
      </HeaderContent>
      <Drawer
        open={isMobileMenuOpen}
        onClose={handleCloseMobileMenu}
        title="Menu"
        side="right"
      >
        {showSearchBar && (
          <MobileMenuSearch>
            <SearchBar layout="stacked" />
          </MobileMenuSearch>
        )}
        <MobileMenuActions>
          <MobileMenuItem>
            <ThemeToggle fullWidth showLabel />
          </MobileMenuItem>
          {showSignInButton ? (
            <MobileMenuItem>
              <SignInButton fullWidth />
            </MobileMenuItem>
          ) : null}
          {userIsAuthenticated && showFavoritesButton ? (
            <MobileMenuItem>
              <FavoritesButton fullWidth showLabel />
            </MobileMenuItem>
          ) : null}
          {showCartButton ? (
            <MobileMenuItem>
              <CartButton fullWidth showLabel />
            </MobileMenuItem>
          ) : null}
        </MobileMenuActions>
      </Drawer>
    </HeaderWrapper>
  );
});