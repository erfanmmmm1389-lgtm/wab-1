export type CategoryId =
  | 't-shirts'
  | 'hoodies'
  | 'shirts'
  | 'pants'
  | 'jeans'
  | 'jackets'
  | 'shoes'
  | 'accessories';

export type CollectionId =
  | 'new-arrival'
  | 'everyday'
  | 'streetwear'
  | 'minimal'
  | 'autumn'
  | 'summer';

export type Size = 'S' | 'M' | 'L' | 'XL' | '2XL';

export interface ColorVariant {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  slug: string;
  persianName: string;
  englishName: string;
  category: CategoryId;
  collection: CollectionId;
  price: number; // in Toman
  oldPrice?: number;
  discount?: number; // percentage e.g. 15
  stock: number;
  sizes: Size[];
  availableSizes: Size[];
  colors: ColorVariant[];
  availableColors: ColorVariant[];
  material: string;
  fit: string;
  gender: string;
  description: string;
  shortDescription: string;
  images: string[];
  rating: number;
  reviewCount: number;
  tags: string[];
  featured?: boolean;
  bestSeller?: boolean;
  newArrival?: boolean;
  careInstructions?: string;
  origin?: string;
}

export interface Category {
  id: CategoryId;
  persianName: string;
  englishName: string;
  description: string;
  image: string;
  itemCount: number;
}

export interface Collection {
  id: CollectionId;
  persianName: string;
  englishName: string;
  season: string;
  description: string;
  image: string;
  itemCount: number;
}

export interface Review {
  id: string;
  author: string;
  city: string;
  rating: number;
  date: string;
  comment: string;
  productName: string;
  sizeBought: Size;
  fitFeedback: 'کمی کوچک' | 'کاملاً فیت و دقیق' | 'کمی آزاد';
  verifiedPurchase: boolean;
}

export interface CartItem {
  id: string; // generated unique id: `${productId}-${size}-${color.name}`
  productId: string;
  product: Product;
  size: Size;
  color: ColorVariant;
  quantity: number;
}

export interface FilterState {
  category: CategoryId | 'all';
  collection: CollectionId | 'all';
  sizes: Size[];
  colors: string[];
  minPrice: number;
  maxPrice: number;
  inStockOnly: boolean;
  discountOnly: boolean;
  searchQuery: string;
  sortBy: SortOption;
}

export type SortOption =
  | 'newest'
  | 'bestseller'
  | 'popular'
  | 'price-asc'
  | 'price-desc'
  | 'discount-desc';

export type CurrentPage =
  | 'home'
  | 'shop'
  | 'product-details'
  | 'collections'
  | 'categories'
  | 'favorites'
  | 'cart'
  | 'checkout'
  | 'about'
  | 'contact';
