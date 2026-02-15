/**
 * Maps product categories to their corresponding generated static image assets.
 * Returns the asset path for matching categories, undefined otherwise.
 */
export function resolveProductImage(product: { category: string; name: string }): string | undefined {
  const categoryLower = product.category.toLowerCase();
  
  // Map categories to their generated product-style images
  const imageMap: Record<string, string> = {
    'kurti': '/assets/generated/aura-luxe-product-kurti.dim_1024x1024.png',
    'kurtis': '/assets/generated/aura-luxe-product-kurti.dim_1024x1024.png',
    'lehenga': '/assets/generated/aura-luxe-product-lehenga.dim_1024x1024.png',
    'lehengas': '/assets/generated/aura-luxe-product-lehenga.dim_1024x1024.png',
    'saree': '/assets/generated/aura-luxe-product-saree.dim_1024x1024.png',
    'sarees': '/assets/generated/aura-luxe-product-saree.dim_1024x1024.png',
    'party wear': '/assets/generated/aura-luxe-product-party-wear.dim_1024x1024.png',
    'partywear': '/assets/generated/aura-luxe-product-party-wear.dim_1024x1024.png',
    'three piece': '/assets/generated/aura-luxe-product-three-piece.dim_1024x1024.png',
    'three-piece': '/assets/generated/aura-luxe-product-three-piece.dim_1024x1024.png',
    'cotton set': '/assets/generated/aura-luxe-product-cotton-set.dim_1024x1024.png',
    'cotton-set': '/assets/generated/aura-luxe-product-cotton-set.dim_1024x1024.png',
  };
  
  return imageMap[categoryLower];
}
