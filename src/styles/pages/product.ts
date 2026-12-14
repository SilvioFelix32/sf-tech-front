import styled from "styled-components";
import { Theme } from "../components/Theme";
import { screenFromLg, screenUntilLg } from "../../styles/media";
import { touchTargetMinPx } from "../themes/breakpoints";

const PRODUCT_CANVAS_LIGHT = "#F5F5F5";

export const ProductPageTheme = styled(Theme)`
  background: ${({ theme }) =>
    theme.title === "light" ? PRODUCT_CANVAS_LIGHT : theme.colors.background};
  overflow-x: hidden;
`;

export const Container = styled.div`
  width: 100%;
  max-width: 100%;
  margin: 0 auto;
  padding: 1rem 16px calc(5.5rem + env(safe-area-inset-bottom, 0px));
  background: transparent;
  box-sizing: border-box;

  @media ${screenFromLg} {
    width: 78.2%;
    max-width: 1003px;
    padding: 1rem 1rem 2.5rem;
  }
`;

export const Breadcrumb = styled.nav`
  font-size: 0.8125rem;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.35rem;
  flex-wrap: nowrap;
  min-width: 0;
  overflow: hidden;

  a {
    flex-shrink: 0;
    white-space: nowrap;
    color: ${({ theme }) => theme.colors.tertiary};
    text-decoration: none;
    transition: opacity 0.2s;

    &:hover {
      opacity: 0.8;
    }
  }

  span {
    color: ${({ theme }) => theme.colors.text};
    flex-shrink: 0;
  }

  @media ${screenFromLg} {
    font-size: 0.875rem;
    margin-bottom: 1.5rem;
    gap: 0.5rem;
  }
`;

export const BreadcrumbProductName = styled.span`
  color: ${({ theme }) => theme.colors.text};
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

export const ProductHeroPanel = styled.section`
  background-color: ${({ theme }) => theme.colors.background};
  border-radius: 6px;
  border: 1px solid
    ${({ theme }) =>
      theme.title === "light" ? "rgba(0, 0, 0, 0.08)" : theme.colors.tertiary};
  padding: 1rem;
  margin-bottom: 1.25rem;

  @media ${screenFromLg} {
    padding: 1.25rem;
    margin-bottom: 1.5rem;
  }
`;

export const ProductSection = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
  align-items: start;

  @media ${screenFromLg} {

    grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr) 280px;
    gap: 1.25rem 1.5rem;
    }
`;

export const ProductDetailsColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  min-width: 0;
`;

export const ImageGallery = styled.div`
  width: 100%;
  min-width: 0;
  min-height: 0;
`;

export const ImageGalleryRow = styled.div`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 0.75rem;
  width: 100%;
  min-height: 0;

  @media ${screenFromLg} {
    flex-direction: row;
    min-height: 380px;
  }
`;

export const ThumbnailStrip = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 0.5rem;
  width: 100%;
  overflow-x: auto;
  padding: 4px 0 2px;
  -webkit-overflow-scrolling: touch;
  scroll-snap-type: x proximity;

  @media ${screenFromLg} {
    display: none;
  }
`;

export const ThumbnailColumn = styled.div`
  display: none;
  flex-direction: column;
  gap: 0.5rem;
  width: 56px;
  flex-shrink: 0;

  @media ${screenFromLg} {
    display: flex;
  }
`;

export const MainImage = styled.div`
  position: relative;
  flex: 1;
  min-width: 0;
  min-height: 260px;
  border-radius: 6px;
  overflow: hidden;
  background-color: ${({ theme }) => theme.colors.background};
  border: 1px solid
    ${({ theme }) =>
      theme.title === "light" ? "rgba(0, 0, 0, 0.08)" : theme.colors.tertiary};
  display: flex;
  align-items: center;
  justify-content: center;

  .image {
    object-fit: contain;
  }

  @media ${screenFromLg} {

    min-height: 360px;
    }
`;

export const DiscountBadge = styled.div`
  position: absolute;
  top: 1rem;
  right: 1rem;
  background-color: #ef4444;
  color: white;
  padding: 0.5rem 0.75rem;
  border-radius: 6px;
  font-weight: 600;
  font-size: 0.875rem;
  z-index: 10;
`;

export const ThumbnailButton = styled.button<{ $isSelected: boolean }>`
  position: relative;
  width: 56px;
  height: 56px;
  min-width: 56px;
  min-height: ${touchTargetMinPx}px;
  flex-shrink: 0;
  scroll-snap-align: start;
  border-radius: 4px;
  overflow: hidden;
  border: 2px solid
    ${({ theme, $isSelected }) =>
      $isSelected ? theme.colors.tertiary : "transparent"};
  background-color: ${({ theme }) => theme.colors.background};
  cursor: pointer;
  transition: border-color 0.2s ease, opacity 0.2s ease;
  padding: 0;
  flex-shrink: 0;

  &:hover {
    border-color: ${({ theme }) => theme.colors.tertiary};
    opacity: 0.9;
  }

  .thumbnail-image {
    object-fit: contain;
    width: 100%;
    height: 100%;
  }
`;

export const ProductInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  min-width: 0;
`;

export const ProductHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
`;

export const ProductConditionMeta = styled.p`
  margin: 0;
  font-size: 0.8rem;
  color: ${({ theme }) => theme.colors.text};
  opacity: 0.75;
`;

export const Title = styled.h1`
  font-size: 1.35rem;
  font-weight: 400;
  color: ${({ theme }) => theme.colors.text};
  line-height: 1.35;
  margin: 0;

  @media ${screenFromLg} {

    font-size: 1.5rem;
    }
`;

export const RatingContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

export const StarContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.25rem;
`;

export const RatingText = styled.span`
  font-size: 0.875rem;
  color: ${({ theme }) => theme.colors.text};
  margin-left: 0.5rem;
  opacity: 0.8;
`;

export const PriceSection = styled.div`
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`;

export const OriginalPrice = styled.p`
  font-size: 0.875rem;
  color: ${({ theme }) => theme.colors.text};
  text-decoration: line-through;
  opacity: 0.6;
  margin: 0;
`;

export const CurrentPrice = styled.p`
  font-size: 2rem;
  font-weight: 300;
  color: ${({ theme }) => theme.colors.text};
  margin: 0;
`;

export const InstallmentText = styled.p`
  font-size: 0.875rem;
  color: ${({ theme }) => theme.colors.text};
  opacity: 0.8;
  margin: 0;
`;

export const Description = styled.p`
  color: ${({ theme }) => theme.colors.text};
  line-height: 1.55;
  opacity: 0.85;
  margin: 0;
  font-size: 0.9rem;
  display: -webkit-box;
  -webkit-line-clamp: 5;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

export const PurchaseAside = styled.aside`
  width: 100%;
  min-width: 0;

  @media ${screenFromLg} {

    position: sticky;
    top: 96px;
    align-self: start;
    }
`;

export const PurchaseAsideCard = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding: 1.25rem;
  border-radius: 6px;
  border: 1px solid
    ${({ theme }) =>
      theme.title === "light" ? "rgba(0, 0, 0, 0.08)" : theme.colors.tertiary};
  background-color: ${({ theme }) => theme.colors.background};
`;

export const AsidePrice = styled.p`
  margin: 0;
  font-size: 2rem;
  font-weight: 300;
  color: ${({ theme }) => theme.colors.text};
`;

export const AsideOriginalPrice = styled.p`
  margin: 0;
  font-size: 0.85rem;
  color: ${({ theme }) => theme.colors.text};
  text-decoration: line-through;
  opacity: 0.65;
`;

export const AsideInstallment = styled.p`
  margin: 0;
  font-size: 0.85rem;
  color: ${({ theme }) => theme.colors.text};
  opacity: 0.8;
`;

export const AsideStockSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

export const AsideStock = styled.p<{ $available: boolean }>`
  margin: 0;
  font-size: 0.95rem;
  font-weight: 600;
  color: ${({ theme, $available }) =>
    $available ? theme.colors.text : theme.colors.text};
`;

export const AsideQuantityLabel = styled.span`
  font-size: 0.9rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
`;

export const AsideQuantityRow = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.35rem 0.5rem;
`;

export const AsideQuantitySelect = styled.select`
  height: 36px;
  padding: 0 2rem 0 0.75rem;
  border-radius: 6px;
  border: 1px solid
    ${({ theme }) =>
      theme.title === "light" ? "rgba(0, 0, 0, 0.15)" : theme.colors.tertiary};
  background-color: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text};
  font-size: 0.9rem;
  cursor: pointer;
  outline: none;

  &:focus-visible {
    border-color: ${({ theme }) => theme.colors.tertiary};
  }
`;

export const AsideQuantityHint = styled.span`
  font-size: 0.85rem;
  color: ${({ theme }) => theme.colors.text};
  opacity: 0.65;
`;

export const AsideBuyButtonSlot = styled.div`
  width: 100%;
  min-height: ${touchTargetMinPx}px;

  & > div {
    width: 100%;
  }

  button {
    box-sizing: border-box;
    min-height: ${touchTargetMinPx}px;
    font-size: 0.85rem;
  }
`;

export const AsideActions = styled.div`
  display: none;
  flex-direction: column;
  gap: 0.65rem;
  width: 100%;

  @media ${screenFromLg} {
    display: flex;
  }
`;

export const AsideSecondaryButton = styled.button`
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 36px;
  height: 36px;
  border-radius: 6px;
  border: 1px solid ${({ theme }) => theme.colors.tertiary};
  background: transparent;
  color: ${({ theme }) => theme.colors.tertiary};
  font-weight: 600;
  font-size: 0.85rem;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease;

  &:hover:not(:disabled) {
    background-color: ${({ theme }) => theme.colors.tertiary};
    color: ${({ theme }) => theme.colors.background};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export const AsideFavoriteButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  width: 100%;
  height: 40px;
  border: none;
  background: transparent;
  color: ${({ theme }) => theme.colors.tertiary};
  font-size: 0.85rem;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
`;

export const ProductDetailsPanel = styled.section`
  background-color: ${({ theme }) => theme.colors.background};
  border-radius: 6px;
  border: 1px solid
    ${({ theme }) =>
      theme.title === "light" ? "rgba(0, 0, 0, 0.08)" : theme.colors.tertiary};
  padding: 1rem;
  margin-bottom: 1.25rem;
  min-width: 0;
  box-sizing: border-box;

  @media ${screenFromLg} {
    padding: 1.25rem;
    margin-bottom: 1.5rem;
  }
`;

export const QuantitySelector = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

export const QuantityLabel = styled.label`
  font-size: 0.875rem;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.text};
`;

export const QuantityControls = styled.div`
  display: flex;
  align-items: center;
  border: 1px solid ${({ theme }) => theme.colors.tertiary};
  border-radius: 8px;
  overflow: hidden;
`;

export const QuantityButton = styled.button`
  padding: 0.5rem 1rem;
  background-color: ${({ theme }) => theme.colors.background};
  border: none;
  color: ${({ theme }) => theme.colors.text};
  cursor: pointer;
  transition: background-color 0.2s;
  font-size: 1.25rem;
  font-weight: 600;

  &:hover {
    background-color: ${({ theme }) => theme.colors.tertiary};
    color: ${({ theme }) => theme.colors.background};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export const QuantityValue = styled.span`
  padding: 0.5rem 1.5rem;
  border-left: 1px solid ${({ theme }) => theme.colors.tertiary};
  border-right: 1px solid ${({ theme }) => theme.colors.tertiary};
  color: ${({ theme }) => theme.colors.text};
  font-weight: 600;
  min-width: 60px;
  text-align: center;
`;

export const ActionButtons = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

export const PrimaryButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 1rem;
  background-color: ${({ theme }) => theme.colors.tertiary};
  color: ${({ theme }) => theme.colors.background};
  border: none;
  border-radius: 8px;
  font-weight: 600;
  font-size: 1rem;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 0.2s;
  width: 100%;

  &:hover {
    background-color: ${({ theme }) => theme.colors.secondary};
    transform: translateY(-2px);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
  }
`;

export const SecondaryButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  height: 36px;
  padding: 0 1rem;
  background-color: transparent;
  color: ${({ theme }) => theme.colors.tertiary};
  border: 1px solid ${({ theme }) => theme.colors.tertiary};
  border-radius: 8px;
  font-weight: 600;
  font-size: 1rem;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 0.2s;
  width: 100%;

  &:hover {
    background-color: ${({ theme }) => theme.colors.tertiary};
    color: ${({ theme }) => theme.colors.background};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export const IconButtons = styled.div`
  display: flex;
  gap: 0.75rem;
`;

export const IconButton = styled.button`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.75rem;
  background-color: transparent;
  border: 1px solid ${({ theme }) => theme.colors.tertiary};
  border-radius: 8px;
  color: ${({ theme }) => theme.colors.tertiary};
  cursor: pointer;
  transition: all 0.2s;
  font-size: 1.25rem;

  &:hover {
    background-color: ${({ theme }) => theme.colors.tertiary};
    color: ${({ theme }) => theme.colors.background};
  }
`;

export const BenefitsSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  padding-top: 0.75rem;
  border-top: 1px solid
    ${({ theme }) =>
      theme.title === "light" ? "rgba(0, 0, 0, 0.08)" : theme.colors.tertiary};
`;

export const BenefitItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 0.875rem;
  color: ${({ theme }) => theme.colors.text};
`;

export const TabsContainer = styled.div`
  margin-bottom: 2rem;
`;

export const TabsList = styled.div`
  display: flex;
  gap: 0.25rem;
  width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  border-bottom: 2px solid ${({ theme }) => theme.colors.tertiary};
  margin-bottom: 1.25rem;

  @media ${screenFromLg} {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 0.5rem;
    overflow: visible;
    margin-bottom: 1.5rem;
  }
`;

export const TabButton = styled.button<{ $isActive: boolean }>`
  flex: 1 0 auto;
  min-height: ${touchTargetMinPx}px;
  padding: 0.75rem 1rem;
  background-color: transparent;
  border: none;
  border-bottom: 3px solid
    ${({ theme, $isActive }) => ($isActive ? theme.colors.tertiary : "transparent")};
  color: ${({ theme, $isActive }) => ($isActive ? theme.colors.tertiary : theme.colors.text)};
  font-weight: ${({ $isActive }) => ($isActive ? 600 : 400)};
  cursor: pointer;
  transition: all 0.2s;
  font-size: 0.875rem;
  white-space: nowrap;

  &:hover {
    color: ${({ theme }) => theme.colors.tertiary};
  }

  @media ${screenFromLg} {
    padding: 1rem;
    font-size: 1rem;
    white-space: normal;
  }
`;

export const TabContent = styled.div`
  max-height: none;
  overflow: visible;

  @media ${screenUntilLg} {
    max-height: min(70vh, 640px);
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;
  }
  background-color: ${({ theme }) => theme.colors.background};
  border: 1px solid
    ${({ theme }) =>
      theme.title === "light" ? "rgba(0, 0, 0, 0.08)" : theme.colors.tertiary};
  border-radius: 6px;
  padding: 1.25rem;
`;

export const SpecsGrid = styled.dl`
  display: flex;
  flex-direction: column;
  width: 100%;
  margin: 0;
`;

export const SpecItem = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.35rem;

  @media ${screenFromLg} {
    grid-template-columns: minmax(140px, 38%) 1fr;
    gap: 0.75rem;
  }
  padding: 0.65rem 0.75rem;
  border-bottom: 1px solid
    ${({ theme }) =>
      theme.title === "light" ? "rgba(0, 0, 0, 0.06)" : theme.colors.tertiary};

  &:nth-child(even) {
    background-color: ${({ theme }) =>
      theme.title === "light" ? "rgba(0, 0, 0, 0.02)" : "rgba(255, 255, 255, 0.03)"};
  }

  &:last-child {
    border-bottom: none;
  }
`;

export const SpecLabel = styled.dt`
  font-size: 0.85rem;
  font-weight: 400;
  color: ${({ theme }) => theme.colors.text};
  opacity: 0.75;
  margin: 0;
`;

export const SpecValue = styled.dd`
  font-size: 0.85rem;
  font-weight: 400;
  color: ${({ theme }) => theme.colors.text};
  margin: 0;
`;

export const ReviewsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

export const ReviewItem = styled.div`
  padding-bottom: 1.5rem;
  border-bottom: 1px solid ${({ theme }) => theme.colors.tertiary};

  &:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }
`;

export const ReviewHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 0.5rem;
`;

export const ReviewAuthor = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`;

export const ReviewName = styled.p`
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
  margin: 0;
`;

export const ReviewDate = styled.p`
  font-size: 0.875rem;
  color: ${({ theme }) => theme.colors.text};
  opacity: 0.8;
  margin: 0;
`;

export const ReviewComment = styled.p`
  color: ${({ theme }) => theme.colors.text};
  line-height: 1.6;
  margin: 0;
`;

export const RelatedProductsSection = styled.div`
  margin-top: 0;
  width: 100%;
`;

export const RelatedProductsTitle = styled.h2`
  font-size: 1.125rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 0.75rem;

  @media ${screenFromLg} {
    font-size: 1.5rem;
    margin-bottom: 1.5rem;
  }
`;

export const RelatedProductsGrid = styled.div`
  display: grid;
  width: 100%;
  min-width: 0;
  align-items: stretch;
  gap: 8px;
  grid-template-columns: repeat(2, minmax(0, 1fr));

  @media ${screenFromLg} {
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 1rem;
  }
`;

export const ProductStickyBar = styled.div`
  display: flex;
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 120;
  padding: 10px 16px calc(10px + env(safe-area-inset-bottom, 0px));
  background: ${({ theme }) => theme.colors.background};
  border-top: 1px solid
    ${({ theme }) =>
      theme.title === "light" ? "rgba(0, 0, 0, 0.1)" : theme.colors.tertiary};
  box-shadow: 0 -4px 16px rgba(0, 0, 0, 0.08);

  @media ${screenFromLg} {
    display: none;
  }
`;

export const ProductStickyInner = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  max-width: 100%;
  margin: 0 auto;
`;

export const ProductStickyPrice = styled.p`
  margin: 0;
  font-size: 1.125rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
  flex-shrink: 0;
  white-space: nowrap;
`;

export const ProductStickyActions = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1;
  min-width: 0;
`;

export const ProductStickyFavoriteButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: ${touchTargetMinPx}px;
  min-height: ${touchTargetMinPx}px;
  padding: 0;
  border: 1px solid ${({ theme }) => theme.colors.tertiary};
  border-radius: 8px;
  background: transparent;
  color: ${({ theme }) => theme.colors.tertiary};
  flex-shrink: 0;
  cursor: pointer;

  svg {
    width: 22px;
    height: 22px;
  }
`;

export const ProductStickyBuySlot = styled.div`
  flex: 1;
  min-width: 0;

  & > div {
    width: 100%;
  }

  button {
    min-height: ${touchTargetMinPx}px;
  }
`;

export const RelatedProductCard = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  border: 1px solid ${({ theme }) => theme.colors.tertiary};
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
  transition: box-shadow 0.2s ease, transform 0.2s ease;
  background-color: ${({ theme }) => theme.colors.background};
  width: 100%;
  min-width: 0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

  &:hover {
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
    transform: translateY(-4px);
  }
`;

export const RelatedProductImage = styled.div`
  position: relative;
  aspect-ratio: 1;
  background-color: ${({ theme }) => theme.colors.background};
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.5rem;
  width: 100%;

  @media ${screenFromLg} {
    padding: 0.75rem;
  }

  .related-image {
    object-fit: contain;
    transition: transform 0.3s;
  }

  ${RelatedProductCard}:hover & .related-image {
    transform: scale(1.05);
  }
`;

export const RelatedProductInfo = styled.div`
  flex: 1;
  padding: 8px 10px 10px;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  width: 100%;
  min-height: 0;

  @media ${screenFromLg} {
    padding: 0.75rem;
    gap: 0.4rem;
  }
`;

export const RelatedProductTitle = styled.h3`
  font-size: 0.75rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
  margin: 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  line-height: 1.4;
`;

export const RelatedProductPrice = styled.p`
  font-size: 0.9rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.tertiary};
  margin: 0;
`;

export const Wrapper = styled.div`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  background-color: ${({ theme }) => theme.colors.background};
`;

export const Content = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  gap: 2rem;
`;

export const Picture = styled.div`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
`;

export const ProductValue = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  width: 100%;
  gap: 1rem;
`;

export const ProductPrices = styled.div`
  display: flex;
  align-items: center;
  flex-direction: column;
  gap: 0.75rem;
  width: 100%;
`;

export const Text = styled.p`
  color: ${({ theme }) => theme.colors.tertiary};
  font-weight: 600;
  font-size: 0.8rem;
  margin: 2px;
  text-transform: capitalize;
`;

export const Button = styled.button`
  margin-top: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 36px;
  width: 100%;
  padding: 10px;
  border: none;
  border-radius: 6px;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.tertiary};
  background-color: ${({ theme }) => theme.colors.background};
  outline: solid 1px ${({ theme }) => theme.colors.tertiary};
  transition: all 0.1s linear;
  transition-duration: 0.3s;

  &:hover {
    color: ${({ theme }) => theme.colors.text};
    background: ${({ theme }) => theme.colors.tertiary};
  }

  &:disabled {
    color: ${({ theme }) => theme.colors.tertiary};
    background-color: ${({ theme }) => theme.colors.background};
    cursor: not-allowed;
    outline: solid 1px ${({ theme }) => theme.colors.tertiary};
  }
`;

export const Section = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  margin-top: 3rem;
`;

export const Categories = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 1.5rem;
  width: 100%;
`;

export const SectionProduct = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  padding: 1rem;
  border-radius: 8px;
  border: 1px solid ${({ theme }) => theme.colors.tertiary};
  transition: all 0.3s;
  cursor: pointer;
  background-color: ${({ theme }) => theme.colors.background};

  &:hover {
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
    transform: translateY(-4px);
  }
`;
