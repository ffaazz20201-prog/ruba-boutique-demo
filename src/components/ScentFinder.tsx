import React, { useState } from 'react';
import { Sparkles, Gift, Droplets, Flower2, ArrowLeft } from 'lucide-react';
import {
  ALL_PRODUCTS,
  getBundleProducts,
  getProductsByCategory,
} from '../data/store';
import { ProductGrid } from './ProductGrid';
import { useStore } from '../context/StoreContext';

type MoodKey = 'perfumes' | 'hair' | 'body' | 'gifts';

const MOODS: Array<{
  key: MoodKey;
  label: string;
  desc: string;
  icon: React.FC<{ className?: string }>;
  targetCategory: string;
}> = [
  {
    key: 'perfumes',
    label: 'عطر فاخر ثابت',
    desc: 'أبرز عطور جيلان والعطور المستوحاة للجنسين',
    icon: Sparkles,
    targetCategory: 'c306891615',
  },
  {
    key: 'hair',
    label: 'تكثيف وعناية الشعر',
    desc: 'حناء وسدر بالزيوت الطبيعية وزيوت تقوية الشعر',
    icon: Droplets,
    targetCategory: 'c1096201511',
  },
  {
    key: 'body',
    label: 'نعومة وتفتيح الجسم',
    desc: 'مقشرات وكريمات فيوريه وزبدة الشيا والكاكاو',
    icon: Flower2,
    targetCategory: 'c1915393693',
  },
  {
    key: 'gifts',
    label: 'بوكس إهداء فخم',
    desc: 'بوكسات ساكورا وروز فانيلا وتيوبروز وبكجات التوفير',
    icon: Gift,
    targetCategory: 'c123519033',
  },
];

export const ScentFinder: React.FC = () => {
  const { navigate } = useStore();
  const [mood, setMood] = useState<MoodKey>('perfumes');

  const activeMood = MOODS.find((m) => m.key === mood) || MOODS[0];

  const recommendations = (() => {
    switch (mood) {
      case 'perfumes':
        return getProductsByCategory('c306891615').slice(0, 4);
      case 'hair':
        return ALL_PRODUCTS.filter(
          (p) =>
            p.name.includes('شعر') ||
            p.name.includes('حناء') ||
            p.name.includes('سدر') ||
            p.name.includes('مشاط')
        )
          .filter((p) => !p.name.includes('جسم'))
          .slice(0, 4);
      case 'body':
        return getProductsByCategory('c1915393693')
          .filter((p) => !p.isBundle)
          .slice(0, 4);
      case 'gifts':
        return getBundleProducts().slice(0, 4);
    }
  })();

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <div className="rounded-[2rem] bg-white border border-[#E7DFD2] p-5 sm:p-8 lg:p-10 shadow-sm space-y-7">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.14em] text-[#946F39] uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>PERSONALIZED BOUTIQUE GUIDE</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#11100F]">
              ماذا تبحثين عنه اليوم؟
            </h2>
            <p className="text-sm text-[#6E655D]">{activeMood.desc}</p>
          </div>

          {/* Interactive Mood Selector Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {MOODS.map((m) => {
              const Icon = m.icon;
              const isActive = m.key === mood;
              return (
                <button
                  key={m.key}
                  type="button"
                  onClick={() => setMood(m.key)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold shrink-0 border transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#11100F] text-[#DFC291] border-[#11100F] shadow-md'
                      : 'bg-[#FAF7F2] text-[#2A2521] border-[#E5DDD0] hover:border-[#C5A065]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{m.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div key={mood} className="animate-fade-up">
          <ProductGrid products={recommendations} />
        </div>

        <div className="flex justify-center pt-1">
          <button
            type="button"
            onClick={() => navigate({ page: 'category', categoryId: activeMood.targetCategory })}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#DFD5C6] text-xs sm:text-sm font-bold text-[#11100F] hover:border-[#C5A065] hover:text-[#946F39] transition-colors cursor-pointer"
          >
            <span>استكشفي كامل قسم «{activeMood.label}»</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
