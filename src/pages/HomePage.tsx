import React, { useState } from 'react';
import {
  ArrowLeft,
  ChevronDown,
  MessageCircle,
  Sparkles,
  Gift,
  Percent,
  ExternalLink,
  ShieldCheck,
  Truck,
  Award,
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
import { EditorialLookbook } from '../components/EditorialLookbook';
import { CategorySection } from '../components/CategorySection';
import { ScentFinder } from '../components/ScentFinder';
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
    <div className="space-y-2 sm:space-y-4">
      {/* 1. Framed Sunlit Atelier Animated Hero (Flagship Boutique + Original Live Video + Editorial Slides) */}
      <HeroSection />

      {/* 2. Quiet-Luxury Guarantees Strip */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 pt-6 sm:pt-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
          {[
            {
              icon: Truck,
              title: 'توصيل فاخر وسريع',
              sub: 'خلال 24 ساعة بالرياض • ومجاني فوق 200 ريال',
            },
            {
              icon: Award,
              title: '4 علامات مختارة بعناية',
              sub: 'عطور جيلان، لونيسا، حنا لها، وسولڤي الأصلية',
            },
            {
              icon: ShieldCheck,
              title: 'روابط شراء رسمية مباشرة',
              sub: 'انتقال آمن ومباشر لصفحة كل منتج في متجر سلة',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-center gap-3.5 p-4 rounded-2xl bg-[#FBF8F3] border border-[#E7DEC9]"
              >
                <div className="w-10 h-10 rounded-full bg-[#3B2E26] text-[#F2DEC0] flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-sm font-bold text-[#2A1F18]">{item.title}</div>
                  <div className="text-xs text-[#726356] mt-0.5">{item.sub}</div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. LUMÉ-Style Sunlit Full-Bleed Editorial Lookbook */}
      <EditorialLookbook />

      {/* 4. Best Offers Showcase */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 py-8 sm:py-10">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <div className="font-en-serif text-xs sm:text-sm tracking-[0.26em] uppercase text-[#8C6A37]">
              MONTHLY OFFERS
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2A1F18] mt-0.5">
              أفضل العروض وخصومات الشهر
            </h2>
            <p className="text-sm text-[#726356] mt-1">
              تخفيضات حقيقية تصل إلى 38% بأسعارها المعلنة في متجر Ruba Boutique
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate({ page: 'offers' })}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#3B2E26] text-[#FBF8F3] text-xs sm:text-sm font-bold hover:bg-[#B08D57] transition-colors cursor-pointer"
          >
            <Percent className="w-3.5 h-3.5 text-[#D8BC8A]" />
            <span>كل العروض والبكجات</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>

        <ProductGrid products={offers} />
      </section>

      {/* 5. Interactive Guided Scent & Care Finder */}
      <ScentFinder />

      {/* 6. Shop by Category (Original Store Visual Tiles) */}
      <CategorySection
        title="تسوقي حسب الفئة"
        subtitle="أقسام منظمة بعناية للعطور، العناية بالشعر والجسم، وبكجات التوفير"
        items={MAIN_CATEGORIES}
        mode="category"
        showAllLink
      />

      {/* 7. Curated Brands (Warm Espresso Atelier Band) */}
      <div className="bg-[#2C221C] text-[#FBF8F3] my-6 py-4 border-y border-[#B08D57]/25">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-10 sm:py-12">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <div className="font-en-serif text-xs sm:text-sm tracking-[0.28em] uppercase text-[#D8BC8A]">
                CURATED BRAND HOUSES
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-0.5">
                العلامات التجارية في بوتيك ربى
              </h2>
              <p className="text-sm text-[#D6C9BB] mt-1">
                براندات مختارة بعناية وجودة عالية في العطور والعناية الطبيعية
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate({ page: 'brands' })}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#D8BC8A] hover:text-white transition-colors cursor-pointer"
            >
              <span>استعراض جميع الماركات</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {BRAND_CATEGORIES.map((brand) => (
              <button
                key={brand.id}
                type="button"
                onClick={() => navigate({ page: 'brands', brandId: brand.id })}
                className="group relative rounded-[1.5rem] overflow-hidden bg-[#3B2E26] border border-white/10 hover:border-[#D8BC8A] transition-all duration-300 text-right cursor-pointer"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={brand.image}
                    alt={brand.displayName}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2A1F18]/92 via-[#2A1F18]/18 to-transparent" />
                </div>
                <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 flex items-end justify-between gap-2">
                  <div>
                    <h3 className="text-sm sm:text-lg font-extrabold text-white">
                      {brand.displayName}
                    </h3>
                    <p className="text-xs text-[#E7CCA0] tabular-nums mt-0.5">
                      {brand.productCount} منتج متاح
                    </p>
                  </div>
                  <span className="w-8 h-8 rounded-full bg-white/15 text-white flex items-center justify-center group-hover:bg-[#B08D57] transition-colors shrink-0">
                    <ArrowLeft className="w-4 h-4" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 8. Bundles & Gift Boxes */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 py-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 font-en-serif text-xs sm:text-sm tracking-[0.24em] uppercase text-[#8C6A37]">
              <Gift className="w-3.5 h-3.5" />
              <span>GIFT BOXES & SETS</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2A1F18] mt-0.5">
              البكجات ومجموعات الإهداء
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate({ page: 'category', categoryId: 'c123519033' })}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#8C6A37] hover:text-[#2A1F18] cursor-pointer"
          >
            <span>جميع البكجات</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>
        <ProductGrid products={bundles} />
      </section>

      {/* 9. Perfumes & Care Curated Rows */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 py-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <div className="font-en-serif text-xs sm:text-sm tracking-[0.24em] uppercase text-[#8C6A37]">
              JEYLAN PERFUMES
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2A1F18] mt-0.5">
              أبرز عطور جيلان الفاخرة
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate({ page: 'category', categoryId: 'c306891615' })}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#8C6A37] hover:text-[#2A1F18] cursor-pointer"
          >
            <span>كل العطور</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>
        <ProductGrid products={perfumes} />
      </section>

      <section className="max-w-7xl mx-auto px-3 sm:px-6 py-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <div className="font-en-serif text-xs sm:text-sm tracking-[0.24em] uppercase text-[#8C6A37]">
              BOTANICAL CARE
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2A1F18] mt-0.5">
              العناية الطبيعية بالشعر والجسم
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate({ page: 'category', categoryId: 'c1096201511' })}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#8C6A37] hover:text-[#2A1F18] cursor-pointer"
          >
            <span>قسم العناية</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>
        <ProductGrid products={hairAndBody} />
      </section>

      {/* 10. Real FAQs Section */}
      <section className="max-w-4xl mx-auto px-3 sm:px-6 py-10">
        <div className="text-center space-y-1.5 mb-8">
          <div className="font-en-serif text-xs sm:text-sm tracking-[0.28em] uppercase text-[#8C6A37]">
            QUESTIONS & ANSWERS
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2A1F18]">الأسئلة الشائعة</h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={faq.question}
                className="bg-white rounded-2xl border border-[#E7DEC9] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-right font-bold text-sm sm:text-base text-[#2A1F18] hover:bg-[#FBF8F3] transition-colors cursor-pointer"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#8C6A37] shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-sm leading-7 text-[#5A4D43] border-t border-[#F1E8DA] pt-3">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 11. Warm Espresso Boutique Concierge CTA */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 pt-2">
        <div className="rounded-[2rem] bg-gradient-to-l from-[#2A1F18] via-[#3B2E26] to-[#4A3A30] text-[#FBF8F3] p-7 sm:p-10 border border-[#B08D57]/35 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 font-en-serif text-xs sm:text-sm tracking-[0.24em] uppercase text-[#E7CCA0]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>PERSONAL BOUTIQUE CONCIERGE</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              تحتاجين مساعدة في اختيار روتين العناية أو العطر المناسب؟
            </h2>
            <p className="text-sm text-[#E2D6C8] leading-7">
              فريق بوتيك ربى جاهز لمساعدتك عبر واتساب لاختيار المنتجات الأنسب لنوع بشرتك وشعرك أو تنسيق هدية فاخرة.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={STORE_INFO.contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#25D366] text-[#1D1510] text-sm font-extrabold hover:bg-[#3EE07A] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>تواصلي عبر واتساب</span>
            </a>
            <a
              href={STORE_INFO.sallaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white/10 border border-white/20 text-white text-sm font-bold hover:bg-white/15 transition-colors"
            >
              <span>زيارة المتجر الرسمي</span>
              <ExternalLink className="w-4 h-4 text-[#E7CCA0]" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
