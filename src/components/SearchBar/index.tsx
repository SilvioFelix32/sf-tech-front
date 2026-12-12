import { BiSearch } from "react-icons/bi";
import { ProductFilterContext } from "../../context";
import { useContext } from "react";
import { Wrapper, SearchInput, InputContainer } from "./styles";

interface SearchBarProps {
  layout?: "inline" | "stacked";
}

export function SearchBar({ layout = "inline" }: SearchBarProps) {
  const {
    setSearchTerm,
    state: { searchTerm },
  } = useContext(ProductFilterContext);

  return (
    <Wrapper $layout={layout}>
      <InputContainer $layout={layout}>
        <BiSearch aria-hidden />
        <SearchInput
          $layout={layout}
          placeholder="Buscar produtos..."
          type="search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          aria-label="Buscar produtos"
        />
      </InputContainer>
    </Wrapper>
  );
}