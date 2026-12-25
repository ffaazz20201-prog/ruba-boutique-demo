import React from 'react';
import { ChevronLeft, Sparkles, ExternalLink, ArrowLeft } from 'lucide-react';
import { BRAND_CATEGORIES, POLICIES, STATS, STORE_INFO } from '../data/store';
import { useStore } from '../context/StoreContext';

export const AboutPage: React.FC = () => {
  const { navigate } = useStore();
  const aboutPolicy = POLICIES.about;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-10">
      <nav className="flex items-center gap-1.5 text-xs sm:text-sm text-[#6E655D]">
        <button
          type="button"
          onClick={() => navigate({ page: 'home' })}
          className="hover:text-[#141312] cursor-pointer"
        >
          الرئيسية
        </button>
        <ChevronLeft className="w-3.5 h-3.5 opacity-60" />
        <span className="text-[#141312] font-semibold">من نحن</span>
      </nav>

      <div className="bg-[#141312] text-white rounded-3xl p-7 sm:p-10 border border-[#B8925A]/30 flex flex-col sm:flex-row items-center gap-6">
        <img
          src={STORE_INFO.logo}
          alt={STORE_INFO.fullTitle}
          className="w-24 h-24 rounded-full object-cover border-2 border-[#B8925A] shrink-0"
        />
        <div className="space-y-2 text-center sm:text-right">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.14em] text-[#D4B584]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>ABOUT RUBA BOUTIQUE</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold">{STORE_INFO.fullTitle}</h1>
          <p className="text-sm text-[#CFC7BD] leading-7">{STORE_INFO.tagline}</p>
        </div>
      </div>

      {/* Real Extracted About Content */}
      <article className="bg-white rounded-3xl border border-[#EAE2D6] p-6 sm:p-9 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#F0E9DF]">
          <h2 className="text-xl font-extrabold text-[#141312]">قصة بوتيك ربى</h2>
          {aboutPolicy?.url && (
            <a
              href={aboutPolicy.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#8F6D3B] hover:underline"
            >
              <span>الصفحة الأصلية في المتجر</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
        <div className="text-sm sm:text-base leading-8 text-[#36302B] whitespace-pre-line">
          {aboutPolicy?.content || STORE_INFO.tagline}
        </div>
      </article>

      {/* Store Highlights */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'منتج مختار', value: STATS.totalExtracted },
          { label: 'علامات تجارية', value: BRAND_CATEGORIES.length },
          { label: 'عروض وبكجات', value: STATS.totalOffers },
          { label: 'شحن مجاني فوق', value: '200 ر.س' },
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-white rounded-2xl border border-[#EAE2D6] p-5 text-center space-y-1"
          >
            <div className="text-2xl font-extrabold text-[#8F6D3B] tabular-nums">{stat.value}</div>
            <div className="text-xs font-semibold text-[#6E655D]">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="flex justify-center">
        <button
          type="button"
          onClick={() => navigate({ page: 'products' })}
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#141312] text-white text-sm font-bold hover:bg-[#8F6D3B] transition-colors cursor-pointer"
        >
          <span>استكشفي منتجات البوتيك</span>
          <ArrowLeft className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
