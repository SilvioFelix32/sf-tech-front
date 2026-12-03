import { useState } from "react";
//components
import {
  CategoriesFilterCard,
  Footer,
  Header,
  InitialModal,
  NavHeader,
  PriceFilterCard,
  DiscountFilterCard,
  ProductCard,
} from "../components";
//styles
import {
  HomeTheme,
  HomePageWrapper,
  HomeContent,
  ProductListSection,
  FilterSidebar,
} from "../styles/pages/home";

export default function Home() {
  const [isInitialModalOpen, setInitialModalOpen] = useState(false);
  const [selectedCategoryId, setSelectedCategoryId] = useState("");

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
          <FilterSidebar>
            <CategoriesFilterCard
              isSelected={selectedCategoryId}
              setIsSelected={setSelectedCategoryId}
            />
            <PriceFilterCard />
            <DiscountFilterCard />
          </FilterSidebar>
          <ProductListSection>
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
