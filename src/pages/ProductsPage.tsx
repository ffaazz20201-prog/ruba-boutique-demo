import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft } from 'lucide-react';
import type { SortOption } from '../types/store';
import {
  ALL_PRODUCTS,
  BRAND_CATEGORIES,
  MAIN_CATEGORIES,
  filterAndSortProducts,
  getCategoryById,
} from '../data/store';
import { useStore } from '../context/StoreContext';
import { Filters } from '../components/Filters';
import { ProductGrid } from '../components/ProductGrid';

interface ProductsPageProps {
  initialCategoryId?: string;
  initialBrandId?: string;
  initialQuery?: string;
  lockCategory?: boolean;
}

const PAGE_SIZE = 16;

export const ProductsPage: React.FC<ProductsPageProps> = ({
  initialCategoryId = '',
  initialBrandId = '',
  initialQuery = '',
  lockCategory = false,
}) => {
  const { navigate } = useStore();
  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState(initialCategoryId);
  const [selectedBrand, setSelectedBrand] = useState(initialBrandId);
  const [onlyOffers, setOnlyOffers] = useState(false);
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [sort, setSort] = useState<SortOption>('featured');
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setSelectedCategory(initialCategoryId);
    setSelectedBrand(initialBrandId);
    setQuery(initialQuery);
    setCurrentPage(1);
  }, [initialCategoryId, initialBrandId, initialQuery]);

  const activeCategoryObj = selectedCategory ? getCategoryById(selectedCategory) : undefined;
  const activeBrandObj = selectedBrand ? getCategoryById(selectedBrand) : undefined;

  const filtered = useMemo(() => {
    return filterAndSortProducts(ALL_PRODUCTS, {
      query,
      categoryId: selectedCategory || undefined,
      brandId: selectedBrand || undefined,
      onlyOffers,
      onlyInStock,
      sort,
    });
  }, [query, selectedCategory, selectedBrand, onlyOffers, onlyInStock, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const visibleProducts = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const handleReset = () => {
    setQuery('');
    if (!lockCategory) setSelectedCategory('');
    setSelectedBrand('');
    setOnlyOffers(false);
    setOnlyInStock(false);
    setSort('featured');
    setCurrentPage(1);
  };

  const pageTitle = activeCategoryObj
    ? activeCategoryObj.displayName
    : activeBrandObj
    ? activeBrandObj.displayName
    : query
    ? `نتائج البحث: «${query}»`
    : 'جميع المنتجات';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-7">
      {/* Breadcrumb & Header */}
      <div className="space-y-3">
        <nav className="flex items-center gap-1.5 text-xs sm:text-sm text-[#6E655D]">
          <button
            type="button"
            onClick={() => navigate({ page: 'home' })}
            className="hover:text-[#141312] cursor-pointer"
          >
            الرئيسية
          </button>
          <ChevronLeft className="w-3.5 h-3.5 opacity-60" />
          <span className="text-[#141312] font-semibold">{pageTitle}</span>
        </nav>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-[#141312]">{pageTitle}</h1>
            <p className="text-sm text-[#6E655D] mt-1">
              منتجات بوتيك ربى الأصلية بالأسعار والصور الحقيقية وروابط الشراء المباشرة من سلة
            </p>
          </div>
        </div>

        {/* Category Quick Pills */}
        {!lockCategory && (
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar pt-1">
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('');
                setSelectedBrand('');
                setCurrentPage(1);
              }}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold shrink-0 border transition-colors cursor-pointer ${
                !selectedCategory && !selectedBrand
                  ? 'bg-[#141312] text-[#D4B584] border-[#141312]'
                  : 'bg-white text-[#1F1B18] border-[#E5DDD0] hover:border-[#B8925A]'
              }`}
            >
              الكل ({ALL_PRODUCTS.length})
            </button>
            {MAIN_CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setSelectedCategory(c.id);
                  setSelectedBrand('');
                  setCurrentPage(1);
                }}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold shrink-0 border transition-colors cursor-pointer ${
                  selectedCategory === c.id
                    ? 'bg-[#141312] text-[#D4B584] border-[#141312]'
                    : 'bg-white text-[#1F1B18] border-[#E5DDD0] hover:border-[#B8925A]'
                }`}
              >
                {c.displayName} ({c.productCount})
              </button>
            ))}
            {BRAND_CATEGORIES.map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => {
                  setSelectedBrand(b.id);
                  setSelectedCategory('');
                  setCurrentPage(1);
                }}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold shrink-0 border transition-colors cursor-pointer ${
                  selectedBrand === b.id
                    ? 'bg-[#B8925A] text-[#141312] border-[#B8925A]'
                    : 'bg-white text-[#1F1B18] border-[#E5DDD0] hover:border-[#B8925A]'
                }`}
              >
                {b.displayName}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Filters & Sort */}
      <Filters
        query={query}
        onQueryChange={(q) => {
          setQuery(q);
          setCurrentPage(1);
        }}
        selectedCategory={selectedCategory}
        onCategoryChange={(c) => {
          setSelectedCategory(c);
          setCurrentPage(1);
        }}
        selectedBrand={selectedBrand}
        onBrandChange={(b) => {
          setSelectedBrand(b);
          setCurrentPage(1);
        }}
        onlyOffers={onlyOffers}
        onOnlyOffersChange={(v) => {
          setOnlyOffers(v);
          setCurrentPage(1);
        }}
        onlyInStock={onlyInStock}
        onOnlyInStockChange={(v) => {
          setOnlyInStock(v);
          setCurrentPage(1);
        }}
        sort={sort}
        onSortChange={setSort}
        totalResults={filtered.length}
        onReset={handleReset}
        hideCategorySelect={lockCategory}
      />

      {/* Product Grid */}
      <ProductGrid products={visibleProducts} onResetFilters={handleReset} />

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-4">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
            <button
              key={pageNum}
              type="button"
              onClick={() => {
                setCurrentPage(pageNum);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`w-10 h-10 rounded-xl text-sm font-bold tabular-nums border transition-colors cursor-pointer ${
                safePage === pageNum
                  ? 'bg-[#141312] text-[#D4B584] border-[#141312]'
                  : 'bg-white text-[#1F1B18] border-[#E5DDD0] hover:border-[#B8925A]'
              }`}
            >
              {pageNum}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
