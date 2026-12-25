import React, { useState } from 'react';
import { ChevronLeft, Percent, Gift } from 'lucide-react';
import { getBundleProducts, getOfferProducts } from '../data/store';
import { useStore } from '../context/StoreContext';
import { ProductGrid } from '../components/ProductGrid';

export const OffersPage: React.FC = () => {
  const { navigate } = useStore();
  const [tab, setTab] = useState<'all' | 'offers' | 'bundles'>('all');

  const offers = getOfferProducts();
  const bundles = getBundleProducts();
  const combined = Array.from(
    new Map([...offers, ...bundles].map((p) => [p.id, p])).values()
  );

  const displayed = tab === 'offers' ? offers : tab === 'bundles' ? bundles : combined;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
      <div className="rounded-3xl bg-[#141312] text-white p-7 sm:p-10 border border-[#B8925A]/30 space-y-4">
        <nav className="flex items-center gap-1.5 text-xs text-[#C4BBB0]">
          <button
            type="button"
            onClick={() => navigate({ page: 'home' })}
            className="hover:text-white cursor-pointer"
          >
            الرئيسية
          </button>
          <ChevronLeft className="w-3.5 h-3.5 opacity-60" />
          <span className="text-[#D4B584] font-semibold">العروض والبكجات</span>
        </nav>

        <h1 className="text-2xl sm:text-4xl font-extrabold">العروض الشهرية وبكجات التوفير</h1>
        <p className="text-sm text-[#CFC7BD] max-w-2xl leading-7">
          وفّري حتى 38% على عروض الشهر وبوكسات الإهداء ومجموعات العناية المتكاملة من بوتيك ربى بأسعارها الحقيقية المعلنة في المتجر الرسمي.
        </p>

        <div className="flex flex-wrap gap-2 pt-2">
          <button
            type="button"
            onClick={() => setTab('all')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
              tab === 'all'
                ? 'bg-[#B8925A] text-[#141312]'
                : 'bg-white/10 text-white hover:bg-white/15'
            }`}
          >
            الكل ({combined.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('offers')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
              tab === 'offers'
                ? 'bg-[#B8925A] text-[#141312]'
                : 'bg-white/10 text-white hover:bg-white/15'
            }`}
          >
            <Percent className="w-3.5 h-3.5" />
            <span>عروض وخصومات ({offers.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('bundles')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
              tab === 'bundles'
                ? 'bg-[#B8925A] text-[#141312]'
                : 'bg-white/10 text-white hover:bg-white/15'
            }`}
          >
            <Gift className="w-3.5 h-3.5" />
            <span>البكجات والبوكسات ({bundles.length})</span>
          </button>
        </div>
      </div>

      <ProductGrid products={displayed} />
    </div>
  );
};
