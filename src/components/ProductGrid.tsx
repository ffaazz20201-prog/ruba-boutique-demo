import React from 'react';
import { SearchX } from 'lucide-react';
import type { Product } from '../types/store';
import { ProductCard } from './ProductCard';

interface ProductGridProps {
  products: Product[];
  emptyMessage?: string;
  onResetFilters?: () => void;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  emptyMessage = 'لم يتم العثور على منتجات مطابقة للخيارات المحددة.',
  onResetFilters,
}) => {
  if (products.length === 0) {
    return (
      <div className="bg-white rounded-3xl border border-[#EAE2D6] py-16 px-6 text-center space-y-4">
        <div className="w-14 h-14 rounded-2xl bg-[#FAF7F2] border border-[#E5DDD0] mx-auto flex items-center justify-center text-[#9A7440]">
          <SearchX className="w-7 h-7" />
        </div>
        <div className="space-y-1">
          <h3 className="text-lg font-bold text-[#141312]">لا توجد نتائج مطابقة</h3>
          <p className="text-sm text-[#6E655D] max-w-md mx-auto">{emptyMessage}</p>
        </div>
        {onResetFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center px-5 py-2.5 rounded-xl bg-[#141312] text-white text-sm font-bold hover:bg-[#8F6D3B] transition-colors cursor-pointer"
          >
            إعادة ضبط الفلاتر
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};
