import React, { useEffect, useState } from 'react';
import { STORE_INFO } from '../data/store';

/**
 * Refined 1.1s couture curtain splash loader inspired by luxury Saudi perfume ateliers.
 * Plays smoothly once per browser session without blocking SEO or repeat navigation.
 */
export const AtelierLoader: React.FC = () => {
  const [phase, setPhase] = useState<'visible' | 'fading' | 'done'>(() => {
    try {
      return sessionStorage.getItem('ruba_atelier_intro_seen') ? 'done' : 'visible';
    } catch {
      return 'visible';
    }
  });

  useEffect(() => {
    if (phase === 'done') return;
    const t1 = window.setTimeout(() => setPhase('fading'), 950);
    const t2 = window.setTimeout(() => {
      setPhase('done');
      try {
        sessionStorage.setItem('ruba_atelier_intro_seen', '1');
      } catch {
        // ignore storage errors
      }
    }, 1650);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [phase]);

  if (phase === 'done') return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] bg-[#FBF6EE] flex items-center justify-center transition-opacity duration-700 ease-out ${
        phase === 'fading' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="text-center space-y-4 px-6 animate-fade-up">
        <div className="w-16 h-16 mx-auto rounded-full overflow-hidden border border-[#B08D57]/50 shadow-sm bg-[#2A1F18]">
          <img
            src={STORE_INFO.logo}
            alt={STORE_INFO.fullTitle}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="space-y-1">
          <div className="font-en-serif text-2xl sm:text-3xl tracking-[0.28em] uppercase text-[#2A1F18]">
            RUBA BOUTIQUE
          </div>
          <div className="font-serif-ar text-lg text-[#9A7440]">
            بوتيك ربى • دار العطور والعناية
          </div>
        </div>
        <div className="w-36 h-[1.5px] mx-auto bg-[#E5D9C7] overflow-hidden rounded-full">
          <div className="h-full bg-[#B08D57] animate-loader-bar" />
        </div>
      </div>
    </div>
  );
};
