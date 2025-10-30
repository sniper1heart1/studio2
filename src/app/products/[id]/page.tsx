import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { products, categories } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Rating } from '@/components/ui/rating';
import { ProductGrid } from '@/components/product-grid';
import { Separator } from '@/components/ui/separator';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Star, ShieldCheck, Truck } from 'lucide-react';

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = products.find((p) => p.id === params.id);

  if (!product) {
    notFound();
  }

  const relatedProducts = products.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 4);

  const hasDiscount = product.originalPrice && product.originalPrice > product.price;

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        <div className="md:sticky md:top-24 self-start">
          <Carousel>
            <CarouselContent>
              {product.images.map((img, index) => (
                <CarouselItem key={index}>
                  <div className="aspect-square relative overflow-hidden rounded-lg shadow-lg">
                    <Image
                      src={img.url}
                      alt={`${product.name} - view ${index + 1}`}
                      fill
                      className="object-cover"
                      data-ai-hint={img.alt}
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            {product.images.length > 1 && <>
              <CarouselPrevious className="left-4"/>
              <CarouselNext className="right-4"/>
            </>}
          </Carousel>
        </div>

        <div>
          <div className="space-y-4">
            <div className="space-y-2">
              <nav className="text-sm">
                <ol className="flex items-center gap-2">
                  <li><Link href="/products" className="hover:text-primary">Products</Link></li>
                  <li><span className="text-muted-foreground">/</span></li>
                  <li><Link href={`/products?category=${product.category}`} className="hover:text-primary">{product.category}</Link></li>
                </ol>
              </nav>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight">{product.name}</h1>
              <p className="text-muted-foreground">{product.brand}</p>
            </div>
            
            <div className="flex items-center gap-4">
              <Rating rating={product.rating} showLabel />
              <span className="text-sm text-muted-foreground">({product.reviewCount} reviews)</span>
            </div>

            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-bold text-primary">${product.price.toFixed(2)}</span>
              {hasDiscount && (
                <span className="text-xl text-muted-foreground line-through">${product.originalPrice?.toFixed(2)}</span>
              )}
            </div>

            <p className="text-muted-foreground">{product.description}</p>
            
            {product.colors.length > 0 && (
              <div className="space-y-2">
                <Label className="font-semibold">Color</Label>
                <div className="flex gap-2">
                  {product.colors.map(color => (
                    <Button key={color} variant="outline" size="sm">{color}</Button>
                  ))}
                </div>
              </div>
            )}
            
            {product.sizes.length > 0 && product.sizes[0] !== 'One Size' && (
              <div className="space-y-2">
                <Label className="font-semibold">Size</Label>
                <RadioGroup defaultValue={product.sizes[0]} className="flex gap-2">
                  {product.sizes.map(size => (
                     <Label key={size} htmlFor={`size-${size}`} className="border rounded-md p-2 px-4 text-center cursor-pointer has-[:checked]:bg-primary has-[:checked]:text-primary-foreground has-[:checked]:border-primary hover:bg-accent transition-colors">
                        {size}
                        <RadioGroupItem value={size} id={`size-${size}`} className="sr-only" />
                      </Label>
                  ))}
                </RadioGroup>
              </div>
            )}

            <Button size="lg" className="w-full">Add to Cart</Button>
            
            <div className="grid grid-cols-2 gap-4 text-sm pt-4">
              <div className="flex items-center gap-2"><Truck className="w-5 h-5 text-primary" /><span>Free Shipping on orders $50+</span></div>
              <div className="flex items-center gap-2"><ShieldCheck className="w-5 h-5 text-primary" /><span>2-Year Warranty Included</span></div>
            </div>

            <Accordion type="single" collapsible defaultValue="details" className="w-full pt-4">
              <AccordionItem value="details">
                <AccordionTrigger>Product Details</AccordionTrigger>
                <AccordionContent>
                  <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                    {product.details.map(detail => <li key={detail.label}><strong>{detail.label}:</strong> {detail.value}</li>)}
                  </ul>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="reviews">
                <AccordionTrigger>Reviews ({product.reviewCount})</AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-4">
                    {product.reviews?.map(review => (
                      <div key={review.id} className="border-b pb-4 last:border-b-0">
                        <div className="flex justify-between items-center">
                          <p className="font-semibold">{review.author}</p>
                          <Rating rating={review.rating} size={14} />
                        </div>
                        <p className="text-xs text-muted-foreground mb-2">{new Date(review.date).toLocaleDateString()}</p>
                        <p className="text-sm text-muted-foreground">{review.text}</p>
                      </div>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </div>
      
      {relatedProducts.length > 0 && (
        <section className="mt-16 md:mt-24">
          <h2 className="text-2xl font-bold tracking-tight mb-8">You Might Also Like</h2>
          <ProductGrid products={relatedProducts} />
        </section>
      )}
    </div>
  );
}
