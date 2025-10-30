import { products } from "@/lib/data";
import { ProductGrid } from "@/components/product-grid";

export default function WishlistPage() {
  // Mock: Show a few products in the wishlist
  const wishlistItems = products.slice(2, 6);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="space-y-2 mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Your Wishlist</h1>
        <p className="text-muted-foreground">A collection of items you love.</p>
      </div>
      <ProductGrid products={wishlistItems} />
    </div>
  );
}
