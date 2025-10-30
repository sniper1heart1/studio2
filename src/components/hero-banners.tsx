'use client';

import Image from 'next/image';
import Link from 'next/link';
import Autoplay from 'embla-carousel-autoplay';
import { heroBanners } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

export function HeroBanners() {
  return (
    <section aria-label="Hero Banners">
      <Carousel
        className="w-full"
        plugins={[Autoplay({ delay: 5000, stopOnInteraction: true })]}
        opts={{ loop: true }}
      >
        <CarouselContent>
          {heroBanners.map((banner) => (
            <CarouselItem key={banner.id}>
              <div className="relative w-full h-[400px] md:h-[500px] lg:h-[600px]">
                <Image
                  src={banner.image.url}
                  alt={banner.image.alt}
                  fill
                  priority={banner.id === 'banner-1'}
                  className="object-cover"
                  data-ai-hint={banner.image.alt}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute inset-0 flex items-end p-8 md:p-16">
                  <div className="max-w-xl text-white">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
                      {banner.title}
                    </h2>
                    <p className="mt-2 md:mt-4 text-base md:text-lg text-white/90">
                      {banner.subtitle}
                    </p>
                    <Button asChild size="lg" className="mt-6 bg-primary text-primary-foreground hover:bg-primary/90">
                      <Link href={banner.href}>{banner.ctaText}</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 hidden md:inline-flex" />
        <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 hidden md:inline-flex" />
      </Carousel>
    </section>
  );
}
