import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useCategories } from '../hooks/useQueries';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function HomePage() {
  const { data: categories, isLoading } = useCategories();

  const featuredCategories = [
    { name: 'Kurti', description: 'Elegant everyday wear' },
    { name: 'Lehenga', description: 'Traditional bridal & festive' },
    { name: 'Sarees', description: 'Timeless elegance' },
    { name: 'Party Wear', description: 'Glamorous evening styles' },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-muted/20 to-background">
        <div className="container py-16 md:py-24">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-center">
            <div className="flex flex-col justify-center space-y-6">
              <div className="inline-flex items-center gap-2 text-primary">
                <Sparkles className="h-5 w-5" />
                <span className="text-sm font-medium uppercase tracking-wider">New Collection</span>
              </div>
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
                Discover Timeless Elegance
              </h1>
              <p className="text-lg text-muted-foreground md:text-xl">
                Explore our curated collection of exquisite ladies fashion. From traditional sarees to contemporary kurtis, find your perfect style at AURA LUXE.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg" className="text-base">
                  <Link to="/collections">
                    Browse Collections <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="text-base">
                  <Link to="/about">Learn More</Link>
                </Button>
              </div>
            </div>
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl shadow-2xl">
              <img
                src="/assets/generated/aura-luxe-hero-banner.dim_1600x600.png"
                alt="AURA LUXE Fashion Collection"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="container py-16 md:py-24">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">Our Collections</h2>
          <p className="text-lg text-muted-foreground">
            Discover our carefully curated selection of ladies fashion
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredCategories.map((category) => (
            <Link
              key={category.name}
              to="/category/$categoryName"
              params={{ categoryName: category.name }}
            >
              <Card className="group overflow-hidden transition-all hover:shadow-lg hover:scale-[1.02]">
                <CardContent className="p-6">
                  <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <Sparkles className="h-8 w-8" />
                  </div>
                  <h3 className="mb-2 text-xl font-semibold">{category.name}</h3>
                  <p className="text-sm text-muted-foreground">{category.description}</p>
                  <div className="mt-4 flex items-center text-sm font-medium text-primary">
                    Explore <ArrowRight className="ml-1 h-4 w-4" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-muted/30 py-16 md:py-24">
        <div className="container text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Ready to Find Your Perfect Style?
          </h2>
          <p className="mb-8 text-lg text-muted-foreground">
            Visit our collections or get in touch with us for personalized assistance
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Button asChild size="lg">
              <Link to="/collections">View All Collections</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
