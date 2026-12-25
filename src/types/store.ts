export interface StoreContact {
  whatsapp: string;
  phone: string;
  phoneDisplay: string;
  email: string;
  instagram: string;
  tiktok: string;
}

export interface StoreInfo {
  name: string;
  arabicName: string;
  fullTitle: string;
  announcement: string;
  tagline: string;
  url: string;
  sallaUrl: string;
  logo: string;
  logoAlt: string;
  currency: string;
  currencySymbol: string;
  market: string;
  contact: StoreContact;
  originalTheme: {
    bgPrimary: string;
    bgSecondary: string;
    accentPrimary: string;
    accentDark: string;
    accentReverse: string;
    font: string;
  };
}

export interface Category {
  id: string;
  name: string;
  displayName: string;
  type: 'category' | 'brand';
  parentId: string | null;
  image: string;
  url: string;
  sallaUrl: string;
  productIds: string[];
  productCount: number;
}

export interface Product {
  id: string;
  name: string;
  url: string;
  sallaUrl: string;
  price: number;
  regularPrice: number | null;
  discountPercent: number | null;
  currency: string;
  inStock: boolean;
  images: string[];
  description: string;
  shortDescription: string;
  salesCountText: string;
  categoryIds: string[];
  categories: string[];
  brand: string;
  brandId: string;
  isOffer: boolean;
  isBundle: boolean;
  options: string[];
  sku: string;
  rating: number | null;
  reviewCount: number;
}

export interface PolicyItem {
  title: string;
  url: string;
  content: string;
  error?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface StoreStats {
  totalDiscovered: number;
  totalExtracted: number;
  totalFailed: number;
  totalCategories: number;
  totalBrands: number;
  totalOffers: number;
  totalBundles: number;
  inStockCount: number;
  outOfStockCount: number;
}

export interface StoreData {
  extractedAt: string;
  store: StoreInfo;
  stats: StoreStats;
  categories: Category[];
  products: Product[];
  failedProducts: Array<{ id: string; url: string; error: string }>;
  policies: Record<string, PolicyItem>;
  faqs: FaqItem[];
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'discount' | 'name';

export type RouteState =
  | { page: 'home' }
  | { page: 'products'; categoryId?: string; brandId?: string; query?: string }
  | { page: 'category'; categoryId: string }
  | { page: 'brands'; brandId?: string }
  | { page: 'offers' }
  | { page: 'product'; productId: string }
  | { page: 'about' }
  | { page: 'contact' }
  | { page: 'policy'; policyKey: string };
