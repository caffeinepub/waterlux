import { Link } from '@tanstack/react-router';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Product } from '../../backend';
import ProductImage from './ProductImage';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      to="/product/$productId"
      params={{ productId: product.id.toString() }}
      className="group"
    >
      <Card className="h-full overflow-hidden transition-all hover:shadow-lg hover:scale-[1.02]">
        <div className="relative aspect-square overflow-hidden bg-muted">
          <ProductImage
            product={product}
            className="h-full w-full object-cover transition-transform group-hover:scale-105"
          />
        </div>
        <CardContent className="p-4">
          <Badge variant="secondary" className="mb-2 text-xs">
            {product.category}
          </Badge>
          <h3 className="mb-1 font-semibold line-clamp-2">{product.name}</h3>
          {product.description && (
            <p className="text-sm text-muted-foreground line-clamp-2">
              {product.description}
            </p>
          )}
        </CardContent>
        <CardFooter className="p-4 pt-0">
          {product.price > 0 && (
            <p className="text-lg font-semibold text-primary">
              ${product.price.toFixed(2)}
            </p>
          )}
        </CardFooter>
      </Card>
    </Link>
  );
}
