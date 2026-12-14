import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { IoChevronDown } from "react-icons/io5";
import { HiOutlineAdjustmentsHorizontal } from "react-icons/hi2";
import { useContext } from "react";
import { CategoriesContext } from "../../../context";
import {
  CategoriesFilterCard,
  DiscountFilterCard,
  PriceFilterCard,
} from "../../Filters";
import {
  MobileFilterBar,
  MobileFilterBarDivider,
  MobileFilterBarInner,
  MobileFilterOpenButton,
  MobileFilterPill,
  MobileFilterPillsScroll,
  FilterSheetApplyButton,
  FilterSheetBackdrop,
  FilterSheetBody,
  FilterSheetClearButton,
  FilterSheetContent,
  FilterSheetFooter,
  FilterSheetNav,
  FilterSheetNavItem,
  FilterSheetPanel,
} from "./styles";

export type MobileFilterSection = "categories" | "price" | "discount";

interface MobileCatalogFiltersProps {
  selectedCategoryId: string;
  setSelectedCategoryId: (value: string) => void;
}

const SECTIONS: { id: MobileFilterSection; label: string }[] = [
  { id: "categories", label: "Categorias" },
  { id: "price", label: "Preço" },
  { id: "discount", label: "Descontos" },
];

export function MobileCatalogFilters({
  selectedCategoryId,
  setSelectedCategoryId,
}: MobileCatalogFiltersProps) {
  const { clearFilters } = useContext(CategoriesContext);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [activeSection, setActiveSection] =
    useState<MobileFilterSection>("categories");

  const handleOpenSection = useCallback((section: MobileFilterSection) => {
    setActiveSection(section);
    setIsSheetOpen(true);
  }, []);

  const handleCloseSheet = useCallback(() => {
    setIsSheetOpen(false);
  }, []);

  const handleClear = useCallback(() => {
    clearFilters();
    setSelectedCategoryId("");
  }, [clearFilters, setSelectedCategoryId]);

  useEffect(() => {
    if (!isSheetOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isSheetOpen]);

  const sheet =
    isSheetOpen && typeof document !== "undefined"
      ? createPortal(
          <FilterSheetBackdrop
            role="presentation"
            onClick={handleCloseSheet}
          >
            <FilterSheetPanel
              role="dialog"
              aria-modal="true"
              aria-label="Filtros do catálogo"
              onClick={(event) => event.stopPropagation()}
            >
              <FilterSheetBody>
                <FilterSheetNav aria-label="Seções de filtro">
                  {SECTIONS.map((section) => (
                    <FilterSheetNavItem
                      key={section.id}
                      type="button"
                      $active={activeSection === section.id}
                      onClick={() => setActiveSection(section.id)}
                    >
                      {section.label}
                    </FilterSheetNavItem>
                  ))}
                </FilterSheetNav>
                <FilterSheetContent>
                  {activeSection === "categories" && (
                    <CategoriesFilterCard
                      variant="sheet"
                      isSelected={selectedCategoryId}
                      setIsSelected={setSelectedCategoryId}
                    />
                  )}
                  {activeSection === "price" && (
                    <PriceFilterCard variant="sheet" />
                  )}
                  {activeSection === "discount" && (
                    <DiscountFilterCard variant="sheet" />
                  )}
                </FilterSheetContent>
              </FilterSheetBody>
              <FilterSheetFooter>
                <FilterSheetClearButton type="button" onClick={handleClear}>
                  Limpar filtros
                </FilterSheetClearButton>
                <FilterSheetApplyButton type="button" onClick={handleCloseSheet}>
                  Ver resultados
                </FilterSheetApplyButton>
              </FilterSheetFooter>
            </FilterSheetPanel>
          </FilterSheetBackdrop>,
          document.body,
        )
      : null;

  return (
    <>
      <MobileFilterBar>
        <MobileFilterBarInner>
          <MobileFilterPillsScroll>
            {SECTIONS.map((section) => (
              <MobileFilterPill
                key={section.id}
                type="button"
                onClick={() => handleOpenSection(section.id)}
              >
                {section.label}
                <IoChevronDown aria-hidden />
              </MobileFilterPill>
            ))}
          </MobileFilterPillsScroll>
          <MobileFilterBarDivider aria-hidden />
          <MobileFilterOpenButton
            type="button"
            onClick={() => handleOpenSection("categories")}
            aria-label="Abrir filtros"
          >
            <HiOutlineAdjustmentsHorizontal aria-hidden />
            Filtros
          </MobileFilterOpenButton>
        </MobileFilterBarInner>
      </MobileFilterBar>
      {sheet}
    </>
  );
}