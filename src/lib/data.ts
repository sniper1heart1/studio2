import type { Product, Category, NavLink, Review, HeroBanner } from './types';

function findImage(id: string) {
  // This is a mock function. In a real app, you'd fetch this from a CMS or DB.
  // We are assuming PlaceHolderImages is populated from the JSON file.
  // This is a workaround because we can't directly import from JSON in this context.
  const images = [
    { "id": "hero-1", "url": "https://picsum.photos/seed/hero1/1280/600", "alt": "fashion sale" },
    { "id": "hero-2", "url": "https://picsum.photos/seed/hero2/1280/600", "alt": "tech gadgets" },
    { "id": "hero-3", "url": "https://picsum.photos/seed/hero3/1280/600", "alt": "modern interior" },
    { "id": "category-men", "url": "https://picsum.photos/seed/catmen/400/500", "alt": "male model" },
    { "id": "category-women", "url": "https://picsum.photos/seed/catwomen/400/500", "alt": "female model" },
    { "id": "category-electronics", "url": "https://picsum.photos/seed/catelec/400/500", "alt": "gadgets flatlay" },
    { "id": "category-beauty", "url": "https://picsum.photos/seed/catbeauty/400/500", "alt": "cosmetics makeup" },
    { "id": "category-home", "url": "https://picsum.photos/seed/cathome/400/500", "alt": "living room" },
    { "id": "category-kids", "url": "https://picsum.photos/seed/catkids/400/500", "alt": "happy children" },
    { "id": "product-1-1", "url": "https://picsum.photos/seed/p11/600/800", "alt": "white t-shirt" },
    { "id": "product-1-2", "url": "https://picsum.photos/seed/p12/600/800", "alt": "t-shirt model" },
    { "id": "product-2-1", "url": "https://picsum.photos/seed/p21/600/600", "alt": "headphones product" },
    { "id": "product-3-1", "url": "https://picsum.photos/seed/p31/600/800", "alt": "summer dress" },
    { "id": "product-4-1", "url": "https://picsum.photos/seed/p41/600/600", "alt": "skincare bottles" },
    { "id": "product-5-1", "url": "https://picsum.photos/seed/p51/600/800", "alt": "modern chair" },
    { "id": "product-6-1", "url": "https://picsum.photos/seed/p61/600/600", "alt": "kids shoes" },
    { "id": "product-7-1", "url": "https://picsum.photos/seed/p71/600/600", "alt": "smartwatch screen" },
    { "id": "product-8-1", "url": "https://picsum.photos/seed/p81/600/600", "alt": "leather handbag" },
  ];
  const image = images.find(img => img.id === id);
  return image ? { id, url: image.url, alt: image.alt } : { id: 'default', url: 'https://picsum.photos/seed/default/400/400', alt: 'placeholder' };
}

export const navLinks: NavLink[] = [
  { href: '/products?category=women', label: 'Women' },
  { href: '/products?category=men', label: 'Men' },
  { href: '/products?category=kids', label: 'Kids' },
  { href: '/products?category=home', label: 'Home' },
  { href: '/products?category=electronics', label: 'Electronics' },
  { href: '/products?category=beauty', label: 'Cosmetics' },
];

export const heroBanners: HeroBanner[] = [
  {
    id: 'banner-1',
    title: "Summer Styles are Here",
    subtitle: "Up to 50% off on the new collection for Women & Men.",
    image: findImage('hero-1'),
    href: "/products?category=women",
    ctaText: "Shop Women"
  },
  {
    id: 'banner-2',
    title: "Upgrade Your Tech",
    subtitle: "The latest gadgets and electronics at unbeatable prices.",
    image: findImage('hero-2'),
    href: "/products?category=electronics",
    ctaText: "Explore Tech"
  },
  {
    id: 'banner-3',
    title: "Modern Home Essentials",
    subtitle: "Elevate your living space with our stylish decor.",
    image: findImage('hero-3'),
    href: "/products?category=home",
    ctaText: "Shop Home"
  },
];

export const categories: Category[] = [
  { id: 'men', name: "Men", image: findImage('category-men'), href: '/products?category=men' },
  { id: 'women', name: "Women", image: findImage('category-women'), href: '/products?category=women' },
  { id: 'electronics', name: 'Electronics', image: findImage('category-electronics'), href: '/products?category=electronics' },
  { id: 'beauty', name: 'Beauty', image: findImage('category-beauty'), href: '/products?category=beauty' },
  { id: 'home', name: 'Home', image: findImage('category-home'), href: '/products?category=home' },
  { id: 'kids', name: 'Kids', image: findImage('category-kids'), href: '/products?category=kids' },
];

const reviews: Review[] = [
    { id: 'review-1', author: 'Jane Doe', rating: 5, date: '2023-05-10', text: 'Absolutely love this! The quality is amazing for the price.' },
    { id: 'review-2', author: 'John Smith', rating: 4, date: '2023-05-12', text: 'Pretty good, but could be better in terms of material.' },
    { id: 'review-3', author: 'Emily White', rating: 5, date: '2023-06-01', text: 'Exceeded my expectations. Highly recommended.' },
];

export const products: Product[] = [
  {
    id: 'modern-tee-1',
    name: 'Modern Cotton Tee',
    description: 'A classic tee made from 100% premium cotton. Soft, breathable, and perfect for everyday wear. Features a subtle embroidered logo.',
    price: 29.99,
    category: 'Men',
    brand: 'UrbanWear',
    images: [findImage('product-1-1'), findImage('product-1-2')],
    rating: 4.5,
    reviewCount: 120,
    stock: 50,
    colors: ['White', 'Black', 'Navy'],
    sizes: ['S', 'M', 'L', 'XL'],
    reviews,
    details: [
      { label: 'Fabric', value: '100% Cotton' },
      { label: 'Fit', value: 'Regular' },
      { label: 'Origin', value: 'Made in USA' },
    ]
  },
  {
    id: 'wireless-headphones-2',
    name: 'Aura Wireless Headphones',
    description: 'Immerse yourself in sound with these noise-cancelling wireless headphones. 30-hour battery life and crystal-clear audio.',
    price: 199.99,
    originalPrice: 249.99,
    category: 'Electronics',
    brand: 'SoundWave',
    images: [findImage('product-2-1')],
    rating: 4.8,
    reviewCount: 350,
    stock: 25,
    colors: ['Matte Black', 'Silver', 'Rose Gold'],
    sizes: ['One Size'],
    reviews,
    details: [
      { label: 'Connectivity', value: 'Bluetooth 5.2' },
      { label: 'Battery', value: '30 Hours' },
      { label: 'Features', value: 'Active Noise Cancellation' },
    ]
  },
  {
    id: 'summer-dress-3',
    name: 'Floral Summer Dress',
    description: 'Light and airy floral dress, perfect for warm summer days. Made from a sustainable viscose blend.',
    price: 79.99,
    category: 'Women',
    brand: 'BohoChic',
    images: [findImage('product-3-1')],
    rating: 4.7,
    reviewCount: 85,
    stock: 40,
    colors: ['Sunburst Yellow', 'Sky Blue'],
    sizes: ['XS', 'S', 'M', 'L'],
    reviews,
    details: [
      { label: 'Fabric', value: 'Viscose Blend' },
      { label: 'Length', value: 'Midi' },
      { label: 'Care', value: 'Machine Wash Cold' },
    ]
  },
  {
    id: 'skincare-set-4',
    name: 'Organic Glow Skincare Set',
    description: 'A complete set for radiant skin, featuring a cleanser, serum, and moisturizer. All organic and cruelty-free ingredients.',
    price: 120.00,
    category: 'Beauty',
    brand: 'Natura',
    images: [findImage('product-4-1')],
    rating: 4.9,
    reviewCount: 210,
    stock: 30,
    colors: [],
    sizes: ['One Set'],
    reviews,
    details: [
      { label: 'Includes', value: 'Cleanser, Serum, Moisturizer' },
      { label: 'Skin Type', value: 'All' },
      { label: 'Certifications', value: 'Organic, Cruelty-Free' },
    ]
  },
  {
    id: 'minimalist-chair-5',
    name: 'Scandinavian Oak Chair',
    description: 'A beautifully crafted chair from solid oak. Its minimalist design complements any modern interior.',
    price: 250.00,
    category: 'Home',
    brand: 'DesignHome',
    images: [findImage('product-5-1')],
    rating: 4.6,
    reviewCount: 45,
    stock: 15,
    colors: ['Natural Oak', 'Black Stain'],
    sizes: ['Standard'],
    reviews,
    details: [
      { label: 'Material', value: 'Solid Oak' },
      { label: 'Dimensions', value: '80cm x 45cm x 50cm' },
      { label: 'Assembly', value: 'Required' },
    ]
  },
  {
    id: 'kids-sneakers-6',
    name: 'PlayDay Kids Sneakers',
    description: 'Durable and comfortable sneakers for active kids. Easy velcro straps and a non-slip sole.',
    price: 45.00,
    originalPrice: 55.00,
    category: 'Kids',
    brand: 'TinySteps',
    images: [findImage('product-6-1')],
    rating: 4.4,
    reviewCount: 95,
    stock: 60,
    colors: ['Blue/Green', 'Pink/Purple'],
    sizes: ['US 5', 'US 6', 'US 7', 'US 8'],
    reviews,
    details: [
      { label: 'Closure', value: 'Velcro' },
      { label: 'Sole', value: 'Rubber' },
      { label: 'Upper', value: 'Breathable Mesh' },
    ]
  },
  {
    id: 'smartwatch-7',
    name: 'Pulse 2 Smartwatch',
    description: 'Track your fitness, notifications, and more. Sleek design with a vibrant AMOLED display and 14-day battery life.',
    price: 159.50,
    category: 'Electronics',
    brand: 'TechFit',
    images: [findImage('product-7-1')],
    rating: 4.7,
    reviewCount: 412,
    stock: 35,
    colors: ['Graphite', 'Silver', 'Gold'],
    sizes: ['44mm', '40mm'],
    reviews,
    details: [
      { label: 'Display', value: '1.4" AMOLED' },
      { label: 'Water Resistance', value: '5 ATM' },
      { label: 'Sensors', value: 'Heart Rate, SpO2, GPS' },
    ]
  },
  {
    id: 'leather-handbag-8',
    name: 'Artisan Leather Handbag',
    description: 'A timeless handbag crafted from full-grain Italian leather. Perfect for both work and weekend outings.',
    price: 350.00,
    category: 'Women',
    brand: 'Luxa',
    images: [findImage('product-8-1')],
    rating: 4.9,
    reviewCount: 150,
    stock: 20,
    colors: ['Tan', 'Black', 'Burgundy'],
    sizes: ['Medium'],
    reviews,
    details: [
      { label: 'Material', value: 'Full-grain leather' },
      { label: 'Origin', value: 'Made in Italy' },
      { label: 'Pockets', value: '3 internal, 1 external' },
    ]
  }
];

export const dealsOfTheDay = products.filter(p => p.originalPrice).slice(0, 4);
export const featuredProducts = products.slice(0, 4);

export const filterOptions = {
  brands: [...new Set(products.map(p => p.brand))],
  colors: [...new Set(products.flatMap(p => p.colors))],
  sizes: [...new Set(products.flatMap(p => p.sizes))],
};
