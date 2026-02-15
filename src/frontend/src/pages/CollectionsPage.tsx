import { Link } from '@tanstack/react-router';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useCategories } from '../hooks/useQueries';
import { ArrowRight, Loader2 } from 'lucide-react';

export default function CollectionsPage() {
  const { data: categories, isLoading } = useCategories();

  const allCategories = [
    'Kurti',
    'Lehenga',
    'Kurti Set',
    'Three-Piece',
    'Cotton Set',
    'Normal Kurtis',
    'Party Wear',
    'Traditional Wear',
    'Sarees',
  ];

  return (
    <div className="container py-12 md:py-16">
      <div className="mb-12">
        <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl">Our Collections</h1>
        <p className="text-lg text-muted-foreground">
          Browse through our exquisite range of ladies fashion. Each collection is carefully curated to bring you the finest in traditional and contemporary wear.
        </p>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {allCategories.map((categoryName) => (
            <Link
              key={categoryName}
              to="/category/$categoryName"
              params={{ categoryName }}
            >
              <Card className="group h-full transition-all hover:shadow-lg hover:scale-[1.02]">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    {categoryName}
                    <ArrowRight className="h-5 w-5 text-primary transition-transform group-hover:translate-x-1" />
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Explore our beautiful collection of {categoryName.toLowerCase()}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
