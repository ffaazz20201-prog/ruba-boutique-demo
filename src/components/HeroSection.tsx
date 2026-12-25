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
import { ALL_PRODUCTS, STATS, STORE_INFO } from '../data/store';
import { useStore } from '../context/StoreContext';
import { PriceDisplay } from './SarSymbol';

interface HeroSlide {
  id: string;
  eyebrowEn: string;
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
    id: 'cinema',
    eyebrowEn: 'RUBA BOUTIQUE • العرض الحي للبوتيك',
    title: 'فخامة العطر وصفاء العناية',
    accentTitle: 'في بوتيك ربى',
    subtitle:
      'تشكيلة أصلية مختارة من عطور جيلان، لونيسا، حنا لها، وسولڤي — شحن خلال 24 ساعة بالرياض وتوصيل مجاني فوق 200 ريال.',
    ctaLabel: `استكشفي المجموعة (${STATS.totalExtracted})`,
    ctaAction: 'products',
    mediaType: 'video',
    image: './images/atelier-hero.jpg',
    videoUrl: './video/boutique-model.mp4',
    spotlightProductId: '1654408982',
    tabLabel: 'فيديو البوتيك',
  },
  {
    id: 'boutique',
    eyebrowEn: 'RUBA ATELIER • دار العطور والعناية',
    title: 'عالمٌ من الفخامة الهادئة',
    accentTitle: 'بلمسة راقية تدوم',
    subtitle:
      'دار مختارة تضم أرقى البراندات في العطور الفاخرة، طقوس العناية الطبيعية بالشعر والجسم، وبوكسات الإهداء المميزة.',
    ctaLabel: 'عروض الشهر والبكجات',
    ctaAction: 'offers',
    mediaType: 'image',
    image: './images/atelier-hero.jpg',
    spotlightProductId: '412882',
    tabLabel: 'البوتيك',
  },
  {
    id: 'perfumes',
    eyebrowEn: 'JEYLAN SIGNATURE • عطور جيلان',
    title: 'نفحات الياسمين والعنبر',
    accentTitle: 'حضورٌ لا يُنسى',
    subtitle:
      'عطور فاخرة ومستوحاة للجنسين بثبات عالٍ وتركيبة متوازنة تمنحك توقيعاً عطرياً فريداً في كل مناسبة.',
    ctaLabel: 'تصفحي عالم العطور',
    ctaAction: 'perfumes',
    mediaType: 'image',
    image: './images/lume-perfume.jpg',
    spotlightProductId: '2032245868',
    tabLabel: 'العطور',
  },
  {
    id: 'rituals',
    eyebrowEn: 'BOTANICAL RITUALS • طقوس العناية',
    title: 'إشراقة طبيعية وروتين متكامل',
    accentTitle: 'للشعر والجسم',
    subtitle:
      'حناء وسدر بالزيوت الطبيعية، مقشرات الجسم الفاخرة، وزبدة الشيا بخصومات تصل إلى 38% على البكجات.',
    ctaLabel: 'تصفحي روتين العناية',
    ctaAction: 'care',
    mediaType: 'image',
    image: './images/lume-care.jpg',
    spotlightProductId: '60875570',
    tabLabel: 'العناية',
  },
];

export const HeroSection: React.FC = () => {
  const { navigate, setQuickViewProductId, isAudioPlaying, toggleAudio } = useStore();
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % SLIDES.length);
    }, 8000);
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
      default:
        navigate({ page: 'products' });
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-3 sm:px-6 pt-4 sm:pt-6">
      <div className="relative overflow-hidden rounded-[1.75rem] sm:rounded-[2.25rem] bg-[#2A1F18] text-[#FBF8F3] min-h-[520px] sm:min-h-[600px] lg:min-h-[640px] flex flex-col justify-between shadow-xl shadow-[#2A1F18]/12 border border-[#DFD4C4]">
        {/* Full-Bleed Animated Media Layer (Original Model Video FIRST!) */}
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
                    muted
                    playsInline
                    preload="auto"
                    onError={() => setVideoFailed(true)}
                    className="w-full h-full object-cover object-center"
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

          {/* Lighter Warm Espresso Readability Gradient so the model video stays bright & clear */}
          <div className="absolute inset-0 z-20 bg-gradient-to-l from-[#2A1F18]/80 via-[#2A1F18]/45 to-[#2A1F18]/12" />
          <div className="absolute inset-0 z-20 bg-gradient-to-t from-[#2A1F18]/80 via-transparent to-[#2A1F18]/20" />
        </div>

        {/* Main Editorial Content */}
        <div className="relative z-30 w-full px-5 sm:px-10 lg:px-14 pt-10 sm:pt-14 pb-6 flex-1 flex items-center">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-end w-full">
            {/* Primary RTL Copy */}
            <div key={current.id} className="lg:col-span-7 space-y-4 sm:space-y-5 animate-fade-up">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#FBF8F3]/14 backdrop-blur-md border border-[#D8BC8A]/45">
                <img
                  src={STORE_INFO.logo}
                  alt={STORE_INFO.fullTitle}
                  className="w-5 h-5 rounded-full object-cover border border-[#D8BC8A]/60"
                />
                <span className="font-en-serif text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-[#F2DEC0]">
                  {current.eyebrowEn}
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold leading-[1.2] text-white drop-shadow-xs">
                {current.title}
                <span className="block font-serif-ar font-normal text-[#E7CCA0] mt-1 text-3xl sm:text-5xl lg:text-[54px]">
                  {current.accentTitle}
                </span>
              </h1>

              <p className="text-sm sm:text-base leading-8 text-[#F5EFE7] max-w-lg font-light">
                {current.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  id="hero-shop-all-btn"
                  type="button"
                  onClick={() => handleCta(current.ctaAction)}
                  className="inline-flex items-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-full bg-[#FBF8F3] text-[#2A1F18] font-bold text-sm hover:bg-[#D8BC8A] transition-all shadow-lg shadow-black/25 cursor-pointer"
                >
                  <span>{current.ctaLabel}</span>
                  <ArrowLeft className="w-4 h-4" />
                </button>

                <button
                  id="hero-offers-btn"
                  type="button"
                  onClick={() => navigate({ page: 'offers' })}
                  className="inline-flex items-center gap-2 px-5 sm:px-6 py-3.5 rounded-full bg-[#2A1F18]/50 backdrop-blur-md text-[#FBF8F3] border border-[#D8BC8A]/45 font-semibold text-sm hover:bg-[#3B2E26] transition-all cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-[#D8BC8A]" />
                  <span>عروض الشهر (حتى 38%)</span>
                </button>
              </div>
            </div>

            {/* Floating Warm Ivory Glass Spotlight Card */}
            <div className="lg:col-span-5 flex lg:justify-end">
              {spotlightProduct && (
                <div className="w-full max-w-sm rounded-3xl bg-[#FBF8F3]/92 backdrop-blur-xl border border-white/60 p-3.5 shadow-2xl shadow-black/30 animate-float-slow text-[#2A1F18]">
                  <div className="flex items-center gap-3.5">
                    <button
                      type="button"
                      onClick={() => navigate({ page: 'product', productId: spotlightProduct.id })}
                      className="relative w-24 h-24 rounded-2xl overflow-hidden bg-white shrink-0 border border-[#EAE0D2] cursor-pointer group"
                    >
                      <img
                        src={spotlightProduct.images[0]}
                        alt={spotlightProduct.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {spotlightProduct.discountPercent && (
                        <span className="absolute top-1.5 right-1.5 px-2 py-0.5 rounded-full bg-[#3B2E26] text-[#FBF8F3] text-[10px] font-bold tabular-nums">
                          -{spotlightProduct.discountPercent}%
                        </span>
                      )}
                    </button>

                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-center gap-1 text-[10px] font-bold tracking-wider text-[#9A7440]">
                        <Sparkles className="w-3 h-3" />
                        <span>اختيار البوتيك</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => navigate({ page: 'product', productId: spotlightProduct.id })}
                        className="block text-right text-sm font-extrabold text-[#2A1F18] line-clamp-2 hover:text-[#8C6A37] transition-colors cursor-pointer"
                      >
                        {spotlightProduct.name}
                      </button>
                      <div className="flex items-baseline gap-2">
                        <PriceDisplay
                          amount={spotlightProduct.price}
                          className="text-base font-extrabold text-[#2A1F18]"
                          symbolClassName="w-3.5 h-3.5 text-[#8C6A37]"
                        />
                        {spotlightProduct.regularPrice && (
                          <span className="text-xs line-through text-[#8C7D70] tabular-nums">
                            {Math.round(spotlightProduct.regularPrice)}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => setQuickViewProductId(spotlightProduct.id)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#3B2E26] hover:bg-[#B08D57] text-[#FBF8F3] text-[11px] font-bold transition-colors cursor-pointer"
                        >
                          <Eye className="w-3 h-3" />
                          <span>معاينة سريعة</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => navigate({ page: 'product', productId: spotlightProduct.id })}
                          className="text-[11px] font-bold text-[#8C6A37] hover:underline cursor-pointer"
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

        {/* Bottom Chapter Progress Bar + Luxury Ambient Audio Toggle */}
        <div className="relative z-30 px-5 sm:px-10 lg:px-14 pb-5 pt-2">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/15 pt-4">
            <div className="grid grid-cols-4 gap-2 sm:gap-4 flex-1 max-w-2xl">
              {SLIDES.map((s, idx) => {
                const active = idx === activeIdx;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className="text-right space-y-1.5 group cursor-pointer"
                  >
                    <div className="flex items-center justify-between text-[11px] sm:text-xs font-semibold">
                      <span className={active ? 'text-[#F2DEC0]' : 'text-white/65 group-hover:text-white'}>
                        {s.tabLabel}
                      </span>
                      <span className="hidden sm:inline font-en-serif text-xs text-white/45">
                        0{idx + 1}
                      </span>
                    </div>
                    <div className="h-[2.5px] rounded-full bg-white/25 overflow-hidden">
                      {active && (
                        <div
                          key={`prog-${activeIdx}-${paused}`}
                          className={`h-full bg-[#D8BC8A] ${
                            paused ? 'w-full' : 'animate-progress-fill'
                          }`}
                        />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 self-end sm:self-auto">
              {/* Boutique Ambient Audio Button */}
              <button
                id="hero-audio-toggle"
                type="button"
                onClick={toggleAudio}
                className={`inline-flex items-center gap-2 px-3.5 h-9 rounded-full border text-xs font-bold transition-all cursor-pointer ${
                  isAudioPlaying
                    ? 'bg-[#D8BC8A] text-[#2A1F18] border-[#D8BC8A] shadow-md'
                    : 'bg-white/15 hover:bg-white/25 border-white/25 text-white'
                }`}
                aria-label={isAudioPlaying ? 'إيقاف صوت البوتيك' : 'تشغيل صوت البوتيك'}
              >
                {isAudioPlaying ? (
                  <>
                    <span className="inline-flex items-end gap-[2px] h-3" aria-hidden="true">
                      <span className="w-[2.5px] h-3 bg-[#2A1F18] rounded-full eq-bar-1" />
                      <span className="w-[2.5px] h-3 bg-[#2A1F18] rounded-full eq-bar-2" />
                      <span className="w-[2.5px] h-3 bg-[#2A1F18] rounded-full eq-bar-3" />
                    </span>
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>صوت البوتيك</span>
                  </>
                ) : (
                  <>
                    <VolumeX className="w-3.5 h-3.5" />
                    <span>تشغيل الصوت</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 border border-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
                aria-label={paused ? 'استئناف العرض' : 'إيقاف العرض مؤقتاً'}
              >
                {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              </button>
              <button
                type="button"
                onClick={() => setActiveIdx((p) => (p - 1 + SLIDES.length) % SLIDES.length)}
                className="w-9 h-9 rounded-full bg-white/15 hover:bg-[#FBF8F3] hover:text-[#2A1F18] border border-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
                aria-label="الشريحة السابقة"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setActiveIdx((p) => (p + 1) % SLIDES.length)}
                className="w-9 h-9 rounded-full bg-white/15 hover:bg-[#FBF8F3] hover:text-[#2A1F18] border border-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
                aria-label="الشريحة التالية"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
