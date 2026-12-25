import React, { useState } from 'react';
import {
  ArrowLeft,
  ChevronDown,
  MessageCircle,
  Sparkles,
  Gift,
  Percent,
  ExternalLink,
} from 'lucide-react';
import {
  BRAND_CATEGORIES,
  FAQS,
  MAIN_CATEGORIES,
  STORE_INFO,
  getBundleProducts,
  getOfferProducts,
  getProductsByCategory,
} from '../data/store';
import { useStore } from '../context/StoreContext';
import { HeroSection } from '../components/HeroSection';
import { CategorySection } from '../components/CategorySection';
import { ProductGrid } from '../components/ProductGrid';

export const HomePage: React.FC = () => {
  const { navigate } = useStore();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const offers = getOfferProducts().slice(0, 8);
  const bundles = getBundleProducts().slice(0, 4);
  const perfumes = getProductsByCategory('c306891615').slice(0, 4);
  const hairAndBody = getProductsByCategory('c1096201511')
    .filter((p) => !p.isBundle)
    .slice(0, 4);

  return (
    <div>
      {/* 1. Editorial Luxury Hero */}
      <HeroSection />

      {/* 2. Shop by Category */}
      <CategorySection
        title="تسوقي حسب الفئة"
        subtitle="أقسام منظمة بعناية للوصول السريع للعطور، العناية بالشعر والجسم، وبكجات التوفير"
        items={MAIN_CATEGORIES}
        mode="category"
        showAllLink
      />

      {/* 3. Best Offers Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.12em] text-[#9A7440] uppercase mb-1">
              <Percent className="w-3.5 h-3.5" />
              <span>SPECIAL OFFERS</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#141312]">
              أفضل العروض وخصومات الشهر
            </h2>
            <p className="text-sm text-[#6E655D] mt-1">
              عروض حقيقية بأسعارها المخفضة مباشرة من متجر Ruba boutique
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate({ page: 'offers' })}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#141312] text-[#FAF7F2] text-xs sm:text-sm font-bold hover:bg-[#8F6D3B] transition-colors cursor-pointer"
          >
            <span>عرض كل العروض والبكجات</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>

        <ProductGrid products={offers} />
      </section>

      {/* 4. Curated Brands (Dark Contrast Band) */}
      <div className="bg-[#1A1816] text-white my-8 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.14em] text-[#D4B584] uppercase mb-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>SIGNATURE BRANDS</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                تصفحي من خلال العلامات التجارية
              </h2>
              <p className="text-sm text-[#BFB6AA] mt-1">
                براندات مختارة بعناية وجودة عالية في العطور والعناية الطبيعية
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate({ page: 'brands' })}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#D4B584] hover:text-white transition-colors cursor-pointer"
            >
              <span>استعراض جميع الماركات</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {BRAND_CATEGORIES.map((brand) => (
              <button
                key={brand.id}
                type="button"
                onClick={() => navigate({ page: 'brands', brandId: brand.id })}
                className="group relative rounded-3xl overflow-hidden bg-[#24211E] border border-white/10 hover:border-[#B8925A] transition-all duration-300 text-right cursor-pointer"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={brand.image}
                    alt={brand.displayName}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141312]/90 via-[#141312]/20 to-transparent" />
                </div>
                <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5">
                  <h3 className="text-base sm:text-lg font-extrabold text-white">
                    {brand.displayName}
                  </h3>
                  <p className="text-xs text-[#D4B584] tabular-nums mt-0.5">
                    {brand.productCount} منتج متاح
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 5. Luxury Bundles & Gift Boxes */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.12em] text-[#9A7440] uppercase mb-1">
              <Gift className="w-3.5 h-3.5" />
              <span>GIFT BOXES & BUNDLES</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#141312]">
              البكجات ومجموعات الإهداء
            </h2>
            <p className="text-sm text-[#6E655D] mt-1">
              روتين متكامل وبوكسات فاخرة للإهداء أو العناية اليومية بأسعار توفيرية
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate({ page: 'category', categoryId: 'c123519033' })}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#8F6D3B] hover:text-[#141312] cursor-pointer"
          >
            <span>جميع البكجات</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>

        <ProductGrid products={bundles} />
      </section>

      {/* 6. Perfumes Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
          <div>
            <div className="text-xs font-bold tracking-[0.12em] text-[#9A7440] uppercase mb-1">
              FRAGRANCE COLLECTION
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#141312]">
              عطور جيلان والمعطرات المختارة
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate({ page: 'category', categoryId: 'c306891615' })}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#8F6D3B] hover:text-[#141312] cursor-pointer"
          >
            <span>تصفح كل العطور</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>

        <ProductGrid products={perfumes} />
      </section>

      {/* 7. Natural Hair & Body Care Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
          <div>
            <div className="text-xs font-bold tracking-[0.12em] text-[#9A7440] uppercase mb-1">
              NATURAL CARE RITUALS
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#141312]">
              العناية الطبيعية بالشعر والجسم
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate({ page: 'category', categoryId: 'c1096201511' })}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#8F6D3B] hover:text-[#141312] cursor-pointer"
          >
            <span>عرض قسم العناية</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>

        <ProductGrid products={hairAndBody} />
      </section>

      {/* 8. Real FAQs Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <div className="text-center space-y-2 mb-8">
          <div className="text-xs font-bold tracking-[0.14em] text-[#9A7440] uppercase">
            FREQUENTLY ASKED QUESTIONS
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#141312]">الأسئلة الشائعة</h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={faq.question}
                className="bg-white rounded-2xl border border-[#EAE2D6] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-right font-bold text-sm sm:text-base text-[#141312] hover:bg-[#FAF7F2]/60 transition-colors cursor-pointer"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#9A7440] shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-sm leading-7 text-[#554C44] border-t border-[#F3ECE2] pt-3">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 9. Concierge & WhatsApp CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-4">
        <div className="rounded-3xl bg-gradient-to-l from-[#141312] via-[#1F1C19] to-[#2B241D] text-white p-7 sm:p-10 border border-[#B8925A]/30 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="text-xs font-bold tracking-[0.14em] text-[#D4B584] uppercase">
              BOUTIQUE CONCIERGE
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold">
              تحتاجين مساعدة في اختيار روتين العناية أو العطر المناسب؟
            </h2>
            <p className="text-sm text-[#CFC7BD] leading-7">
              فريق بوتيك ربى جاهز لمساعدتك عبر واتساب لاختيار المنتجات الأنسب لنوع بشرتك وشعرك أو تنسيق هدية فاخرة.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={STORE_INFO.contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#25D366] text-[#141312] text-sm font-extrabold hover:bg-[#3CE078] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>تواصلي عبر واتساب</span>
            </a>
            <a
              href={STORE_INFO.sallaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 border border-white/15 text-white text-sm font-bold hover:bg-white/15 transition-colors"
            >
              <span>زيارة المتجر الرسمي</span>
              <ExternalLink className="w-4 h-4 text-[#D4B584]" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
