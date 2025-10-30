import { HeroBanners } from "@/components/hero-banners";
import { ProductCategories } from "@/components/product-categories";
import { DealsOfTheDay } from "@/components/deals-of-the-day";
import { featuredProducts } from "@/lib/data";
import { ProductGrid } from "@/components/product-grid";

export default function Home() {
  return (
    <div className="flex flex-col gap-12 md:gap-16 lg:gap-20 pb-12 md:pb-16 lg:pb-20">
      <HeroBanners />
      <div className="container mx-auto px-4">
        <ProductCategories />
      </div>
      <div className="container mx-auto px-4">
        <DealsOfTheDay />
      </div>
      <div className="container mx-auto px-4">
        <section>
          <h2 className="text-3xl font-bold tracking-tight mb-8 text-center">Featured Products</h2>
          <ProductGrid products={featuredProducts} />
        </section>
      </div>
    </div>
  );
}
