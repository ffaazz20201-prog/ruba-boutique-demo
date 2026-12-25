import React, { useEffect, useState } from 'react';
import { X, ExternalLink, ShoppingBag, Heart, CheckCircle2, ArrowLeft } from 'lucide-react';
import { formatPrice, getProductById } from '../data/store';
import { useStore } from '../context/StoreContext';

export const QuickViewModal: React.FC = () => {
  const {
    quickViewProductId,
    setQuickViewProductId,
    addToCart,
    isWishlisted,
    toggleWishlist,
    navigate,
  } = useStore();

  const [imgIdx, setImgIdx] = useState(0);

  useEffect(() => {
    setImgIdx(0);
  }, [quickViewProductId]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && quickViewProductId) setQuickViewProductId(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [quickViewProductId, setQuickViewProductId]);

  if (!quickViewProductId) return null;
  const product = getProductById(quickViewProductId);
  if (!product) return null;

  const liked = isWishlisted(product.id);
  const images = product.images;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-[#11100F]/70 backdrop-blur-sm"
        onClick={() => setQuickViewProductId(null)}
      />

      <div className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#FAF7F2] rounded-3xl border border-[#C5A065]/35 shadow-2xl animate-fade-up">
        <button
          type="button"
          onClick={() => setQuickViewProductId(null)}
          className="absolute top-4 left-4 z-20 w-9 h-9 rounded-full bg-white/90 text-[#11100F] border border-[#E5DDD0] flex items-center justify-center hover:bg-[#11100F] hover:text-white transition-colors cursor-pointer"
          aria-label="إغلاق المعاينة السريعة"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 p-5 sm:p-6">
          {/* Image Gallery */}
          <div className="md:col-span-6 space-y-3">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-white border border-[#EAE2D6]">
              <img
                src={images[imgIdx] || images[0]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.discountPercent && (
                <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-[#C5A065] text-[#11100F] text-xs font-extrabold tabular-nums">
                  خصم {product.discountPercent}%
                </span>
              )}
            </div>
            {images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto no-scrollbar">
                {images.slice(0, 5).map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setImgIdx(i)}
                    className={`w-14 h-14 rounded-xl overflow-hidden border-2 shrink-0 cursor-pointer ${
                      imgIdx === i ? 'border-[#C5A065]' : 'border-[#E6DED2] opacity-70'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="md:col-span-6 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                {product.brand && (
                  <span className="px-2.5 py-1 rounded-full bg-[#11100F] text-[#DFC291] text-[11px] font-bold">
                    {product.brand}
                  </span>
                )}
                {product.inStock && (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#1F6A43]">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>متوفر</span>
                  </span>
                )}
              </div>

              <h3 className="text-xl font-extrabold text-[#11100F] leading-snug">
                {product.name}
              </h3>

              <div className="flex items-baseline gap-2.5 tabular-nums">
                <span className="text-2xl font-extrabold text-[#11100F]">
                  {formatPrice(product.price)}
                </span>
                {product.regularPrice && product.regularPrice > product.price && (
                  <span className="text-sm line-through text-[#9A9086]">
                    {formatPrice(product.regularPrice)}
                  </span>
                )}
              </div>

              <p className="text-xs sm:text-sm leading-7 text-[#4D453E] line-clamp-4 whitespace-pre-line">
                {product.description || product.shortDescription}
              </p>
            </div>

            <div className="space-y-2.5 pt-2">
              <a
                href={product.sallaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-[#11100F] text-[#FAF7F2] text-sm font-bold hover:bg-[#946F39] transition-colors"
              >
                <span>الشراء من المتجر الرسمي في سلة</span>
                <ExternalLink className="w-4 h-4 text-[#DFC291]" />
              </a>

              <div className="grid grid-cols-5 gap-2">
                <button
                  type="button"
                  disabled={!product.inStock}
                  onClick={() => {
                    addToCart(product.id, 1);
                    setQuickViewProductId(null);
                  }}
                  className="col-span-4 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-white border border-[#DFD5C6] text-xs font-bold text-[#11100F] hover:border-[#C5A065] cursor-pointer disabled:opacity-50"
                >
                  <ShoppingBag className="w-4 h-4 text-[#946F39]" />
                  <span>إضافة للسلة التجريبية</span>
                </button>
                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  className={`col-span-1 flex items-center justify-center rounded-xl border transition-colors cursor-pointer ${
                    liked
                      ? 'bg-[#11100F] text-[#DFC291] border-[#11100F]'
                      : 'bg-white text-[#5C534B] border-[#DFD5C6]'
                  }`}
                  aria-label="المفضلة"
                >
                  <Heart className={`w-4 h-4 ${liked ? 'fill-current' : ''}`} />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  const pid = product.id;
                  setQuickViewProductId(null);
                  navigate({ page: 'product', productId: pid });
                }}
                className="w-full inline-flex items-center justify-center gap-1.5 py-2 text-xs font-bold text-[#946F39] hover:underline cursor-pointer"
              >
                <span>عرض الصفحة الكاملة للمنتج</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
