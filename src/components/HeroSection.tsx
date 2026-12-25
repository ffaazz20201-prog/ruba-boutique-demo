import React from 'react';
import { ArrowLeft, Sparkles, Truck, ShieldCheck, MessageCircle } from 'lucide-react';
import { ALL_PRODUCTS, STATS, STORE_INFO, formatPrice } from '../data/store';
import { useStore } from '../context/StoreContext';

export const HeroSection: React.FC = () => {
  const { navigate } = useStore();

  // Select flagship real products from Ruba boutique for the editorial collage
  const heroMain =
    ALL_PRODUCTS.find((p) => p.id === '1654408982') ||
    ALL_PRODUCTS.find((p) => p.isBundle) ||
    ALL_PRODUCTS[0];
  const heroPerfume =
    ALL_PRODUCTS.find((p) => p.id === '2032245868') ||
    ALL_PRODUCTS.find((p) => p.name.includes('عطر')) ||
    ALL_PRODUCTS[1];
  const heroCare =
    ALL_PRODUCTS.find((p) => p.id === '60875570') ||
    ALL_PRODUCTS.find((p) => p.isOffer) ||
    ALL_PRODUCTS[2];

  return (
    <section className="relative overflow-hidden bg-[#141312] text-[#FAF7F2]">
      {/* Subtle warm radial glow — refined luxury ambiance */}
      <div
        className="pointer-events-none absolute -top-32 -left-24 w-[480px] h-[480px] rounded-full opacity-25 blur-3xl"
        style={{ background: 'radial-gradient(circle, #B8925A 0%, transparent 70%)' }}
      />
      <div
        className="pointer-events-none absolute -bottom-40 right-0 w-[420px] h-[420px] rounded-full opacity-15 blur-3xl"
        style={{ background: 'radial-gradient(circle, #EADCE3 0%, transparent 70%)' }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Editorial Copy */}
          <div className="lg:col-span-6 space-y-6 animate-fade-up">
            <div className="inline-flex items-center gap-2 text-xs tracking-[0.16em] text-[#D4B584] font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>LUXURY MODERN BOUTIQUE • السعودية</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold leading-[1.28] text-white">
              فخامة العطور وروتين العناية المختار
              <span className="block font-serif-ar font-normal text-[#D4B584] mt-1">
                في بوتيك ربى
              </span>
            </h1>

            <p className="text-sm sm:text-base leading-8 text-[#CEC6BC] max-w-xl">
              {STORE_INFO.tagline} — تشكيلة أصلية منتقاة بعناية من{' '}
              <strong className="text-white font-semibold">عطور جيلان</strong>،{' '}
              <strong className="text-white font-semibold">لونيسا</strong>،{' '}
              <strong className="text-white font-semibold">حنا لها</strong>، و
              <strong className="text-white font-semibold">سولڤي</strong> لتجربة عناية متكاملة تليق بك.
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                id="hero-shop-all-btn"
                type="button"
                onClick={() => navigate({ page: 'products' })}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#B8925A] text-[#141312] font-bold text-sm hover:bg-[#D4B584] transition-all shadow-lg shadow-black/25 cursor-pointer"
              >
                <span>تصفح جميع المنتجات ({STATS.totalExtracted})</span>
                <ArrowLeft className="w-4 h-4" />
              </button>

              <button
                id="hero-offers-btn"
                type="button"
                onClick={() => navigate({ page: 'offers' })}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/8 text-white border border-white/15 font-semibold text-sm hover:bg-white/15 hover:border-[#D4B584]/60 transition-all cursor-pointer"
              >
                <span>العروض والبكجات</span>
              </button>
            </div>

            {/* Trust Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-5 border-t border-white/10">
              <div className="flex items-center gap-2.5 text-xs text-[#D8D0C6]">
                <Truck className="w-4 h-4 text-[#D4B584] shrink-0" />
                <span>توصيل مجاني فوق 200 ر.س</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-[#D8D0C6]">
                <ShieldCheck className="w-4 h-4 text-[#D4B584] shrink-0" />
                <span>منتجات أصلية من 4 براندات</span>
              </div>
              <a
                href={STORE_INFO.contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-xs text-[#D8D0C6] hover:text-[#D4B584] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#D4B584] shrink-0" />
                <span>استشارة سريعة عبر واتساب</span>
              </a>
            </div>
          </div>

          {/* Editorial Product Visual Showcase */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-3.5 sm:gap-4">
            {/* Tall Flagship Card */}
            {heroMain && (
              <button
                type="button"
                onClick={() => navigate({ page: 'product', productId: heroMain.id })}
                className="group relative col-span-1 row-span-2 rounded-3xl overflow-hidden bg-[#1F1D1B] border border-white/10 hover:border-[#B8925A]/60 transition-all text-right cursor-pointer min-h-[290px] sm:min-h-[380px]"
              >
                <img
                  src={heroMain.images[0]}
                  alt={heroMain.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141312]/90 via-[#141312]/25 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 space-y-1">
                  <span className="inline-block text-[11px] font-semibold text-[#D4B584]">
                    {heroMain.brand || 'مجموعة مختارة'}
                  </span>
                  <div className="text-sm sm:text-base font-bold text-white line-clamp-2">
                    {heroMain.name}
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-[#D4B584] tabular-nums">
                    {formatPrice(heroMain.price)}
                  </div>
                </div>
              </button>
            )}

            {/* Top-left Card */}
            {heroPerfume && (
              <button
                type="button"
                onClick={() => navigate({ page: 'product', productId: heroPerfume.id })}
                className="group relative rounded-3xl overflow-hidden bg-[#1F1D1B] border border-white/10 hover:border-[#B8925A]/60 transition-all text-right cursor-pointer min-h-[140px] sm:min-h-[182px]"
              >
                <img
                  src={heroPerfume.images[0]}
                  alt={heroPerfume.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141312]/90 via-[#141312]/20 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-3.5">
                  <div className="text-xs sm:text-sm font-bold text-white line-clamp-1">
                    {heroPerfume.name}
                  </div>
                  <div className="text-xs font-semibold text-[#D4B584] tabular-nums mt-0.5">
                    {formatPrice(heroPerfume.price)}
                  </div>
                </div>
              </button>
            )}

            {/* Bottom-left Offer Card */}
            {heroCare && (
              <button
                type="button"
                onClick={() => navigate({ page: 'product', productId: heroCare.id })}
                className="group relative rounded-3xl overflow-hidden bg-[#1F1D1B] border border-white/10 hover:border-[#B8925A]/60 transition-all text-right cursor-pointer min-h-[140px] sm:min-h-[182px]"
              >
                <img
                  src={heroCare.images[0]}
                  alt={heroCare.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141312]/90 via-[#141312]/20 to-transparent" />
                {heroCare.discountPercent && (
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#B8925A] text-[#141312] text-[11px] font-extrabold tabular-nums">
                    خصم {heroCare.discountPercent}%
                  </span>
                )}
                <div className="absolute bottom-0 inset-x-0 p-3.5">
                  <div className="text-xs sm:text-sm font-bold text-white line-clamp-1">
                    {heroCare.name}
                  </div>
                  <div className="flex items-center gap-2 mt-0.5 tabular-nums">
                    <span className="text-xs font-bold text-[#D4B584]">
                      {formatPrice(heroCare.price)}
                    </span>
                    {heroCare.regularPrice && (
                      <span className="text-[11px] line-through text-white/60">
                        {formatPrice(heroCare.regularPrice)}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
