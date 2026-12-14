import { useState } from "react";
import {
  CategoriesFilterCard,
  Footer,
  Header,
  InitialModal,
  MobileCatalogFilters,
  NavHeader,
  PriceFilterCard,
  DiscountFilterCard,
  ProductCard,
} from "../components";
import { useMinWidth } from "../hooks/useMinWidth";
import { breakpointValues } from "../styles/themes/breakpoints";
import {
  HomeTheme,
  HomePageWrapper,
  HomeContent,
  ProductListSection,
  DesktopFilterSidebar,
  MobileFilterStack,
} from "../styles/pages/home";

export default function Home() {
  const [isInitialModalOpen, setInitialModalOpen] = useState(false);
  const [selectedCategoryId, setSelectedCategoryId] = useState("");
  const isDesktopLayout = useMinWidth(breakpointValues.lg);

  const filterPanels = (
    <MobileFilterStack>
      <CategoriesFilterCard
        isSelected={selectedCategoryId}
        setIsSelected={setSelectedCategoryId}
      />
      <PriceFilterCard />
      <DiscountFilterCard />
    </MobileFilterStack>
  );

  return (
    <HomeTheme>
      <NavHeader />
      <Header
        showSignInButton={true}
        showCartButton={true}
        showFavoritesButton={true}
        showAdminButton={true}
      />
      {!isDesktopLayout ? (
        <MobileCatalogFilters
          selectedCategoryId={selectedCategoryId}
          setSelectedCategoryId={setSelectedCategoryId}
        />
      ) : null}
      <HomePageWrapper>
        <HomeContent>
          {isDesktopLayout ? (
            <DesktopFilterSidebar aria-label="Filtros do catálogo">
              {filterPanels}
            </DesktopFilterSidebar>
          ) : null}
          <ProductListSection aria-label="Catálogo de produtos">
            <ProductCard isSelected={selectedCategoryId} />
          </ProductListSection>
        </HomeContent>
        <InitialModal
          isOpen={isInitialModalOpen}
          setOpen={setInitialModalOpen}
        />
      </HomePageWrapper>
      <Footer />
    </HomeTheme>
  );
}