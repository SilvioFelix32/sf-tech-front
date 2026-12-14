import Image from "next/image";
import { useState } from "react";
import {
  ImageGallery,
  ImageGalleryRow,
  ThumbnailColumn,
  ThumbnailStrip,
  MainImage,
  DiscountBadge,
  ThumbnailButton,
} from "../../../styles/pages/product";

interface ProductImageGalleryProps {
  images: string[];
  productTitle: string;
  discountPercentage: number;
}

function ThumbnailList({
  images,
  productTitle,
  selectedImage,
  onSelect,
}: {
  images: string[];
  productTitle: string;
  selectedImage: number;
  onSelect: (index: number) => void;
}) {
  return (
    <>
      {images.map((image, index) => (
        <ThumbnailButton
          key={index}
          $isSelected={selectedImage === index}
          onClick={() => onSelect(index)}
          type="button"
          aria-label={`Ver imagem ${index + 1} de ${images.length}`}
        >
          <Image
            src={image}
            alt={`${productTitle} - Imagem ${index + 1}`}
            fill
            sizes="56px"
            className="thumbnail-image"
          />
        </ThumbnailButton>
      ))}
    </>
  );
}

export function ProductImageGallery({
  images,
  productTitle,
  discountPercentage,
}: ProductImageGalleryProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const hasMultipleImages = images.length > 1;

  return (
    <ImageGallery>
      <ImageGalleryRow>
        {hasMultipleImages && (
          <ThumbnailColumn>
            <ThumbnailList
              images={images}
              productTitle={productTitle}
              selectedImage={selectedImage}
              onSelect={setSelectedImage}
            />
          </ThumbnailColumn>
        )}
        <MainImage>
          <Image
            src={images[selectedImage] || images[0]}
            alt={productTitle || "Produto"}
            fill
            sizes="(max-width: 1023px) 100vw, 55vw"
            priority
            className="image"
            style={{ objectFit: "contain" }}
          />
          {discountPercentage > 0 && (
            <DiscountBadge>-{discountPercentage}%</DiscountBadge>
          )}
        </MainImage>
      </ImageGalleryRow>
      {hasMultipleImages && (
        <ThumbnailStrip aria-label="Miniaturas do produto">
          <ThumbnailList
            images={images}
            productTitle={productTitle}
            selectedImage={selectedImage}
            onSelect={setSelectedImage}
          />
        </ThumbnailStrip>
      )}
    </ImageGallery>
  );
}