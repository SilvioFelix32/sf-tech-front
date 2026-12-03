import { useContext } from "react";
import { CategoriesContext } from "../../../context";
import {
  Wrapper,
  Text,
  ProductInfo,
  ProductFilter,
  FilterOptionButton,
} from "./styles";

const DISCOUNT_OPTIONS = [5, 20, 25, 30] as const;

export function DiscountFilterCard() {
  const { filters, setMinDiscountPercent } = useContext(CategoriesContext);

  return (
    <Wrapper>
      <ProductInfo>
        <Text>Descontos</Text>
      </ProductInfo>

      <ProductFilter>
        {DISCOUNT_OPTIONS.map((percent) => (
          <FilterOptionButton
            key={percent}
            type="button"
            $active={filters.minDiscountPercent === percent}
            onClick={() => setMinDiscountPercent(percent)}
          >
            Mais de {percent}% OFF
          </FilterOptionButton>
        ))}
      </ProductFilter>
    </Wrapper>
  );
}