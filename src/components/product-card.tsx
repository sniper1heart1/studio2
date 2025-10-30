import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Rating } from '@/components/ui/rating';

type ProductCardProps = {
  product: Product;
  className?: string;
};

export function ProductCard({ product, className }: ProductCardProps) {
  const hasDiscount = product.originalPrice && product.originalPrice > product.price;

  return (
    <Card className={cn('overflow-hidden h-full flex flex-col group transition-all duration-300 hover:shadow-lg hover:-translate-y-1', className)}>
      <Link href={`/products/${product.id}`} className="block overflow-hidden relative">
        {hasDiscount && (
          <Badge variant="destructive" className="absolute top-2 left-2 z-10">
            SALE
          </Badge>
        )}
        <Image
          src={product.images[0].url}
          alt={product.images[0].alt}
          width={600}
          height={800}
          className="object-cover aspect-[3/4] w-full group-hover:scale-105 transition-transform duration-300"
          data-ai-hint={product.images[0].alt}
        />
      </Link>
      <CardContent className="p-4 flex-grow flex flex-col">
        <div className="flex-grow">
          <p className="text-sm text-muted-foreground">{product.brand}</p>
          <h3 className="font-semibold text-base mt-1">
            <Link href={`/products/${product.id}`} className="hover:text-primary transition-colors">
              {product.name}
            </Link>
          </h3>
          <div className="flex items-center gap-2 mt-2">
            <Rating rating={product.rating} size={14} />
            <span className="text-xs text-muted-foreground">({product.reviewCount})</span>
          </div>
        </div>
        <div className="flex items-baseline gap-2 mt-4">
          <p className="text-xl font-bold text-primary">${product.price.toFixed(2)}</p>
          {hasDiscount && (
            <p className="text-sm text-muted-foreground line-through">${product.originalPrice?.toFixed(2)}</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
