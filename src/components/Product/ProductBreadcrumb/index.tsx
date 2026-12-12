import {
  Breadcrumb,
  BreadcrumbProductName,
} from "../../../styles/pages/product";

interface ProductBreadcrumbProps {
  categoryName?: string;
  productName: string;
}

export function ProductBreadcrumb({
  categoryName,
  productName,
}: ProductBreadcrumbProps) {
  const categoryLabel = categoryName ?? "Computadores";

  return (
    <Breadcrumb aria-label="Navegação do produto">
      <a href="/">Home</a>
      <span aria-hidden>/</span>
      <a href="/">{categoryLabel}</a>
      <span aria-hidden>/</span>
      <BreadcrumbProductName title={productName}>
        {productName}
      </BreadcrumbProductName>
    </Breadcrumb>
  );
}