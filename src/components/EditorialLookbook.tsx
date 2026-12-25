import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ALL_PRODUCTS } from '../data/store';

/**
 * Editorial Lookbook Showcase directly inspired by luxury Saudi perfume storefronts (LUMÉ / ABAQ):
 * Lush full-bleed sunlit campaign cards with clean Arabic corner typography and gentle zoom.
 */
export const EditorialLookbook: React.FC = () => {
  const { navigate } = useStore();
  const sakuraBoxImg =
    ALL_PRODUCTS.find((p) => p.id === '1654408982')?.images[0] || './images/editorial-perfumes.jpg';

  return (
    <section className="max-w-7xl mx-auto px-3 sm:px-6 py-8 sm:py-12 space-y-4 sm:space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3 px-1">
        <div>
          <div className="font-en-serif text-xs sm:text-sm tracking-[0.28em] uppercase text-[#8C6A37]">
            ATELIER COLLECTIONS
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2A1F18] mt-0.5">
            عالم بوتيك ربى المختار
          </h2>
        </div>
        <button
          type="button"
          onClick={() => navigate({ page: 'products' })}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#8C6A37] hover:text-[#2A1F18] transition-colors cursor-pointer"
        >
          <span>تصفح الكتالوج الكامل</span>
          <ArrowLeft className="w-4 h-4" />
        </button>
      </div>

      {/* Large Feature Lookbook Banner (LUMÉ Signature Card) */}
      <button
        type="button"
        onClick={() => navigate({ page: 'category', categoryId: 'c306891615' })}
        className="group relative block w-full rounded-[1.75rem] overflow-hidden aspect-[16/10] sm:aspect-[21/9] bg-[#E8DEC9] border border-[#E2D6C3] shadow-sm hover:shadow-xl transition-all duration-500 text-right cursor-pointer"
      >
        <img
          src="./images/lume-perfume.jpg"
          alt="عطور جيلان المختارة"
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2A1F18]/72 via-[#2A1F18]/12 to-transparent" />
        <div className="absolute bottom-0 inset-x-0 p-5 sm:p-8 lg:p-10 flex items-end justify-between gap-4">
          <div className="space-y-1">
            <span className="font-en-serif text-[11px] sm:text-xs tracking-[0.25em] uppercase text-[#F2DEC0]">
              SIGNATURE FRAGRANCES
            </span>
            <h3 className="text-2xl sm:text-4xl font-extrabold text-white drop-shadow-sm">
              عطور جيلان والمعطرات
            </h3>
            <p className="hidden sm:block text-sm text-[#F4ECE1]/90 max-w-md">
              قريسا، تيليا، عبق نجد، أرونكا وروبيلا — توقيعات عطرية راقية للجنسين
            </p>
          </div>
          <span className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#FBF8F3]/90 text-[#2A1F18] flex items-center justify-center group-hover:bg-[#B08D57] group-hover:text-white transition-colors shrink-0">
            <ArrowLeft className="w-5 h-5" />
          </span>
        </div>
      </button>

      {/* Dual Sunlit Editorial Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        <button
          type="button"
          onClick={() => navigate({ page: 'category', categoryId: 'c1096201511' })}
          className="group relative rounded-[1.75rem] overflow-hidden aspect-[4/3] bg-[#E8DEC9] border border-[#E2D6C3] shadow-sm hover:shadow-xl transition-all duration-500 text-right cursor-pointer"
        >
          <img
            src="./images/lume-care.jpg"
            alt="طقوس العناية بالشعر والجسم"
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#2A1F18]/75 via-[#2A1F18]/15 to-transparent" />
          <div className="absolute bottom-0 inset-x-0 p-5 sm:p-7 flex items-end justify-between gap-3">
            <div>
              <span className="font-en-serif text-[11px] tracking-[0.22em] uppercase text-[#F2DEC0]">
                NATURAL RITUALS
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white mt-0.5">
                العناية بالشعر والجسم
              </h3>
            </div>
            <span className="w-9 h-9 rounded-full bg-[#FBF8F3]/90 text-[#2A1F18] flex items-center justify-center group-hover:bg-[#B08D57] group-hover:text-white transition-colors shrink-0">
              <ArrowLeft className="w-4 h-4" />
            </span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => navigate({ page: 'offers' })}
          className="group relative rounded-[1.75rem] overflow-hidden aspect-[4/3] bg-[#E8DEC9] border border-[#E2D6C3] shadow-sm hover:shadow-xl transition-all duration-500 text-right cursor-pointer"
        >
          <img
            src={sakuraBoxImg}
            alt="البكجات وبوكسات الإهداء"
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#2A1F18]/78 via-[#2A1F18]/18 to-transparent" />
          <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[#FBF8F3]/92 text-[#2A1F18] text-xs font-extrabold shadow-sm">
            وفّري حتى 38%
          </div>
          <div className="absolute bottom-0 inset-x-0 p-5 sm:p-7 flex items-end justify-between gap-3">
            <div>
              <span className="font-en-serif text-[11px] tracking-[0.22em] uppercase text-[#F2DEC0]">
                CURATED GIFT BOXES
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white mt-0.5">
                البكجات وعروض الشهر
              </h3>
            </div>
            <span className="w-9 h-9 rounded-full bg-[#FBF8F3]/90 text-[#2A1F18] flex items-center justify-center group-hover:bg-[#B08D57] group-hover:text-white transition-colors shrink-0">
              <ArrowLeft className="w-4 h-4" />
            </span>
          </div>
        </button>
      </div>
    </section>
  );
};
