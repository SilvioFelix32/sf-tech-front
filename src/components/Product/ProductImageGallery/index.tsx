import Image from "next/image";
import { useState } from "react";
import {
  ImageGallery,
  ImageGalleryRow,
  ThumbnailColumn,
  MainImage,
  DiscountBadge,
  ThumbnailButton,
} from "../../../styles/pages/product";

interface ProductImageGalleryProps {
  images: string[];
  productTitle: string;
  discountPercentage: number;
}

export function ProductImageGallery({
  images,
  productTitle,
  discountPercentage,
}: ProductImageGalleryProps) {
  const [selectedImage, setSelectedImage] = useState(0);

  return (
    <ImageGallery>
      <ImageGalleryRow>
        {images.length > 1 && (
          <ThumbnailColumn>
            {images.map((image, index) => (
              <ThumbnailButton
                key={index}
                $isSelected={selectedImage === index}
                onClick={() => setSelectedImage(index)}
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
          </ThumbnailColumn>
        )}
        <MainImage>
          <Image
            src={images[selectedImage] || images[0]}
            alt={productTitle || "Produto"}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 55vw, 600px"
            priority
            className="image"
            style={{ objectFit: "contain" }}
          />
          {discountPercentage > 0 && (
            <DiscountBadge>-{discountPercentage}%</DiscountBadge>
          )}
        </MainImage>
      </ImageGalleryRow>
    </ImageGallery>
  );
}