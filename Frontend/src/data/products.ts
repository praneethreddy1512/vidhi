export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  images: string[];
  category: string;
  subcategory?: string;
  sizes: string[];
  colors: { name: string; hex: string }[];
  description: string;
  details: string[];
  rating: number;
  reviewCount: number;
  isNew?: boolean;
  isBestSeller?: boolean;
  stock: number;
}

export const categories = [
  { id: 'shirts', name: 'Shirts', image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&auto=format&fit=crop&q=80' },
  { id: 'trousers', name: 'Trousers', image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=800&auto=format&fit=crop&q=80' },
  { id: 'jeans', name: 'Jeans', image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&auto=format&fit=crop&q=80' },
  { id: 'polos', name: 'Polos', image: 'https://images.unsplash.com/photo-1621072156002-e2fccdc0b176?w=800&auto=format&fit=crop&q=80' },
  { id: 't-shirts', name: 'T-Shirts', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&auto=format&fit=crop&q=80' },
  { id: 'blazers', name: 'Blazers', image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&auto=format&fit=crop&q=80' },
  { id: 'winterwear', name: 'Winterwear', image: 'https://images.unsplash.com/photo-1610384104075-e05c8cf200c3?w=800&auto=format&fit=crop&q=80' },
  { id: 'holiday', name: 'Holiday Fits', image: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=800&auto=format&fit=crop&q=80' },
  { id: 'essentials', name: 'Essentials', image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&auto=format&fit=crop&q=80' },
  { id: 'footwear', name: 'Footwear', image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800&auto=format&fit=crop&q=80' },
  { id: 'plus-size', name: 'Plus Size', image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=800&auto=format&fit=crop&q=80' },
  { id: 'accessories', name: 'Accessories', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80' },
];

export const products: Product[] = [
  {
    id: '1',
    name: 'Premium Cotton Oxford Shirt',
    price: 2499,
    originalPrice: 3499,
    images: [
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800&auto=format&fit=crop&q=80',
    ],
    category: 'shirts',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Light Blue', hex: '#ADD8E6' },
      { name: 'Navy', hex: '#1a365d' },
    ],
    description: 'A timeless Oxford shirt crafted from premium Egyptian cotton. Perfect for both formal occasions and smart casual wear.',
    details: [
      '100% Premium Egyptian Cotton',
      'Button-down collar',
      'Regular fit',
      'Machine washable',
    ],
    rating: 4.8,
    reviewCount: 124,
    isBestSeller: true,
    stock: 50,
  },
  {
    id: '2',
    name: 'Slim Fit Chino Trousers',
    price: 1999,
    originalPrice: 2799,
    images: [
      'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&auto=format&fit=crop&q=80',
    ],
    category: 'trousers',
    sizes: ['28', '30', '32', '34', '36', '38'],
    colors: [
      { name: 'Beige', hex: '#D4B896' },
      { name: 'Navy', hex: '#1a365d' },
      { name: 'Olive', hex: '#556B2F' },
      { name: 'Black', hex: '#1a1a1a' },
    ],
    description: 'Modern slim-fit chinos designed for the contemporary man. Versatile and comfortable for all-day wear.',
    details: [
      '98% Cotton, 2% Elastane',
      'Slim fit',
      'Side pockets',
      'Zip fly with button closure',
    ],
    rating: 4.6,
    reviewCount: 89,
    isBestSeller: true,
    stock: 75,
  },
  {
    id: '3',
    name: 'Classic Crew Neck T-Shirt',
    price: 899,
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&auto=format&fit=crop&q=80',
    ],
    category: 't-shirts',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Black', hex: '#1a1a1a' },
      { name: 'Grey', hex: '#6B7280' },
      { name: 'Navy', hex: '#1a365d' },
    ],
    description: 'Essential crew neck t-shirt made from ultra-soft organic cotton. A wardrobe staple for every man.',
    details: [
      '100% Organic Cotton',
      'Regular fit',
      'Ribbed crew neck',
      'Pre-shrunk fabric',
    ],
    rating: 4.7,
    reviewCount: 256,
    isNew: true,
    stock: 120,
  },
  {
    id: '4',
    name: 'Tailored Wool Blazer',
    price: 8999,
    originalPrice: 12999,
    images: [
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=800&auto=format&fit=crop&q=80',
    ],
    category: 'blazers',
    sizes: ['38', '40', '42', '44', '46'],
    colors: [
      { name: 'Charcoal', hex: '#36454F' },
      { name: 'Navy', hex: '#1a365d' },
      { name: 'Black', hex: '#1a1a1a' },
    ],
    description: 'Impeccably tailored blazer in premium Italian wool. The perfect piece for making a statement.',
    details: [
      '100% Italian Wool',
      'Half-canvas construction',
      'Notch lapel',
      'Two-button closure',
      'Dry clean only',
    ],
    rating: 4.9,
    reviewCount: 67,
    isBestSeller: true,
    stock: 25,
  },
  {
    id: '5',
    name: 'Leather Bomber Jacket',
    price: 12999,
    originalPrice: 16999,
    images: [
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1520975954732-35dd22299614?w=800&auto=format&fit=crop&q=80',
    ],
    category: 'jackets',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Black', hex: '#1a1a1a' },
      { name: 'Brown', hex: '#8B4513' },
    ],
    description: 'Luxurious full-grain leather bomber jacket. Timeless design meets superior craftsmanship.',
    details: [
      '100% Full-grain leather',
      'Satin lining',
      'Rib-knit collar and cuffs',
      'YKK zipper',
      'Interior pocket',
    ],
    rating: 4.8,
    reviewCount: 45,
    isNew: true,
    stock: 15,
  },
  {
    id: '6',
    name: 'Printed Linen Shirt',
    price: 2799,
    images: [
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=800&auto=format&fit=crop&q=80',
    ],
    category: 'shirts',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Blue Print', hex: '#4A90D9' },
      { name: 'Green Print', hex: '#2F855A' },
    ],
    description: 'Breathable linen shirt with an artisanal print. Perfect for summer evenings and resort wear.',
    details: [
      '100% Premium Linen',
      'Camp collar',
      'Relaxed fit',
      'Hand wash recommended',
    ],
    rating: 4.5,
    reviewCount: 78,
    isNew: true,
    stock: 40,
  },
  {
    id: '7',
    name: 'Wool Blend Overcoat',
    price: 9999,
    originalPrice: 14999,
    images: [
      'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800&auto=format&fit=crop&q=80',
    ],
    category: 'jackets',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Camel', hex: '#C19A6B' },
      { name: 'Charcoal', hex: '#36454F' },
      { name: 'Black', hex: '#1a1a1a' },
    ],
    description: 'Sophisticated overcoat in a luxurious wool blend. The ultimate winter statement piece.',
    details: [
      '80% Wool, 20% Cashmere',
      'Notch lapel',
      'Single-breasted',
      'Fully lined',
      'Dry clean only',
    ],
    rating: 4.9,
    reviewCount: 34,
    isBestSeller: true,
    stock: 20,
  },
  {
    id: '8',
    name: 'Stretch Denim Jeans',
    price: 2499,
    images: [
      'https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&auto=format&fit=crop&q=80',
    ],
    category: 'trousers',
    sizes: ['28', '30', '32', '34', '36'],
    colors: [
      { name: 'Indigo', hex: '#3F51B5' },
      { name: 'Black', hex: '#1a1a1a' },
      { name: 'Light Blue', hex: '#87CEEB' },
    ],
    description: 'Premium stretch denim with a modern slim fit. Comfort meets style in these everyday essentials.',
    details: [
      '99% Cotton, 1% Elastane',
      'Slim fit',
      '5-pocket styling',
      'Button fly',
    ],
    rating: 4.6,
    reviewCount: 189,
    stock: 100,
  },
];

export const getProductById = (id: string): Product | undefined => {
  return products.find((p) => p.id === id);
};

export const getProductsByCategory = (category: string): Product[] => {
  return products.filter((p) => p.category === category);
};

export const getBestSellers = (): Product[] => {
  return products.filter((p) => p.isBestSeller);
};

export const getNewArrivals = (): Product[] => {
  return products.filter((p) => p.isNew);
};
