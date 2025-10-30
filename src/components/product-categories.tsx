import Image from 'next/image';
import Link from 'next/link';
import { categories } from '@/lib/data';

export function ProductCategories() {
  return (
    <section aria-labelledby="product-categories-heading">
      <h2 id="product-categories-heading" className="text-3xl font-bold tracking-tight mb-8 text-center">
        Shop by Category
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
        {categories.map((category) => (
          <Link href={category.href} key={category.id} className="group block text-center">
            <div className="relative overflow-hidden rounded-full aspect-square shadow-md group-hover:shadow-xl transition-shadow">
              <Image
                src={category.image.url}
                alt={category.image.alt}
                width={400}
                height={400}
                className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                data-ai-hint={category.image.alt}
              />
            </div>
            <h3 className="mt-4 font-semibold text-sm md:text-base group-hover:text-primary transition-colors">
              {category.name}
            </h3>
          </Link>
        ))}
      </div>
    </section>
  );
}
