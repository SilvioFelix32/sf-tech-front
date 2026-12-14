import { useContext, useEffect, useMemo, useState } from "react";
import { CategoriesContext } from "../../../context";
import { formatPrice } from "../../../utils/formatPrice";
import { parsePriceInput } from "../../../utils/productPrice";
import { FiChevronRight } from "react-icons/fi";
import {
  Wrapper,
  Text,
  ProductInfo,
  ProductFilter,
  FilterOptionButton,
  CustomRangeRow,
  PriceInput,
  ApplyRangeButton,
} from "./styles";

interface PriceFilterCardProps {
  variant?: "card" | "sheet";
}

export function PriceFilterCard({ variant = "card" }: PriceFilterCardProps) {
  const {
    filters: { minPrice, maxPrice, rangeMin, price },
    applyPriceRange,
  } = useContext(CategoriesContext);

  const [minInput, setMinInput] = useState("");
  const [maxInput, setMaxInput] = useState("");

  useEffect(() => {
    if (maxPrice <= 0) return;
    setMinInput(formatPrice(rangeMin));
    setMaxInput(formatPrice(price));
  }, [maxPrice, price, rangeMin]);

  const priceSuggestions = useMemo(() => {
    if (maxPrice <= minPrice) {
      return {
        upToMax: maxPrice,
        betweenMin: minPrice,
        betweenMax: maxPrice,
        aboveMin: minPrice,
      };
    }

    const third = (maxPrice - minPrice) / 3;
    const tier1 = Math.round(minPrice + third);
    const tier2 = Math.round(minPrice + 2 * third);

    return {
      upToMax: tier1,
      betweenMin: tier1,
      betweenMax: tier2,
      aboveMin: tier2,
    };
  }, [maxPrice, minPrice]);

  const handleApplyCustomRange = () => {
    const parsedMin = parsePriceInput(minInput);
    const parsedMax = parsePriceInput(maxInput);
    if (Number.isNaN(parsedMin) || Number.isNaN(parsedMax)) return;
    applyPriceRange(parsedMin, parsedMax);
  };

  const options = (
    <ProductFilter>
        <FilterOptionButton
          type="button"
          $active={rangeMin <= minPrice && price === priceSuggestions.upToMax}
          onClick={() => applyPriceRange(minPrice, priceSuggestions.upToMax)}
        >
          Até R$ {formatPrice(priceSuggestions.upToMax)}
        </FilterOptionButton>

        <FilterOptionButton
          type="button"
          $active={
            rangeMin === priceSuggestions.betweenMin &&
            price === priceSuggestions.betweenMax
          }
          onClick={() =>
            applyPriceRange(
              priceSuggestions.betweenMin,
              priceSuggestions.betweenMax,
            )
          }
        >
          R$ {formatPrice(priceSuggestions.betweenMin)} a R${" "}
          {formatPrice(priceSuggestions.betweenMax)}
        </FilterOptionButton>

        <FilterOptionButton
          type="button"
          $active={
            rangeMin === priceSuggestions.aboveMin && price >= maxPrice
          }
          onClick={() => applyPriceRange(priceSuggestions.aboveMin, maxPrice)}
        >
          Mais de R$ {formatPrice(priceSuggestions.aboveMin)}
        </FilterOptionButton>

        <CustomRangeRow>
          <PriceInput
            type="text"
            inputMode="decimal"
            placeholder="Mínimo"
            value={minInput}
            onChange={(event) => setMinInput(event.target.value)}
            aria-label="Preço mínimo"
          />
          <PriceInput
            type="text"
            inputMode="decimal"
            placeholder="Máximo"
            value={maxInput}
            onChange={(event) => setMaxInput(event.target.value)}
            aria-label="Preço máximo"
          />
          <ApplyRangeButton
            type="button"
            onClick={handleApplyCustomRange}
            aria-label="Aplicar faixa de preço"
          >
            <FiChevronRight />
          </ApplyRangeButton>
        </CustomRangeRow>
      </ProductFilter>
  );

  if (variant === "sheet") {
    return options;
  }

  return (
    <Wrapper>
      <ProductInfo>
        <Text>Preço</Text>
      </ProductInfo>
      {options}
    </Wrapper>
  );
}