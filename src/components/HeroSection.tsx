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
    id: 'boutique',
    eyebrowEn: 'RUBA ATELIER • LUXURY PERFUMES & CARE',
    title: 'فخامة العطر وصفاء العناية',
    accentTitle: 'في بوتيك ربى',
    subtitle:
      'دار مختارة تضم أرقى البراندات في العطور الفاخرة، طقوس العناية الطبيعية بالشعر والجسم، وبوكسات الإهداء المميزة.',
    ctaLabel: `استكشفي المجموعة (${STATS.totalExtracted})`,
    ctaAction: 'products',
    mediaType: 'image',
    image: './images/atelier-hero.jpg',
    spotlightProductId: '1654408982',
    tabLabel: 'البوتيك',
  },
  {
    id: 'cinema',
    eyebrowEn: 'LIVE BOUTIQUE FILM • العرض الحي',
    title: 'تفاصيل تروي قصة أناقتك',
    accentTitle: 'بلمسة راقية تدوم',
    subtitle:
      'تشكيلة أصلية من عطور جيلان، لونيسا، حنا لها، وسولڤي — شحن خلال 24 ساعة بالرياض وتوصيل مجاني فوق 200 ريال.',
    ctaLabel: 'عروض الشهر والبكجات',
    ctaAction: 'offers',
    mediaType: 'video',
    image: './images/atelier-hero.jpg',
    videoUrl: 'https://selia-tech.github.io/videos/video-2026-02-21T21-44-48-408Z-04f2nh.MP4',
    spotlightProductId: '412882',
    tabLabel: 'العرض الحي',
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
  const { navigate, setQuickViewProductId } = useStore();
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(true);
  const [videoFailed, setVideoFailed] = useState(false);
  const videoRef = React.useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % SLIDES.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [paused, activeIdx]);

  // Keep video muted whenever user leaves the video slide
  useEffect(() => {
    if (SLIDES[activeIdx].mediaType !== 'video' && videoRef.current) {
      videoRef.current.muted = true;
      setMuted(true);
    }
  }, [activeIdx]);

  const toggleMute = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    const v = videoRef.current;
    if (v) {
      v.muted = nextMuted;
      v.volume = 1;
      if (!nextMuted) {
        setPaused(true);
        v.play().catch(() => {
          // fallback if browser blocks unmuted playback
        });
      }
    }
  };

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
      <div className="relative overflow-hidden rounded-[1.75rem] sm:rounded-[2.25rem] bg-[#2A1F18] text-[#FBF8F3] min-h-[500px] sm:min-h-[590px] lg:min-h-[630px] flex flex-col justify-between shadow-xl shadow-[#2A1F18]/12 border border-[#DFD4C4]">
        {/* Full-Bleed Sunlit Animated Media Layer */}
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
                    ref={videoRef}
                    src={slide.videoUrl}
                    poster={slide.image}
                    autoPlay
                    loop
                    muted={muted}
                    playsInline
                    preload="auto"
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

          {/* Warm Espresso Gradient Veil — preserves sunlit architectural glow on the left while keeping RTL typography razor-clear */}
          <div className="absolute inset-0 z-20 bg-gradient-to-l from-[#2A1F18]/88 via-[#2A1F18]/58 to-[#2A1F18]/20" />
          <div className="absolute inset-0 z-20 bg-gradient-to-t from-[#2A1F18]/85 via-transparent to-[#2A1F18]/25" />
        </div>

        {/* Main Editorial Content */}
        <div className="relative z-30 w-full px-5 sm:px-10 lg:px-14 pt-10 sm:pt-14 pb-6 flex-1 flex items-center">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-end w-full">
            {/* Primary RTL Copy */}
            <div key={current.id} className="lg:col-span-7 space-y-4 sm:space-y-5 animate-fade-up">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#FBF8F3]/12 backdrop-blur-md border border-[#D8BC8A]/40">
                <img
                  src={STORE_INFO.logo}
                  alt={STORE_INFO.fullTitle}
                  className="w-5 h-5 rounded-full object-cover border border-[#D8BC8A]/60"
                />
                <span className="font-en-serif text-[11px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-[#F2DEC0]">
                  {current.eyebrowEn}
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold leading-[1.2] text-white">
                {current.title}
                <span className="block font-serif-ar font-normal text-[#E7CCA0] mt-1 text-3xl sm:text-5xl lg:text-[54px]">
                  {current.accentTitle}
                </span>
              </h1>

              <p className="text-sm sm:text-base leading-8 text-[#F2EAE0]/95 max-w-lg font-light">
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

        {/* Bottom Chapter Progress Bar + Controls */}
        <div className="relative z-30 px-5 sm:px-10 lg:px-14 pb-5 pt-2">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/15 pt-4">
            <div className="grid grid-cols-4 gap-2.5 sm:gap-4 flex-1 max-w-2xl">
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
              {current.mediaType === 'video' && !videoFailed && (
                <button
                  type="button"
                  onClick={toggleMute}
                  className={`w-8 h-8 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                    !muted
                      ? 'bg-[#D8BC8A] text-[#2A1F18] border-[#D8BC8A]'
                      : 'bg-white/15 hover:bg-white/25 border-white/20 text-white'
                  }`}
                  aria-label={muted ? 'تشغيل الصوت' : 'كتم الصوت'}
                >
                  {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                </button>
              )}
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 border border-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
                aria-label={paused ? 'استئناف العرض' : 'إيقاف العرض مؤقتاً'}
              >
                {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              </button>
              <button
                type="button"
                onClick={() => setActiveIdx((p) => (p - 1 + SLIDES.length) % SLIDES.length)}
                className="w-8 h-8 rounded-full bg-white/15 hover:bg-[#FBF8F3] hover:text-[#2A1F18] border border-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
                aria-label="الشريحة السابقة"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setActiveIdx((p) => (p + 1) % SLIDES.length)}
                className="w-8 h-8 rounded-full bg-white/15 hover:bg-[#FBF8F3] hover:text-[#2A1F18] border border-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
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
