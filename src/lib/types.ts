export type NavLink = {
  href: string;
  label: string;
  sublinks?: NavLink[];
};

export type Image = {
  id: string;
  url: string;
  alt: string;
};

export type Review = {
  id: string;
  author: string;
  rating: number;
  date: string;
  text: string;
};

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: string;
  subcategory?: string;
  brand: string;
  images: Image[];
  rating: number;
  reviewCount: number;
  stock: number;
  colors: string[];
  sizes: string[];
  reviews?: Review[];
  details: { label: string; value: string }[];
};

export type Category = {
  id: string;
  name: string;
  image: Image;
  href: string;
  subcategories?: {
    id: string;
    name: string;
    href: string;
  }[];
};

export type HeroBanner = {
  id: string;
  title: string;
  subtitle: string;
  image: Image;
  href: string;
  ctaText: string;
};
