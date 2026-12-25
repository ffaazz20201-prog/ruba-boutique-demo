import React from 'react';
import { Heart, ShoppingBag, Eye } from 'lucide-react';
import type { Product } from '../types/store';
import { formatPrice } from '../data/store';
import { useStore } from '../context/StoreContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { navigate, addToCart, isWishlisted, toggleWishlist, setQuickViewProductId } = useStore();
  const liked = isWishlisted(product.id);
  const mainImg = product.images[0];
  const hoverImg = product.images[1];

  return (
    <article className="group bg-white rounded-3xl border border-[#EAE2D6] hover:border-[#C5A065]/80 shadow-xs hover:shadow-xl hover:shadow-[#11100F]/8 hover:-translate-y-0.5 transition-all duration-300 flex flex-col overflow-hidden">
      {/* Image Frame */}
      <div className="relative aspect-[4/4.2] bg-[#F7F3EC] overflow-hidden">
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

        {/* Badges (Top Right in RTL) */}
        <div className="absolute top-3 right-3 flex flex-col items-start gap-1.5 pointer-events-none">
          {!product.inStock && (
            <span className="px-2.5 py-1 rounded-full bg-[#11100F]/90 text-white text-[11px] font-bold">
              نفذت الكمية
            </span>
          )}
          {product.discountPercent && product.discountPercent > 0 && (
            <span className="px-2.5 py-1 rounded-full bg-[#C5A065] text-[#11100F] text-[11px] font-extrabold tabular-nums shadow-sm">
              خصم {product.discountPercent}%
            </span>
          )}
          {!product.discountPercent && product.isOffer && (
            <span className="px-2.5 py-1 rounded-full bg-[#11100F] text-[#DFC291] text-[11px] font-bold">
              عرض الشهر
            </span>
          )}
          {product.isBundle && (
            <span className="px-2.5 py-1 rounded-full bg-[#EADCE3] text-[#4E3844] text-[11px] font-bold">
              بكج توفير
            </span>
          )}
        </div>

        {/* Wishlist Toggle (Top Left in RTL) */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          className={`absolute top-3 left-3 w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md transition-all cursor-pointer ${
            liked
              ? 'bg-[#11100F] text-[#DFC291]'
              : 'bg-white/85 text-[#5C534B] hover:bg-[#11100F] hover:text-white'
          }`}
          aria-label={liked ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
        >
          <Heart className={`w-4 h-4 ${liked ? 'fill-current' : ''}`} />
        </button>

        {/* Instant Quick View Pill on Hover (Desktop) */}
        <button
          type="button"
          onClick={() => setQuickViewProductId(product.id)}
          className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#11100F]/85 backdrop-blur-md text-[#FAF7F2] border border-[#C5A065]/40 text-[11px] font-bold absolute bottom-3 left-1/2 -translate-x-1/2 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-[#C5A065] hover:text-[#11100F] cursor-pointer whitespace-nowrap"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>معاينة سريعة</span>
        </button>
      </div>

      {/* Product Info */}
      <div className="p-4 flex flex-col flex-1 justify-between gap-3">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2 text-[11px] text-[#8F6D3B] font-semibold">
            <span className="truncate">{product.brand || product.categories[0] || 'بوتيك ربى'}</span>
            {product.salesCountText && (
              <span className="text-[#8E847A] font-normal shrink-0">{product.salesCountText}</span>
            )}
          </div>

          <button
            type="button"
            onClick={() => navigate({ page: 'product', productId: product.id })}
            className="block text-right w-full cursor-pointer"
          >
            <h3 className="text-sm sm:text-[15px] font-bold text-[#141312] leading-snug line-clamp-2 group-hover:text-[#8F6D3B] transition-colors min-h-[2.6rem]">
              {product.name}
            </h3>
          </button>
        </div>

        <div className="space-y-3 pt-1">
          {/* Price Row */}
          <div className="flex items-baseline gap-2 flex-wrap tabular-nums">
            <span className="text-base sm:text-lg font-extrabold text-[#141312]">
              {formatPrice(product.price)}
            </span>
            {product.regularPrice && product.regularPrice > product.price && (
              <span className="text-xs line-through text-[#9A9086]">
                {formatPrice(product.regularPrice)}
              </span>
            )}
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-5 gap-2">
            <button
              type="button"
              onClick={() => navigate({ page: 'product', productId: product.id })}
              className="col-span-3 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#141312] text-[#FAF7F2] text-xs font-bold hover:bg-[#8F6D3B] transition-colors cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5 shrink-0" />
              <span>مشاهدة المنتج</span>
            </button>

            <button
              type="button"
              disabled={!product.inStock}
              onClick={() => addToCart(product.id, 1)}
              className={`col-span-2 inline-flex items-center justify-center gap-1 py-2.5 px-2.5 rounded-xl text-xs font-bold border transition-colors ${
                product.inStock
                  ? 'border-[#DFD5C6] bg-[#FAF7F2] text-[#141312] hover:border-[#B8925A] hover:bg-[#F2ECE2] cursor-pointer'
                  : 'border-[#EAE4DC] bg-[#F5F2EE] text-[#A8A097] cursor-not-allowed'
              }`}
              title={product.inStock ? 'إضافة للسلة التجريبية' : 'نفذت الكمية'}
            >
              <ShoppingBag className="w-3.5 h-3.5 shrink-0 text-[#8F6D3B]" />
              <span className="truncate">{product.inStock ? 'أضف' : 'نفذ'}</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
