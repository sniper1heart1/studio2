import { dealsOfTheDay } from '@/lib/data';
import { ProductCard } from '@/components/product-card';
import { Clock } from 'lucide-react';

export function DealsOfTheDay() {
  return (
    <section aria-labelledby="deals-heading">
      <div className="flex items-center justify-center gap-4 mb-8">
        <Clock className="w-8 h-8 text-primary" />
        <h2 id="deals-heading" className="text-3xl font-bold tracking-tight text-center">
          Deals of the Day
        </h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {dealsOfTheDay.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
