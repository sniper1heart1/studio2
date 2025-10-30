import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import { cn } from '@/lib/utils';
import { Cairo, Inter } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const cairo = Cairo({
  subsets: ['latin', 'arabic'],
  variable: '--font-cairo',
});


export const metadata: Metadata = {
  title: 'SoukVerse - Your Modern E-commerce Destination',
  description: 'Discover the latest trends in fashion, electronics, and more. Shop daily deals and unique products on SoukVerse.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
       <body className={cn("font-body antialiased min-h-screen flex flex-col", inter.variable, cairo.variable)}>
        <Header />
        <main className="flex-grow bg-background">{children}</main>
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
