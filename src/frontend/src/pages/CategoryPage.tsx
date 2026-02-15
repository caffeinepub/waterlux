import { useState, useMemo } from 'react';
import { useParams, Link } from '@tanstack/react-router';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useProducts } from '../hooks/useQueries';
import ProductGrid from '../components/catalog/ProductGrid';
import { Search, Loader2 } from 'lucide-react';

export default function CategoryPage() {
  const { categoryName } = useParams({ from: '/category/$categoryName' });
  const { data: products, isLoading } = useProducts();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    if (!products) return [];

    let filtered = products.filter(
      (product) =>
        product.category.toLowerCase() === categoryName.toLowerCase() ||
        categoryName.toLowerCase().includes(product.category.toLowerCase()) ||
        product.category.toLowerCase().includes(categoryName.toLowerCase())
    );

    if (searchQuery) {
      filtered = filtered.filter((product) =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered;
  }, [products, categoryName, searchQuery]);

  return (
    <div className="container py-12 md:py-16">
      <div className="mb-8">
        <h1 className="mb-2 text-4xl font-bold tracking-tight">{categoryName}</h1>
        <p className="text-muted-foreground">
          {filteredProducts.length} {filteredProducts.length === 1 ? 'item' : 'items'} available
        </p>
      </div>

      {/* Search and Filters */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end">
        <div className="flex-1">
          <Label htmlFor="search" className="mb-2 block">
            Search Products
          </Label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="search"
              type="text"
              placeholder="Search by name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
        </div>
      </div>

      {/* Products Grid */}
      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="py-12 text-center">
          <p className="mb-4 text-lg text-muted-foreground">
            No products found in this category yet.
          </p>
          <Link
            to="/collections"
            className="text-primary hover:underline"
          >
            Browse all collections
          </Link>
        </div>
      ) : (
        <ProductGrid products={filteredProducts} />
      )}
    </div>
  );
}
