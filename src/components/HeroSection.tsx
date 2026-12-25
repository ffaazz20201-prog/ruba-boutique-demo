import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Sparkles,
  Volume2,
  VolumeX,
  Eye,
} from 'lucide-react';
import { ALL_PRODUCTS, STATS, STORE_INFO, formatPrice } from '../data/store';
import { useStore } from '../context/StoreContext';

interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  accentTitle: string;
  subtitle: string;
  ctaLabel: string;
  ctaAction: 'products' | 'offers' | 'perfumes' | 'care';
  mediaType: 'image' | 'video';
  image: string;
  videoUrl?: string;
  spotlightProductId: string;
  tabLabel: string;
}

const SLIDES: HeroSlide[] = [
  {
    id: 'boutique',
    eyebrow: 'RUBA BOUTIQUE • دار العطور والعناية الفاخرة',
    title: 'عالمٌ من الفخامة الهادئة',
    accentTitle: 'في بوتيك ربى',
    subtitle:
      'افتتاحية استثنائية تجمع أرقى البراندات المختارة في العطور الفاخرة، طقوس العناية الطبيعية بالشعر والجسم، وبوكسات الإهداء المميزة.',
    ctaLabel: `استكشفي المجموعة الكاملة (${STATS.totalExtracted})`,
    ctaAction: 'products',
    mediaType: 'image',
    image: './images/boutique-hero.jpg',
    spotlightProductId: '1654408982',
    tabLabel: 'البوتيك',
  },
  {
    id: 'cinema',
    eyebrow: 'EXPERIENCE RUBA • العرض الحي للبوتيك',
    title: 'تفاصيل تروي قصة أناقتك',
    accentTitle: 'بلمسة راقية تدوم',
    subtitle:
      'تشكيلة أصلية منتقاة بعناية من عطور جيلان، لونيسا، حنا لها، وسولڤي — شحن سريع خلال 24 ساعة في الرياض وتوصيل مجاني فوق 200 ر.س.',
    ctaLabel: 'تسوقي العروض والبكجات',
    ctaAction: 'offers',
    mediaType: 'video',
    image: './images/boutique-hero.jpg',
    videoUrl: 'https://selia-tech.github.io/videos/video-2026-02-21T21-44-48-408Z-04f2nh.MP4',
    spotlightProductId: '412882',
    tabLabel: 'العرض الحي',
  },
  {
    id: 'perfumes',
    eyebrow: 'JEYLAN FRAGRANCES • عالم العطور',
    title: 'نفحات عطرية آسرة',
    accentTitle: 'تُعبّر عن حضورك',
    subtitle:
      'عطور مستوحاة وتركيبات فاخرة للجنسين بلمسات التونكا والورد والعود والعنبر — ثبات عالٍ وفوحان يليق بكل مناسبة.',
    ctaLabel: 'تصفحي عالم العطور',
    ctaAction: 'perfumes',
    mediaType: 'image',
    image: './images/editorial-perfumes.jpg',
    spotlightProductId: '2032245868',
    tabLabel: 'العطور',
  },
  {
    id: 'rituals',
    eyebrow: 'NATURAL RITUALS • طقوس العناية الطبيعية',
    title: 'إشراقة طبيعية وروتين متكامل',
    accentTitle: 'للشعر والجسم',
    subtitle:
      'ماسكات الحناء والسدر بالزيوت الطبيعية، مقشرات الجسم الفاخرة، وواقيات الشمس المختارة بخصومات تصل إلى 38% على البكجات.',
    ctaLabel: 'تصفحي روتين العناية',
    ctaAction: 'care',
    mediaType: 'image',
    image: './images/editorial-rituals.jpg',
    spotlightProductId: '60875570',
    tabLabel: 'العناية',
  },
];

export const HeroSection: React.FC = () => {
  const { navigate, setQuickViewProductId } = useStore();
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(true);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % SLIDES.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [paused, activeIdx]);

  const current = SLIDES[activeIdx];
  const spotlightProduct =
    ALL_PRODUCTS.find((p) => p.id === current.spotlightProductId) || ALL_PRODUCTS[0];

  const handleCta = (action: HeroSlide['ctaAction']) => {
    switch (action) {
      case 'offers':
        navigate({ page: 'offers' });
        break;
      case 'perfumes':
        navigate({ page: 'category', categoryId: 'c306891615' });
        break;
      case 'care':
        navigate({ page: 'category', categoryId: 'c1096201511' });
        break;
      case 'products':
      default:
        navigate({ page: 'products' });
        break;
    }
  };

  const goPrev = () => setActiveIdx((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  const goNext = () => setActiveIdx((prev) => (prev + 1) % SLIDES.length);

  return (
    <section className="relative overflow-hidden bg-[#11100F] text-[#FAF7F2] min-h-[540px] sm:min-h-[620px] lg:min-h-[670px] flex flex-col justify-between">
      {/* Full-Bleed Animated Background Media Layer */}
      <div className="absolute inset-0">
        {SLIDES.map((slide, idx) => {
          const isActive = idx === activeIdx;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              {slide.mediaType === 'video' && slide.videoUrl && !videoFailed ? (
                <video
                  src={slide.videoUrl}
                  poster={slide.image}
                  autoPlay
                  loop
                  muted={muted}
                  playsInline
                  onError={() => setVideoFailed(true)}
                  className="w-full h-full object-cover scale-[1.03]"
                />
              ) : (
                <img
                  key={`${slide.id}-${isActive ? 'on' : 'off'}`}
                  src={slide.image}
                  alt={slide.title}
                  className={`w-full h-full object-cover ${isActive ? 'animate-ken-burns' : ''}`}
                />
              )}
            </div>
          );
        })}

        {/* Luxury Editorial Vignette & Readability Gradients (RTL Right-to-Left Focus) */}
        <div className="absolute inset-0 z-20 bg-gradient-to-l from-[#11100F]/92 via-[#11100F]/68 to-[#11100F]/35" />
        <div className="absolute inset-0 z-20 bg-gradient-to-t from-[#11100F] via-transparent to-[#11100F]/40" />
      </div>

      {/* Main Editorial Content */}
      <div className="relative z-30 max-w-7xl w-full mx-auto px-4 sm:px-6 pt-12 sm:pt-16 lg:pt-20 pb-8 flex-1 flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end w-full">
          {/* Right Column (RTL Primary Copy) */}
          <div key={current.id} className="lg:col-span-7 space-y-5 sm:space-y-6 animate-fade-up">
            {/* Boutique Crest + Eyebrow */}
            <div className="inline-flex items-center gap-3 px-3.5 py-1.5 rounded-full bg-white/[0.08] backdrop-blur-md border border-[#C5A065]/40">
              <img
                src={STORE_INFO.logo}
                alt={STORE_INFO.fullTitle}
                className="w-6 h-6 rounded-full object-cover border border-[#C5A065]/60"
              />
              <span className="text-[11px] sm:text-xs font-semibold tracking-[0.12em] text-[#DFC291]">
                {current.eyebrow}
              </span>
            </div>

            {/* Dramatic Couture Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold leading-[1.2] text-white tracking-tight">
              {current.title}
              <span className="block font-serif-ar font-normal text-[#DFC291] mt-1.5 text-3xl sm:text-5xl lg:text-[56px]">
                {current.accentTitle}
              </span>
            </h1>

            <p className="text-sm sm:text-base lg:text-[17px] leading-8 text-[#E2DAD0] max-w-xl">
              {current.subtitle}
            </p>

            {/* Luxury CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                id="hero-shop-all-btn"
                type="button"
                onClick={() => handleCta(current.ctaAction)}
                className="inline-flex items-center gap-2.5 px-6 sm:px-7 py-3.5 sm:py-4 rounded-2xl bg-gradient-to-l from-[#C5A065] to-[#DFC291] text-[#11100F] font-extrabold text-sm hover:brightness-110 transition-all shadow-xl shadow-black/40 cursor-pointer"
              >
                <span>{current.ctaLabel}</span>
                <ArrowLeft className="w-4 h-4" />
              </button>

              <button
                id="hero-offers-btn"
                type="button"
                onClick={() => navigate({ page: 'offers' })}
                className="inline-flex items-center gap-2 px-5 sm:px-6 py-3.5 sm:py-4 rounded-2xl bg-white/10 backdrop-blur-md text-white border border-white/20 font-bold text-sm hover:bg-white/18 hover:border-[#DFC291]/60 transition-all cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#DFC291]" />
                <span>عروض الشهر (خصم حتى 38%)</span>
              </button>
            </div>
          </div>

          {/* Left Column: Floating Glass Spotlight Card */}
          <div className="lg:col-span-5 flex lg:justify-end">
            {spotlightProduct && (
              <div className="w-full max-w-sm rounded-3xl bg-[#181614]/75 backdrop-blur-xl border border-white/15 p-3.5 sm:p-4 shadow-2xl shadow-black/50 animate-float-slow">
                <div className="flex items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'product', productId: spotlightProduct.id })}
                    className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden bg-white shrink-0 border border-[#C5A065]/30 cursor-pointer group"
                  >
                    <img
                      src={spotlightProduct.images[0]}
                      alt={spotlightProduct.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {spotlightProduct.discountPercent && (
                      <span className="absolute top-1.5 right-1.5 px-2 py-0.5 rounded-full bg-[#C5A065] text-[#11100F] text-[10px] font-extrabold tabular-nums">
                        -{spotlightProduct.discountPercent}%
                      </span>
                    )}
                  </button>

                  <div className="flex-1 min-w-0 space-y-1.5">
                    <div className="flex items-center gap-1.5 text-[10px] font-bold tracking-wider uppercase text-[#EADCE3]">
                      <Sparkles className="w-3 h-3 text-[#DFC291]" />
                      <span>اختيار البوتيك المميز</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigate({ page: 'product', productId: spotlightProduct.id })}
                      className="block text-right text-sm sm:text-base font-extrabold text-white line-clamp-2 hover:text-[#DFC291] transition-colors cursor-pointer"
                    >
                      {spotlightProduct.name}
                    </button>
                    <div className="flex items-baseline gap-2 tabular-nums">
                      <span className="text-base font-extrabold text-[#DFC291]">
                        {formatPrice(spotlightProduct.price)}
                      </span>
                      {spotlightProduct.regularPrice && (
                        <span className="text-xs line-through text-white/50">
                          {formatPrice(spotlightProduct.regularPrice)}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => setQuickViewProductId(spotlightProduct.id)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white/12 hover:bg-[#C5A065] hover:text-[#11100F] text-white text-[11px] font-bold transition-colors cursor-pointer"
                      >
                        <Eye className="w-3 h-3" />
                        <span>معاينة سريعة</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => navigate({ page: 'product', productId: spotlightProduct.id })}
                        className="text-[11px] font-semibold text-[#DFC291] hover:underline cursor-pointer"
                      >
                        التفاصيل
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Cinematic Controls & Animated Slide Progress Tabs */}
      <div className="relative z-30 max-w-7xl w-full mx-auto px-4 sm:px-6 pb-6 pt-2">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/12 pt-4">
          {/* Interactive Chapter Progress Bars */}
          <div className="grid grid-cols-4 gap-2 sm:gap-3 flex-1 max-w-2xl">
            {SLIDES.map((s, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className="text-right space-y-1.5 group cursor-pointer"
                >
                  <div className="flex items-center justify-between text-[11px] sm:text-xs font-bold">
                    <span className={active ? 'text-[#DFC291]' : 'text-white/60 group-hover:text-white'}>
                      {s.tabLabel}
                    </span>
                    <span className="hidden sm:inline text-[10px] text-white/40 tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>
                  <div className="h-[3px] rounded-full bg-white/20 overflow-hidden">
                    {active && (
                      <div
                        key={`prog-${activeIdx}-${paused}`}
                        className={`h-full bg-gradient-to-l from-[#DFC291] to-[#C5A065] ${
                          paused ? 'w-full' : 'animate-progress-fill'
                        }`}
                      />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Media Controls */}
          <div className="flex items-center gap-2 self-end sm:self-auto">
            {current.mediaType === 'video' && !videoFailed && (
              <button
                type="button"
                onClick={() => setMuted((m) => !m)}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white transition-colors cursor-pointer"
                aria-label={muted ? 'تشغيل الصوت' : 'كتم الصوت'}
              >
                {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
            )}
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white transition-colors cursor-pointer"
              aria-label={paused ? 'استئناف العرض' : 'إيقاف العرض مؤقتاً'}
            >
              {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            </button>
            <button
              type="button"
              onClick={goPrev}
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#C5A065] hover:text-[#11100F] border border-white/15 flex items-center justify-center text-white transition-colors cursor-pointer"
              aria-label="الشريحة السابقة"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#C5A065] hover:text-[#11100F] border border-white/15 flex items-center justify-center text-white transition-colors cursor-pointer"
              aria-label="الشريحة التالية"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
