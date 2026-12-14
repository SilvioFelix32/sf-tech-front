import { useContext } from "react";
//styles
import {
  Wrapper,
  Text,
  TopBar,
  ProductInfo,
  ProductFilter,
  CategoryItem,
  Checkbox,
} from "./styles";
import { CategoriesContext } from "../../../context/Categories/CategoriesContext";

interface CategorySelector {
  filter?: string;
  isSelected: string;
  setIsSelected: (value: string) => void;
  variant?: "card" | "sheet";
}

const formatCategoryTitle = (title: string) => {
  if (!title) return "";
  
  return title
    .toLocaleLowerCase("pt-BR")
    .split(/(\s|-)/)
    .map((word) => {
      if (!word || word.match(/^[\s-]+$/)) return word;
      return word.charAt(0).toLocaleUpperCase("pt-BR") + word.slice(1);
    })
    .join("");
};

export function CategoriesFilterCard({
  isSelected,
  setIsSelected,
  variant = "card",
}: CategorySelector) {
  const { productCategories, setFilter } = useContext(CategoriesContext);

  const handleCheckboxChange = (id: string, title: string) => {
    if (isSelected === id) {
      setIsSelected("");
      setFilter("");
    } else {
      setIsSelected(id);
      setFilter(title);
    }
  };

  const categoryList =
    productCategories && productCategories.length > 0 ? (
      productCategories.map((category) => (
        <CategoryItem key={category.category_id}>
          <Checkbox
            checked={isSelected === category.category_id}
            onChange={() =>
              handleCheckboxChange(category.category_id, category.title)
            }
          />
          <span>{formatCategoryTitle(category.title)}</span>
        </CategoryItem>
      ))
    ) : (
      <span>Carregando categorias…</span>
    );

  if (variant === "sheet") {
    return <ProductFilter>{categoryList}</ProductFilter>;
  }

  return (
    <Wrapper>
      <TopBar />
      <ProductInfo>
        <Text>Categorias</Text>
      </ProductInfo>
      <ProductFilter>{categoryList}</ProductFilter>
    </Wrapper>
  );
}
