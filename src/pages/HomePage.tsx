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
import { LuxuryMarquee } from '../components/LuxuryMarquee';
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
    <div>
      {/* 1. Full-Bleed Cinematic Animated Hero (Boutique Flagship + Live Store Video + Editorial Slides) */}
      <HeroSection />

      {/* 2. Continuous Luxury Motion Marquee */}
      <LuxuryMarquee />

      {/* 3. Luxury Value Guarantees Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-5">
          {[
            {
              icon: Truck,
              title: 'توصيل فاخر وسريع',
              sub: 'خلال 24 ساعة في الرياض • ومجاني فوق 200 ر.س',
            },
            {
              icon: Award,
              title: 'براندات مختارة بعناية',
              sub: 'عطور جيلان، لونيسا، حنا لها، وسولڤي الأصلية',
            },
            {
              icon: ShieldCheck,
              title: 'ثقة وسياسة واضحة',
              sub: 'روابط شراء رسمية مباشرة لمتجر سلة وتواصل فوري',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-center gap-4 p-4 sm:p-5 rounded-2xl bg-white border border-[#EAE2D6] shadow-xs"
              >
                <div className="w-11 h-11 rounded-2xl bg-[#11100F] text-[#DFC291] flex items-center justify-center shrink-0 border border-[#C5A065]/40">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-extrabold text-[#11100F]">{item.title}</div>
                  <div className="text-xs text-[#6E655D] mt-0.5">{item.sub}</div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Shop by Category */}
      <CategorySection
        title="تسوقي حسب الفئة"
        subtitle="أقسام منظمة بعناية للوصول السريع للعطور، العناية بالشعر والجسم، وبكجات التوفير"
        items={MAIN_CATEGORIES}
        mode="category"
        showAllLink
      />

      {/* 5. Interactive Guided Scent & Care Finder */}
      <ScentFinder />

      {/* 6. Editorial Full-Width Perfume Campaign Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <div className="group relative rounded-[2rem] overflow-hidden bg-[#11100F] min-h-[340px] sm:min-h-[400px] flex items-center border border-[#C5A065]/30 shadow-xl">
          <img
            src="./images/editorial-perfumes.jpg"
            alt="عطور جيلان الفاخرة في بوتيك ربى"
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-[#11100F]/92 via-[#11100F]/65 to-transparent" />
          <div className="relative z-10 p-7 sm:p-12 max-w-xl space-y-4">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.16em] text-[#DFC291] uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>SIGNATURE FRAGRANCE HOUSE</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
              عطور جيلان الفاخرة
              <span className="block font-serif-ar font-normal text-[#DFC291] mt-1">
                بصمة عطرية لا تُنسى
              </span>
            </h2>
            <p className="text-sm text-[#DED6CC] leading-7">
              من «قريسا» و«تيليا» إلى «أرونكا» و«عبق نجد» — عطور مختارة بعناية للجنسين بثبات فائق وحضور راقٍ.
            </p>
            <div className="pt-1">
              <button
                type="button"
                onClick={() => navigate({ page: 'category', categoryId: 'c306891615' })}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-l from-[#C5A065] to-[#DFC291] text-[#11100F] text-sm font-extrabold hover:brightness-110 transition-all cursor-pointer"
              >
                <span>اكتشفي مجموعة العطور</span>
                <ArrowLeft className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Best Offers Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.12em] text-[#946F39] uppercase mb-1">
              <Percent className="w-3.5 h-3.5" />
              <span>MONTHLY EXCLUSIVE OFFERS</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#11100F]">
              أفضل العروض وخصومات الشهر
            </h2>
            <p className="text-sm text-[#6E655D] mt-1">
              تخفيضات حقيقية تصل إلى 38% بأسعارها المعلنة مباشرة في متجر Ruba boutique
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate({ page: 'offers' })}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#11100F] text-[#FAF7F2] text-xs sm:text-sm font-bold hover:bg-[#946F39] transition-colors cursor-pointer"
          >
            <span>عرض كل العروض والبكجات</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>

        <ProductGrid products={offers} />
      </section>

      {/* 8. Curated Brands (Dark Obsidian Couture Band) */}
      <div className="bg-[#151312] text-white my-8 py-4 border-y border-[#C5A065]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.14em] text-[#DFC291] uppercase mb-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>CURATED LUXURY BRANDS</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                تصفحي من خلال العلامات التجارية
              </h2>
              <p className="text-sm text-[#BFB6AA] mt-1">
                أربع علامات مختارة بعناية وجودة عالية في العطور والعناية الطبيعية
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate({ page: 'brands' })}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#DFC291] hover:text-white transition-colors cursor-pointer"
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
                className="group relative rounded-3xl overflow-hidden bg-[#221F1D] border border-white/10 hover:border-[#C5A065] transition-all duration-300 text-right cursor-pointer"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={brand.image}
                    alt={brand.displayName}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#11100F]/92 via-[#11100F]/20 to-transparent" />
                </div>
                <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 flex items-end justify-between gap-2">
                  <div>
                    <h3 className="text-base sm:text-lg font-extrabold text-white">
                      {brand.displayName}
                    </h3>
                    <p className="text-xs text-[#DFC291] tabular-nums mt-0.5">
                      {brand.productCount} منتج متاح
                    </p>
                  </div>
                  <span className="w-8 h-8 rounded-full bg-white/12 text-white flex items-center justify-center group-hover:bg-[#C5A065] group-hover:text-[#11100F] transition-colors shrink-0">
                    <ArrowLeft className="w-4 h-4" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 9. Editorial Botanical Rituals Split Story Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 rounded-[2rem] overflow-hidden bg-white border border-[#E6DDD0] shadow-sm">
          <div className="lg:col-span-6 relative min-h-[260px] sm:min-h-[340px] overflow-hidden">
            <img
              src="./images/editorial-rituals.jpg"
              alt="طقوس العناية الطبيعية بالشعر والجسم"
              loading="lazy"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
            />
          </div>
          <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-center space-y-5 bg-gradient-to-bl from-[#FAF7F2] to-white">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.14em] text-[#946F39] uppercase">
              <Gift className="w-3.5 h-3.5" />
              <span>BOTANICAL CARE & GIFT BOXES</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#11100F] leading-snug">
              طقوس عناية طبيعية متكاملة وبوكسات إهداء فاخرة
            </h2>
            <p className="text-sm leading-8 text-[#595048]">
              اجمعي بين فوائد الحناء والسدر بالزيوت الطبيعية ومجموعات «ساكورا» و«روز فانيلا» و«تيليا» في روتين يومي ناعم يمنحك إشراقة وترطيباً يدوم، مع توفير يصل إلى 100 ريال على البوكسات.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={() => navigate({ page: 'category', categoryId: 'c123519033' })}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#11100F] text-[#FAF7F2] text-sm font-bold hover:bg-[#946F39] transition-colors cursor-pointer"
              >
                <span>تصفحي البكجات والبوكسات</span>
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate({ page: 'category', categoryId: 'c1096201511' })}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[#DFD5C6] text-[#11100F] text-sm font-bold hover:border-[#C5A065] transition-colors cursor-pointer"
              >
                <span>العناية بالشعر والجسم</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Luxury Bundles & Gift Boxes Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.12em] text-[#946F39] uppercase mb-1">
              <Gift className="w-3.5 h-3.5" />
              <span>GIFT BOXES & BUNDLES</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#11100F]">
              البكجات ومجموعات الإهداء
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate({ page: 'category', categoryId: 'c123519033' })}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#946F39] hover:text-[#11100F] cursor-pointer"
          >
            <span>جميع البكجات</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>
        <ProductGrid products={bundles} />
      </section>

      {/* 11. Perfumes & Natural Care Grids */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
          <div>
            <div className="text-xs font-bold tracking-[0.12em] text-[#946F39] uppercase mb-1">
              FRAGRANCE COLLECTION
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#11100F]">
              الأكثر تميزاً من عطور جيلان
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate({ page: 'category', categoryId: 'c306891615' })}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#946F39] hover:text-[#11100F] cursor-pointer"
          >
            <span>تصفحي كل العطور</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>
        <ProductGrid products={perfumes} />
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
          <div>
            <div className="text-xs font-bold tracking-[0.12em] text-[#946F39] uppercase mb-1">
              NATURAL CARE RITUALS
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#11100F]">
              العناية الطبيعية بالشعر والجسم
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate({ page: 'category', categoryId: 'c1096201511' })}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#946F39] hover:text-[#11100F] cursor-pointer"
          >
            <span>عرض قسم العناية</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>
        <ProductGrid products={hairAndBody} />
      </section>

      {/* 12. Real FAQs Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <div className="text-center space-y-2 mb-8">
          <div className="text-xs font-bold tracking-[0.14em] text-[#946F39] uppercase">
            FREQUENTLY ASKED QUESTIONS
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#11100F]">الأسئلة الشائعة</h2>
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
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-right font-bold text-sm sm:text-base text-[#11100F] hover:bg-[#FAF7F2]/60 transition-colors cursor-pointer"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#946F39] shrink-0 transition-transform ${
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

      {/* 13. Boutique Concierge & WhatsApp CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-4">
        <div className="rounded-[2rem] bg-gradient-to-l from-[#11100F] via-[#1E1B18] to-[#2B231B] text-white p-7 sm:p-10 border border-[#C5A065]/35 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 max-w-2xl">
            <div className="text-xs font-bold tracking-[0.14em] text-[#DFC291] uppercase">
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
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#25D366] text-[#11100F] text-sm font-extrabold hover:bg-[#3CE078] transition-colors"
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
              <ExternalLink className="w-4 h-4 text-[#DFC291]" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
