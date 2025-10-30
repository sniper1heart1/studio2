'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, ShoppingCart, User, Heart, X, Search } from 'lucide-react';
import { navLinks } from '@/lib/data';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Logo } from '@/components/logo';
import IntelligentSearch from '@/components/intelligent-search';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card shadow-sm">
      <div className="container mx-auto px-4">
        {/* Top Bar */}
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="md:hidden">
              <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <Menu className="h-6 w-6" />
                    <span className="sr-only">Open menu</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-full max-w-sm">
                  <div className="p-6">
                    <div className="flex justify-between items-center mb-6">
                      <Logo onClick={() => setIsMobileMenuOpen(false)} />
                       <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(false)}>
                          <X className="h-6 w-6" />
                          <span className="sr-only">Close menu</span>
                       </Button>
                    </div>
                    <nav className="flex flex-col gap-4">
                      {navLinks.map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="text-lg font-medium text-foreground/80 hover:text-primary transition-colors"
                        >
                          {link.label}
                        </Link>
                      ))}
                    </nav>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
            <Logo />
          </div>

          <div className="hidden md:flex flex-1 justify-center px-8 lg:px-16">
            <div className="w-full max-w-lg">
              <IntelligentSearch />
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button asChild variant="ghost" className="hidden md:flex">
              <Link href="/account">
                <User className="h-5 w-5 mr-2" />
                <span className="text-sm font-medium">Account</span>
              </Link>
            </Button>
            <Button asChild variant="ghost" className="hidden md:flex">
              <Link href="/wishlist">
                <Heart className="h-5 w-5 mr-2" />
                 <span className="text-sm font-medium">Wishlist</span>
              </Link>
            </Button>
            <Button asChild variant="ghost" className="hidden md:flex">
              <Link href="/cart">
                <ShoppingCart className="h-5 w-5 mr-2" />
                <span className="text-sm font-medium">Cart</span>
              </Link>
            </Button>
            {/* Mobile Icons */}
            <div className="flex md:hidden items-center gap-2">
              <Button asChild variant="ghost" size="icon"><Link href="/account"><User className="h-5 w-5" /><span className="sr-only">Account</span></Link></Button>
              <Button asChild variant="ghost" size="icon"><Link href="/wishlist"><Heart className="h-5 w-5" /><span className="sr-only">Wishlist</span></Link></Button>
              <Button asChild variant="ghost" size="icon"><Link href="/cart"><ShoppingCart className="h-5 w-5" /><span className="sr-only">Cart</span></Link></Button>
            </div>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden py-2">
          <IntelligentSearch />
        </div>

        {/* Bottom Nav */}
        <nav className="hidden md:flex items-center justify-center gap-6 text-sm font-semibold h-12 border-t">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-foreground/80 transition-colors hover:text-primary relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-primary after:scale-x-0 after:origin-left after:transition-transform hover:after:scale-x-100"
            >
              {link.label}
            </Link>
          ))}
          <Link href="/products?deals=true" className="text-destructive/80 transition-colors hover:text-destructive font-bold">Deals</Link>
          <Link href="/products?sort=newest" className="text-green-600/80 transition-colors hover:text-green-600 font-bold">New</Link>
        </nav>
      </div>
    </header>
  );
}
