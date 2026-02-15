import { Card, CardContent } from '@/components/ui/card';
import { Sparkles, Heart, Award } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="container py-12 md:py-16">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl">About AURA LUXE</h1>
          <p className="text-lg text-muted-foreground">
            Your destination for elegant ladies fashion
          </p>
        </div>

        <div className="prose prose-lg mx-auto mb-12 max-w-none">
          <p className="text-lg leading-relaxed text-muted-foreground">
            Welcome to AURA LUXE, where tradition meets contemporary elegance. We are passionate about bringing you the finest collection of ladies fashion, carefully curated to celebrate the beauty and diversity of Indian ethnic wear.
          </p>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Our collection spans from timeless sarees and elegant lehengas to modern kurtis and designer sets. Whether you're looking for everyday comfort in our cotton collections or seeking that perfect outfit for a special celebration, AURA LUXE offers styles that blend traditional craftsmanship with modern sensibilities.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <Card>
            <CardContent className="p-6 text-center">
              <div className="mb-4 flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Sparkles className="h-8 w-8" />
                </div>
              </div>
              <h3 className="mb-2 text-lg font-semibold">Quality Selection</h3>
              <p className="text-sm text-muted-foreground">
                Every piece in our collection is handpicked for its quality, design, and craftsmanship.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <div className="mb-4 flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Heart className="h-8 w-8" />
                </div>
              </div>
              <h3 className="mb-2 text-lg font-semibold">Customer Care</h3>
              <p className="text-sm text-muted-foreground">
                We're dedicated to helping you find the perfect outfit for every occasion.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <div className="mb-4 flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Award className="h-8 w-8" />
                </div>
              </div>
              <h3 className="mb-2 text-lg font-semibold">Trusted Brand</h3>
              <p className="text-sm text-muted-foreground">
                Building lasting relationships through authentic fashion and exceptional service.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="mt-12 rounded-2xl bg-muted/30 p-8 text-center">
          <h2 className="mb-4 text-2xl font-bold">Our Collections</h2>
          <p className="mb-6 text-muted-foreground">
            From traditional sarees to contemporary kurtis, party wear to everyday cotton sets, we offer a diverse range of styles to suit every taste and occasion.
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {['Kurti', 'Lehenga', 'Kurti Set', 'Three-Piece', 'Cotton Set', 'Party Wear', 'Traditional Wear', 'Sarees'].map((item) => (
              <span
                key={item}
                className="rounded-full bg-background px-4 py-2 text-sm font-medium"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
