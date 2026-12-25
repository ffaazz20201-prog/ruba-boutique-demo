import React from 'react';
import { Heart, ShoppingBag, Eye } from 'lucide-react';
import type { Product } from '../types/store';
import { useStore } from '../context/StoreContext';
import { PriceDisplay } from './SarSymbol';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { navigate, addToCart, isWishlisted, toggleWishlist, setQuickViewProductId } = useStore();
  const liked = isWishlisted(product.id);
  const mainImg = product.images[0];
  const hoverImg = product.images[1];

  return (
    <article className="group bg-[#FFFFFF] rounded-[1.5rem] border border-[#EBE2D4] hover:border-[#B08D57]/80 shadow-[0_2px_12px_rgba(42,31,24,0.03)] hover:shadow-[0_14px_32px_rgba(42,31,24,0.08)] hover:-translate-y-0.5 transition-all duration-300 flex flex-col overflow-hidden">
      {/* Clean Porcelain Image Frame (Reference 3 Salla Luxury Style) */}
      <div className="relative aspect-[4/4.3] bg-[#FBF8F3] overflow-hidden">
        <button
          type="button"
          onClick={() => navigate({ page: 'product', productId: product.id })}
          className="block w-full h-full cursor-pointer"
          aria-label={`عرض تفاصيل ${product.name}`}
        >
          {mainImg && (
            <img
              src={mainImg}
              alt={product.name}
              loading="lazy"
              className={`w-full h-full object-cover transition-all duration-700 ${
                hoverImg ? 'group-hover:opacity-0 group-hover:scale-105' : 'group-hover:scale-105'
              }`}
            />
          )}
          {hoverImg && (
            <img
              src={hoverImg}
              alt={`${product.name} - صورة إضافية`}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
            />
          )}
        </button>

        {/* Minimal Luxury Badges (Top Right in RTL) */}
        <div className="absolute top-3 right-3 flex flex-col items-start gap-1.5 pointer-events-none">
          {!product.inStock && (
            <span className="px-2.5 py-1 rounded-full bg-[#3B2E26]/90 text-[#FBF8F3] text-[10px] font-bold">
              نفذت الكمية
            </span>
          )}
          {product.discountPercent && product.discountPercent > 0 && (
            <span className="px-2.5 py-1 rounded-full bg-[#3B2E26] text-[#F2DEC0] text-[10px] font-bold tabular-nums shadow-xs">
              خصم {product.discountPercent}%
            </span>
          )}
          {!product.discountPercent && product.isOffer && (
            <span className="px-2.5 py-1 rounded-full bg-[#B08D57] text-white text-[10px] font-bold">
              عرض الشهر
            </span>
          )}
          {product.isBundle && (
            <span className="px-2.5 py-1 rounded-full bg-[#E9D6DC] text-[#5C3640] text-[10px] font-bold">
              بكج توفير
            </span>
          )}
        </div>

        {/* Crisp Floating Heart (Top Left in RTL — Ref 3 style) */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          className={`absolute top-3 left-3 w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center shadow-xs border transition-all cursor-pointer ${
            liked
              ? 'bg-[#3B2E26] text-[#E9D6DC] border-[#3B2E26]'
              : 'bg-white/92 text-[#726356] border-[#ECE3D6] hover:text-[#A66E7A] hover:border-[#A66E7A]/40'
          }`}
          aria-label={liked ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
        >
          <Heart className={`w-4 h-4 stroke-[1.75] ${liked ? 'fill-current' : ''}`} />
        </button>

        {/* Instant Quick View Pill on Hover */}
        <button
          type="button"
          onClick={() => setQuickViewProductId(product.id)}
          className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FBF8F3]/95 backdrop-blur-md text-[#2A1F18] border border-[#DFD4C4] text-[11px] font-bold absolute bottom-3 left-1/2 -translate-x-1/2 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-[#3B2E26] hover:text-[#FBF8F3] hover:border-[#3B2E26] cursor-pointer whitespace-nowrap shadow-md"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>معاينة سريعة</span>
        </button>
      </div>

      {/* Product Info */}
      <div className="p-3.5 sm:p-4 flex flex-col flex-1 justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center justify-between gap-2 text-[11px] text-[#8C6A37] font-medium">
            <span className="truncate">{product.brand || product.categories[0] || 'بوتيك ربى'}</span>
            {product.salesCountText && (
              <span className="text-[#918275] text-[10px] shrink-0">{product.salesCountText}</span>
            )}
          </div>

          <button
            type="button"
            onClick={() => navigate({ page: 'product', productId: product.id })}
            className="block text-right w-full cursor-pointer"
          >
            <h3 className="text-[13px] sm:text-[14.5px] font-bold text-[#2A1F18] leading-snug line-clamp-2 group-hover:text-[#8C6A37] transition-colors min-h-[2.45rem]">
              {product.name}
            </h3>
          </button>
        </div>

        <div className="space-y-2.5 pt-1">
          {/* Official Saudi Riyal Symbol Price Row */}
          <div className="flex items-baseline gap-2 flex-wrap">
            <PriceDisplay
              amount={product.price}
              className="text-base sm:text-lg font-extrabold text-[#2A1F18]"
              symbolClassName="w-3.5 h-3.5 text-[#8C6A37]"
            />
            {product.regularPrice && product.regularPrice > product.price && (
              <PriceDisplay
                amount={product.regularPrice}
                className="text-xs line-through text-[#9E9184]"
                symbolClassName="w-2.5 h-2.5"
              />
            )}
          </div>

          {/* Clean Action Buttons */}
          <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => navigate({ page: 'product', productId: product.id })}
              className="col-span-3 inline-flex items-center justify-center gap-1 py-2.5 px-2 rounded-xl bg-[#3B2E26] text-[#FBF8F3] text-[11px] sm:text-xs font-bold hover:bg-[#B08D57] transition-colors cursor-pointer"
            >
              <span>مشاهدة المنتج</span>
            </button>

            <button
              type="button"
              disabled={!product.inStock}
              onClick={() => addToCart(product.id, 1)}
              className={`col-span-2 inline-flex items-center justify-center gap-1 py-2.5 px-2 rounded-xl text-[11px] sm:text-xs font-bold border transition-colors ${
                product.inStock
                  ? 'border-[#E2D6C3] bg-[#F8F3EB] text-[#2A1F18] hover:border-[#B08D57] hover:bg-[#EFE7DA] cursor-pointer'
                  : 'border-[#EDE6DC] bg-[#F6F2EC] text-[#ABA096] cursor-not-allowed'
              }`}
              title={product.inStock ? 'إضافة للسلة التجريبية' : 'نفذت الكمية'}
            >
              <ShoppingBag className="w-3.5 h-3.5 shrink-0 text-[#8C6A37]" />
              <span>{product.inStock ? 'أضف' : 'نفذ'}</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
