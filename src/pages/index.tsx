import { useCallback, useState } from "react";
import { HiOutlineAdjustmentsHorizontal } from "react-icons/hi2";
import {
  CategoriesFilterCard,
  Drawer,
  Footer,
  Header,
  InitialModal,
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
  MobileFiltersToolbar,
  OpenFiltersButton,
  MobileFilterStack,
} from "../styles/pages/home";

export default function Home() {
  const [isInitialModalOpen, setInitialModalOpen] = useState(false);
  const [selectedCategoryId, setSelectedCategoryId] = useState("");
  const [isFiltersDrawerOpen, setFiltersDrawerOpen] = useState(false);
  const isDesktopLayout = useMinWidth(breakpointValues.lg);

  const handleCloseFilters = useCallback(() => {
    setFiltersDrawerOpen(false);
  }, []);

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
      <HomePageWrapper>
        <HomeContent>
          {isDesktopLayout ? (
            <DesktopFilterSidebar aria-label="Filtros do catálogo">
              {filterPanels}
            </DesktopFilterSidebar>
          ) : null}
          <ProductListSection aria-label="Catálogo de produtos">
            {!isDesktopLayout ? (
              <MobileFiltersToolbar>
                <OpenFiltersButton
                  type="button"
                  onClick={() => setFiltersDrawerOpen(true)}
                  aria-expanded={isFiltersDrawerOpen}
                >
                  <HiOutlineAdjustmentsHorizontal aria-hidden size={22} />
                  Filtros
                </OpenFiltersButton>
              </MobileFiltersToolbar>
            ) : null}
            <ProductCard isSelected={selectedCategoryId} />
          </ProductListSection>
        </HomeContent>
        {!isDesktopLayout ? (
          <Drawer
            open={isFiltersDrawerOpen}
            onClose={handleCloseFilters}
            title="Filtros"
            side="left"
            titleId="home-filters-drawer-title"
          >
            {filterPanels}
          </Drawer>
        ) : null}
        <InitialModal
          isOpen={isInitialModalOpen}
          setOpen={setInitialModalOpen}
        />
      </HomePageWrapper>
      <Footer />
    </HomeTheme>
  );
}