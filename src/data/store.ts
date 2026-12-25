import rawData from './store-data.json';
import type { Category, Product, SortOption, StoreData } from '../types/store';

export const storeData = rawData as unknown as StoreData;

export const STORE_INFO = storeData.store;
export const ALL_PRODUCTS: Product[] = storeData.products;
export const ALL_CATEGORIES: Category[] = storeData.categories;
export const POLICIES = storeData.policies;
export const FAQS = storeData.faqs;
export const STATS = storeData.stats;

export const MAIN_CATEGORIES: Category[] = ALL_CATEGORIES.filter(
  (c) => c.type === 'category' && c.id !== 'c2029002834'
);

export const BRAND_CATEGORIES: Category[] = ALL_CATEGORIES.filter(
  (c) => c.type === 'brand'
);

export const OFFERS_CATEGORY: Category | undefined = ALL_CATEGORIES.find(
  (c) => c.id === 'c2029002834'
);

export function formatPrice(price: number): string {
  const hasDecimals = Math.abs(price - Math.round(price)) > 0.001;
  const formatted = hasDecimals ? price.toFixed(2) : Math.round(price).toString();
  return `${formatted} ر.س`;
}

export function getProductById(id: string): Product | undefined {
  return ALL_PRODUCTS.find((p) => p.id === id);
}

export function getCategoryById(id: string): Category | undefined {
  return ALL_CATEGORIES.find((c) => c.id === id);
}

export function getProductsByCategory(categoryId: string): Product[] {
  if (categoryId === 'c306891615') {
    // Include perfumes category + Jeylan perfumes + hair perfume / velvet touch
    return ALL_PRODUCTS.filter(
      (p) =>
        p.categoryIds.includes('c306891615') ||
        p.categoryIds.includes('c2004938488') ||
        p.name.includes('عطر') ||
        p.name.includes('معطر')
    );
  }
  return ALL_PRODUCTS.filter((p) => p.categoryIds.includes(categoryId));
}

export function getOfferProducts(): Product[] {
  return ALL_PRODUCTS.filter((p) => p.isOffer || (p.regularPrice !== null && p.regularPrice > p.price));
}

export function getBundleProducts(): Product[] {
  return ALL_PRODUCTS.filter((p) => p.isBundle);
}

export function normalizeArabic(text: string): string {
  return text
    .toLowerCase()
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/[\u064B-\u065F]/g, '')
    .trim();
}

export function searchProducts(query: string, pool: Product[] = ALL_PRODUCTS): Product[] {
  const q = normalizeArabic(query);
  if (!q) return pool;
  const terms = q.split(/\s+/).filter(Boolean);
  return pool.filter((p) => {
    const haystack = normalizeArabic(
      `${p.name} ${p.brand} ${p.categories.join(' ')} ${p.shortDescription} ${p.description}`
    );
    return terms.every((t) => haystack.includes(t));
  });
}

export interface FilterCriteria {
  query?: string;
  categoryId?: string;
  brandId?: string;
  onlyOffers?: boolean;
  onlyBundles?: boolean;
  onlyInStock?: boolean;
  maxPrice?: number | null;
  sort?: SortOption;
}

export function filterAndSortProducts(
  products: Product[],
  criteria: FilterCriteria
): Product[] {
  let result = [...products];

  if (criteria.categoryId) {
    if (criteria.categoryId === 'c306891615') {
      result = result.filter(
        (p) =>
          p.categoryIds.includes('c306891615') ||
          p.categoryIds.includes('c2004938488') ||
          p.name.includes('عطر') ||
          p.name.includes('معطر')
      );
    } else {
      result = result.filter((p) => p.categoryIds.includes(criteria.categoryId!));
    }
  }

  if (criteria.brandId) {
    result = result.filter(
      (p) => p.brandId === criteria.brandId || p.categoryIds.includes(criteria.brandId!)
    );
  }

  if (criteria.onlyOffers) {
    result = result.filter((p) => p.isOffer || (p.regularPrice !== null && p.regularPrice > p.price));
  }

  if (criteria.onlyBundles) {
    result = result.filter((p) => p.isBundle);
  }

  if (criteria.onlyInStock) {
    result = result.filter((p) => p.inStock);
  }

  if (criteria.maxPrice !== null && criteria.maxPrice !== undefined) {
    result = result.filter((p) => p.price <= criteria.maxPrice!);
  }

  if (criteria.query) {
    result = searchProducts(criteria.query, result);
  }

  switch (criteria.sort) {
    case 'price-asc':
      result.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      result.sort((a, b) => b.price - a.price);
      break;
    case 'discount':
      result.sort((a, b) => (b.discountPercent ?? 0) - (a.discountPercent ?? 0));
      break;
    case 'name':
      result.sort((a, b) => a.name.localeCompare(b.name, 'ar'));
      break;
    case 'featured':
    default:
      // Prioritize in-stock, offers, and items with multiple images
      result.sort((a, b) => {
        if (a.inStock !== b.inStock) return a.inStock ? -1 : 1;
        const aScore = (a.discountPercent ? 3 : 0) + (a.isOffer ? 2 : 0) + (a.isBundle ? 1 : 0);
        const bScore = (b.discountPercent ? 3 : 0) + (b.isOffer ? 2 : 0) + (b.isBundle ? 1 : 0);
        return bScore - aScore;
      });
      break;
  }

  return result;
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const scored = ALL_PRODUCTS.filter((p) => p.id !== product.id).map((p) => {
    let score = 0;
    if (product.brandId && p.brandId === product.brandId) score += 3;
    const sharedCats = p.categoryIds.filter((c) => product.categoryIds.includes(c)).length;
    score += sharedCats * 2;
    if (p.inStock) score += 1;
    return { product: p, score };
  });
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((s) => s.product);
}

export function getPriceBounds(): { min: number; max: number } {
  const prices = ALL_PRODUCTS.map((p) => p.price).filter((p) => p > 0);
  if (!prices.length) return { min: 0, max: 350 };
  return {
    min: Math.floor(Math.min(...prices)),
    max: Math.ceil(Math.max(...prices)),
  };
}
