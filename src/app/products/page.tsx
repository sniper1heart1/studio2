import { products } from '@/lib/data';
import { ProductGrid } from '@/components/product-grid';
import { ProductFilters } from '@/components/product-filters';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ChevronDown } from 'lucide-react';
import type { Product } from '@/lib/types';

type SearchParams = {
  q?: string;
  category?: string;
  brand?: string | string[];
  color?: string | string[];
  size?: string;
  maxPrice?: string;
  sort?: string;
};

function filterAndSortProducts(params: SearchParams): Product[] {
  let filtered = [...products];

  if (params.q) {
    const query = params.q.toLowerCase();
    filtered = filtered.filter(p => 
      p.name.toLowerCase().includes(query) || 
      p.brand.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query)
    );
  }

  if (params.category) {
    filtered = filtered.filter(p => p.category === params.category);
  }

  if (params.brand) {
    const brands = Array.isArray(params.brand) ? params.brand : [params.brand];
    filtered = filtered.filter(p => brands.includes(p.brand));
  }
  
  if (params.color) {
    const colors = Array.isArray(params.color) ? params.color : [params.color];
    filtered = filtered.filter(p => p.colors.some(c => colors.includes(c)));
  }
  
  if (params.size) {
    filtered = filtered.filter(p => p.sizes.includes(params.size as string));
  }

  if (params.maxPrice) {
    filtered = filtered.filter(p => p.price <= parseInt(params.maxPrice as string));
  }

  switch(params.sort) {
    case 'price-asc':
      filtered.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      filtered.sort((a, b) => b.price - a.price);
      break;
    case 'rating-desc':
      filtered.sort((a, b) => b.rating - a.rating);
      break;
    default: // Newest
      // Mock: Assuming original order is newest
      break;
  }
  
  return filtered;
}

export default function ProductsPage({ searchParams }: { searchParams: SearchParams }) {
  const filteredProducts = filterAndSortProducts(searchParams);

  const getPageTitle = () => {
    if (searchParams.q) return `Search results for "${searchParams.q}"`;
    if (searchParams.category) return searchParams.category;
    return "All Products";
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        <aside className="lg:col-span-1 lg:sticky lg:top-24">
          <ProductFilters />
        </aside>
        <main className="lg:col-span-3">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight capitalize">{getPageTitle()}</h1>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">{filteredProducts.length} items</span>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm">
                    Sort By <ChevronDown className="ml-2 h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>Newest</DropdownMenuItem>
                  <DropdownMenuItem>Price: Low to High</DropdownMenuItem>
                  <DropdownMenuItem>Price: High to Low</DropdownMenuItem>
                  <DropdownMenuItem>Top Rated</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
          <ProductGrid products={filteredProducts} />
        </main>
      </div>
    </div>
  );
}
