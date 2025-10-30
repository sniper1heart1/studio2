'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useCallback } from 'react';
import { filterOptions } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Slider } from '@/components/ui/slider';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export function ProductFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const createQueryString = useCallback(
    (name: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      const currentValues = params.getAll(name);

      if (currentValues.includes(value)) {
        // Deselect if already selected (for checkboxes)
        const newValues = currentValues.filter((v) => v !== value);
        params.delete(name);
        newValues.forEach(v => params.append(name, v));
      } else {
        // Select (for checkboxes)
        params.append(name, value);
      }
      return params.toString();
    },
    [searchParams]
  );
  
  const setQueryString = useCallback(
    (name: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set(name, value);
      return params.toString();
    },
    [searchParams]
  );

  const clearFilters = () => {
    const params = new URLSearchParams(searchParams.toString());
    const query = params.get('q');
    const newParams = new URLSearchParams();
    if(query) newParams.set('q', query);
    router.push(`${pathname}?${newParams.toString()}`);
  }

  const selectedBrands = searchParams.getAll('brand');
  const selectedColors = searchParams.getAll('color');
  const selectedSize = searchParams.get('size');
  const maxPrice = searchParams.get('maxPrice');

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Filters</h3>
        <Button variant="ghost" size="sm" onClick={clearFilters}>Clear all</Button>
      </div>

      <Accordion type="multiple" defaultValue={['price', 'brand', 'color', 'size']} className="w-full">
        <AccordionItem value="price">
          <AccordionTrigger>Price</AccordionTrigger>
          <AccordionContent className="pt-4">
            <Label>Max Price: ${maxPrice || 500}</Label>
            <Slider
              defaultValue={[maxPrice ? parseInt(maxPrice) : 500]}
              max={500}
              step={10}
              onValueCommit={(value) => router.push(`${pathname}?${setQueryString('maxPrice', value[0].toString())}`)}
            />
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="brand">
          <AccordionTrigger>Brand</AccordionTrigger>
          <AccordionContent className="pt-4 space-y-2">
            {filterOptions.brands.map((brand) => (
              <div key={brand} className="flex items-center gap-2">
                <Checkbox
                  id={`brand-${brand}`}
                  checked={selectedBrands.includes(brand)}
                  onCheckedChange={() => router.push(`${pathname}?${createQueryString('brand', brand)}`)}
                />
                <Label htmlFor={`brand-${brand}`} className="font-normal">{brand}</Label>
              </div>
            ))}
          </AccordionContent>
        </AccordionItem>
        
        <AccordionItem value="color">
          <AccordionTrigger>Color</AccordionTrigger>
          <AccordionContent className="pt-4 space-y-2">
            {filterOptions.colors.map((color) => (
              <div key={color} className="flex items-center gap-2">
                <Checkbox
                  id={`color-${color}`}
                  checked={selectedColors.includes(color)}
                  onCheckedChange={() => router.push(`${pathname}?${createQueryString('color', color)}`)}
                />
                <Label htmlFor={`color-${color}`} className="font-normal">{color}</Label>
              </div>
            ))}
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="size">
          <AccordionTrigger>Size</AccordionTrigger>
          <AccordionContent className="pt-4">
            <RadioGroup
              value={selectedSize || undefined}
              onValueChange={(value) => router.push(`${pathname}?${setQueryString('size', value)}`)}
              className="grid grid-cols-4 gap-2"
            >
              {filterOptions.sizes.map((size) => (
                <Label
                  key={size}
                  htmlFor={`size-${size}`}
                  className={`border rounded-md p-2 text-center cursor-pointer transition-colors ${selectedSize === size ? 'bg-primary text-primary-foreground border-primary' : 'hover:bg-accent'}`}
                >
                  {size}
                  <RadioGroupItem value={size} id={`size-${size}`} className="sr-only" />
                </Label>
              ))}
            </RadioGroup>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
