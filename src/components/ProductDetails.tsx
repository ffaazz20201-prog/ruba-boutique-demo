import React, { useEffect, useState } from 'react';
import {
  ExternalLink,
  Heart,
  ShoppingBag,
  CheckCircle2,
  XCircle,
  Truck,
  ShieldCheck,
  MessageCircle,
  ChevronLeft,
  Share2,
} from 'lucide-react';
import type { Product } from '../types/store';
import { STORE_INFO, getRelatedProducts } from '../data/store';
import { useStore } from '../context/StoreContext';
import { ProductGrid } from './ProductGrid';
import { PriceDisplay } from './SarSymbol';

interface ProductDetailsProps {
  product: Product;
}

export const ProductDetails: React.FC<ProductDetailsProps> = ({ product }) => {
  const { navigate, addToCart, isWishlisted, toggleWishlist, setCartOpen } = useStore();
  const [activeImage, setActiveImage] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setActiveImage(0);
  }, [product.id]);

  const liked = isWishlisted(product.id);
  const related = getRelatedProducts(product, 4);
  const images = product.images.length > 0 ? product.images : [STORE_INFO.logo];

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(product.sallaUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard fallback
    }
  };

  const whatsappInquiryUrl = `${STORE_INFO.contact.whatsapp}?text=${encodeURIComponent(
    `مرحباً بوتيك ربى، أرغب بالاستفسار عن المنتج: ${product.name}\n${product.sallaUrl}`
  )}`;

  const descriptionParagraphs = product.description
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-14">
      {/* Breadcrumb */}
      <nav className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-[#6E655D]" aria-label="مسار الصفحة">
        <button
          type="button"
          onClick={() => navigate({ page: 'home' })}
          className="hover:text-[#141312] cursor-pointer"
        >
          الرئيسية
        </button>
        <ChevronLeft className="w-3.5 h-3.5 opacity-60" />
        <button
          type="button"
          onClick={() => navigate({ page: 'products' })}
          className="hover:text-[#141312] cursor-pointer"
        >
          جميع المنتجات
        </button>
        {product.brandId && (
          <>
            <ChevronLeft className="w-3.5 h-3.5 opacity-60" />
            <button
              type="button"
              onClick={() => navigate({ page: 'brands', brandId: product.brandId })}
              className="hover:text-[#141312] cursor-pointer"
            >
              {product.brand}
            </button>
          </>
        )}
        <ChevronLeft className="w-3.5 h-3.5 opacity-60" />
        <span className="text-[#141312] font-semibold truncate max-w-[240px] sm:max-w-md">
          {product.name}
        </span>
      </nav>

      {/* Main Product Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Gallery */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative aspect-square rounded-3xl overflow-hidden bg-white border border-[#EAE2D6] shadow-sm">
            <img
              src={images[activeImage] || images[0]}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            {product.discountPercent && product.discountPercent > 0 && (
              <span className="absolute top-4 right-4 px-3.5 py-1.5 rounded-full bg-[#B8925A] text-[#141312] text-xs font-extrabold tabular-nums shadow">
                وفّر {product.discountPercent}%
              </span>
            )}
          </div>

          {images.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-1 no-scrollbar">
              {images.map((img, idx) => (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  onClick={() => setActiveImage(idx)}
                  className={`w-20 h-20 rounded-2xl overflow-hidden border-2 shrink-0 transition-all cursor-pointer ${
                    activeImage === idx
                      ? 'border-[#B8925A] shadow-md'
                      : 'border-[#E6DED2] opacity-75 hover:opacity-100'
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.name} - صورة ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info & Actions */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-3">
            {/* Brand & Stock row */}
            <div className="flex flex-wrap items-center gap-2">
              {product.brand && (
                <button
                  type="button"
                  onClick={() =>
                    product.brandId && navigate({ page: 'brands', brandId: product.brandId })
                  }
                  className="px-3 py-1 rounded-full bg-[#141312] text-[#D4B584] text-xs font-bold hover:bg-[#2A2623] transition-colors cursor-pointer"
                >
                  {product.brand}
                </button>
              )}
              {product.inStock ? (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#E8F4ED] text-[#1F6A43] text-xs font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>متوفر</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#F7E9E9] text-[#9E2A2B] text-xs font-bold">
                  <XCircle className="w-3.5 h-3.5" />
                  <span>نفذت الكمية حالياً</span>
                </span>
              )}
              {product.salesCountText && (
                <span className="px-3 py-1 rounded-full bg-[#F2ECE2] text-[#5D534A] text-xs font-medium">
                  {product.salesCountText}
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#141312] leading-snug">
              {product.name}
            </h1>

            {/* Price Block */}
            <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E7DEC9] flex flex-wrap items-baseline justify-between gap-3">
              <div className="flex items-baseline gap-3 tabular-nums">
                <PriceDisplay
                  amount={product.price}
                  className="text-2xl sm:text-3xl font-extrabold text-[#2A1F18]"
                  symbolClassName="w-5 h-5 text-[#8C6A37]"
                />
                {product.regularPrice && product.regularPrice > product.price && (
                  <PriceDisplay
                    amount={product.regularPrice}
                    className="text-base line-through text-[#9A9086]"
                    symbolClassName="w-3.5 h-3.5"
                  />
                )}
              </div>
              <span className="text-xs text-[#726356]">السعر الأصلي من متجر سلة</span>
            </div>
          </div>

          {/* Options if extracted */}
          {product.options && product.options.length > 0 && (
            <div className="p-4 rounded-2xl bg-[#F5EFE6] border border-[#E6DDD0] space-y-2">
              <div className="text-xs font-bold text-[#8F6D3B]">تفاصيل وخيارات المنتج</div>
              <ul className="space-y-1 text-sm text-[#1F1B18]">
                {product.options.map((opt, idx) => (
                  <li key={idx}>• {opt}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Primary Purchase CTA -> Official Salla Product Page */}
          <div className="space-y-3">
            <a
              id="official-salla-purchase-link"
              href={product.sallaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2.5 py-4 px-6 rounded-2xl bg-[#141312] text-[#FAF7F2] text-sm sm:text-base font-bold hover:bg-[#8F6D3B] transition-all shadow-lg shadow-black/10"
            >
              <span>الشراء من المتجر الرسمي في سلة</span>
              <ExternalLink className="w-4 h-4 text-[#D4B584]" />
            </a>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                disabled={!product.inStock}
                onClick={() => {
                  addToCart(product.id, 1);
                  setCartOpen(true);
                }}
                className={`inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-bold border transition-colors ${
                  product.inStock
                    ? 'bg-white border-[#D9CEBF] text-[#141312] hover:border-[#B8925A] cursor-pointer'
                    : 'bg-[#F4F0EA] border-[#E8E2D9] text-[#A2998F] cursor-not-allowed'
                }`}
              >
                <ShoppingBag className="w-4 h-4 text-[#8F6D3B]" />
                <span>إضافة للسلة التجريبية</span>
              </button>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  className={`inline-flex items-center justify-center gap-1.5 py-3 px-3 rounded-xl text-xs sm:text-sm font-bold border transition-colors cursor-pointer ${
                    liked
                      ? 'bg-[#141312] text-[#D4B584] border-[#141312]'
                      : 'bg-white border-[#D9CEBF] text-[#141312] hover:border-[#B8925A]'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${liked ? 'fill-current' : ''}`} />
                  <span>{liked ? 'بالمفضلة' : 'المفضلة'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex items-center justify-center gap-1.5 py-3 px-3 rounded-xl text-xs sm:text-sm font-bold bg-white border border-[#D9CEBF] text-[#141312] hover:border-[#B8925A] transition-colors cursor-pointer"
                >
                  <Share2 className="w-4 h-4 text-[#8F6D3B]" />
                  <span>{copied ? 'تم النسخ' : 'مشاركة'}</span>
                </button>
              </div>
            </div>

            <a
              href={whatsappInquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#EBF6F0] border border-[#C6E6D4] text-[#19653F] text-sm font-bold hover:bg-[#DCF0E5] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>استفسر عن المنتج عبر واتساب المتجر</span>
            </a>

            <p className="text-[11px] text-[#7A7067] leading-5">
              تنويه: هذه نسخة عرض تجريبية فقط. لا يتم تنفيذ الدفع هنا؛ بالضغط على «الشراء من المتجر الرسمي في سلة» ستنتقل مباشرة لصفحة المنتج الأصلية في بوتيك ربى.
            </p>
          </div>

          {/* Delivery & Authenticity Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <div className="p-3.5 rounded-2xl bg-white border border-[#EAE2D6] flex items-center gap-3">
              <Truck className="w-5 h-5 text-[#B8925A] shrink-0" />
              <div className="text-xs leading-5">
                <div className="font-bold text-[#141312]">شحن سريع داخل المملكة</div>
                <div className="text-[#6E655D]">24 ساعة بالرياض • 3-7 أيام لباقي المدن</div>
              </div>
            </div>
            <div className="p-3.5 rounded-2xl bg-white border border-[#EAE2D6] flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-[#B8925A] shrink-0" />
              <div className="text-xs leading-5">
                <div className="font-bold text-[#141312]">منتجات أصلية مضمونة</div>
                <div className="text-[#6E655D]">رابط مباشر للمتجر الرسمي في سلة</div>
              </div>
            </div>
          </div>

          {/* Full Original Description */}
          <div className="bg-white rounded-3xl border border-[#EAE2D6] p-5 sm:p-6 space-y-3">
            <h2 className="text-lg font-extrabold text-[#141312] pb-2 border-b border-[#F0E9DF]">
              وصف المنتج
            </h2>
            <div className="space-y-2.5 text-sm leading-8 text-[#36302B] whitespace-pre-line">
              {descriptionParagraphs.length > 0 ? (
                descriptionParagraphs.map((para, i) => <p key={i}>{para}</p>)
              ) : (
                <p>{product.shortDescription || 'تفاصيل المنتج متوفرة على الصفحة الرسمية في سلة.'}</p>
              )}
            </div>
            {product.categories.length > 0 && (
              <div className="pt-4 border-t border-[#F0E9DF] flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold text-[#6E655D]">التصنيفات:</span>
                {product.categoryIds.map((cid, idx) => (
                  <button
                    key={cid}
                    type="button"
                    onClick={() => navigate({ page: 'category', categoryId: cid })}
                    className="px-3 py-1 rounded-full bg-[#FAF7F2] border border-[#E5DDD0] text-xs font-medium text-[#3F3832] hover:border-[#B8925A] cursor-pointer"
                  >
                    {product.categories[idx] || cid}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="space-y-6 pt-6 border-t border-[#E6DED2]">
          <h2 className="text-2xl font-extrabold text-[#141312]">منتجات قد تعجبك أيضاً</h2>
          <ProductGrid products={related} />
        </section>
      )}
    </div>
  );
};
