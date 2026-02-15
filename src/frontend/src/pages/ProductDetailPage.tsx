import { useParams, Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useProduct } from '../hooks/useQueries';
import { ArrowLeft, Loader2, Mail } from 'lucide-react';
import ProductImage from '../components/catalog/ProductImage';

export default function ProductDetailPage() {
  const { productId } = useParams({ from: '/product/$productId' });
  const { data: product, isLoading } = useProduct(BigInt(productId));

  if (isLoading) {
    return (
      <div className="container flex min-h-[60vh] items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container py-12 text-center">
        <h1 className="mb-4 text-2xl font-bold">Product Not Found</h1>
        <p className="mb-6 text-muted-foreground">
          The product you're looking for doesn't exist or has been removed.
        </p>
        <Button asChild>
          <Link to="/collections">Browse Collections</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container py-12 md:py-16">
      <Button asChild variant="ghost" className="mb-6">
        <Link to="/category/$categoryName" params={{ categoryName: product.category }}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to {product.category}
        </Link>
      </Button>

      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        {/* Product Image */}
        <div className="relative aspect-square overflow-hidden rounded-2xl bg-muted">
          <ProductImage product={product} className="h-full w-full object-cover" />
        </div>

        {/* Product Details */}
        <div className="flex flex-col">
          <div className="mb-4">
            <Badge variant="secondary" className="mb-3">
              {product.category}
            </Badge>
            <h1 className="mb-2 text-4xl font-bold tracking-tight">{product.name}</h1>
            {product.price > 0 && (
              <p className="text-3xl font-semibold text-primary">
                ${product.price.toFixed(2)}
              </p>
            )}
          </div>

          {product.description && (
            <div className="mb-6">
              <h2 className="mb-2 text-lg font-semibold">Description</h2>
              <p className="text-muted-foreground leading-relaxed">{product.description}</p>
            </div>
          )}

          <Card className="mt-auto">
            <CardContent className="p-6">
              <h3 className="mb-3 text-lg font-semibold">Interested in this item?</h3>
              <p className="mb-4 text-sm text-muted-foreground">
                Contact us for more information, availability, or to place an order.
              </p>
              <Button asChild className="w-full" size="lg">
                <Link to="/contact">
                  <Mail className="mr-2 h-5 w-5" />
                  Contact Us
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
