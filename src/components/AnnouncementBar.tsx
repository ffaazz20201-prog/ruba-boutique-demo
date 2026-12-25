import React from 'react';
import { ExternalLink } from 'lucide-react';
import { STORE_INFO } from '../data/store';

const TICKER_ITEMS = [
  'توصيل مجاني للطلبات فوق 200 ريال',
  'تخفيضات الشهر تصل إلى 38%',
  'توصيل خلال 24 ساعة داخل الرياض',
  'عطور JEYLAN • لونيسا • حنا لها • سولڤي',
  'بوكسات إهداء فاخرة بأسعار توفيرية',
];

export const AnnouncementBar: React.FC = () => {
  return (
    <div className="bg-[#3B2E26] text-[#FBF6EE] border-b border-[#B08D57]/25">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 h-9 flex items-center justify-between gap-4">
        {/* Continuous Mocha Marquee (inspired by LUMÉ luxury Saudi storefronts) */}
        <div dir="ltr" className="marquee-wrap flex-1 overflow-hidden select-none">
          <div className="animate-marquee-fast items-center">
            {[0, 1].map((loop) => (
              <div key={loop} className="flex items-center shrink-0">
                {TICKER_ITEMS.map((text, idx) => (
                  <div
                    key={`${loop}-${idx}`}
                    dir="rtl"
                    className="flex items-center gap-5 px-5 text-xs font-medium tracking-wide text-[#F6EEE3] whitespace-nowrap"
                  >
                    <span>{text}</span>
                    <span className="text-[#D8BC8A] text-[10px]">✦</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Discreet Preview / Official Store Link */}
        <a
          href={STORE_INFO.sallaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:inline-flex items-center gap-1.5 text-[11px] text-[#D8BC8A] hover:text-white transition-colors shrink-0 border-r border-white/15 pr-3.5"
        >
          <span>معاينة الهوية الجديدة • المتجر الرسمي</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
};
