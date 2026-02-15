import { ImageOff } from 'lucide-react';
import type { Product } from '../../backend';
import { resolveProductImage } from '../../lib/productImageResolver';

interface ProductImageProps {
  product: Product;
  className?: string;
}

export default function ProductImage({ product, className = '' }: ProductImageProps) {
  const imagePath = resolveProductImage(product);
  
  // If we have a resolved image, display it
  if (imagePath) {
    return (
      <img
        src={imagePath}
        alt={product.name}
        className={className}
        loading="lazy"
      />
    );
  }
  
  // Fallback placeholder when no image mapping exists
  return (
    <div className={`flex items-center justify-center bg-muted ${className}`}>
      <div className="flex flex-col items-center justify-center text-muted-foreground">
        <ImageOff className="h-12 w-12 mb-2" />
        <p className="text-sm">No image available</p>
      </div>
    </div>
  );
}
