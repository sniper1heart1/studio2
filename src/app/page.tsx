import { HeroBanners } from "@/components/hero-banners";
import { ProductCategories } from "@/components/product-categories";
import { DealsOfTheDay } from "@/components/deals-of-the-day";
import { featuredProducts, dealsOfTheDay } from "@/lib/data";
import { ProductGrid } from "@/components/product-grid";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { CategoryShowcase } from "@/components/category-showcase";

export default function Home() {
  return (
    <div className="flex flex-col gap-12 md:gap-16 lg:gap-20 pb-12 md:pb-16 lg:pb-20">
      <HeroBanners />
      <div className="container mx-auto px-4">
        <ProductCategories />
      </div>
      <div className="container mx-auto px-4">
        <CategoryShowcase 
          title="Best Sellers"
          description="Our most popular products, loved by customers."
          products={featuredProducts}
          href="/products?sort=rating-desc"
        />
      </div>
       <div className="container mx-auto px-4">
        <DealsOfTheDay />
      </div>
       <div className="container mx-auto px-4">
         <CategoryShowcase 
          title="New Arrivals"
          description="Check out the latest additions to our collection."
          products={dealsOfTheDay}
          href="/products?sort=newest"
        />
      </div>
    </div>
  );
}
