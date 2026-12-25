import React from 'react';
import { Sparkles, Truck, ExternalLink } from 'lucide-react';
import { STORE_INFO } from '../data/store';

export const AnnouncementBar: React.FC = () => {
  return (
    <div className="bg-[#141312] text-[#F5EFE6] border-b border-[#B8925A]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-xs sm:text-[13px]">
        <div className="flex items-center gap-2 font-medium tracking-wide">
          <Truck className="w-3.5 h-3.5 text-[#D4B584] shrink-0" />
          <span>{STORE_INFO.announcement}</span>
          <span className="hidden md:inline text-[#B8925A]/60">•</span>
          <span className="hidden md:inline text-[#C9C1B6]">
            توصيل خلال 24 ساعة في الرياض وشحن لجميع مناطق المملكة
          </span>
        </div>
        <div className="flex items-center gap-2 text-[11px] sm:text-xs text-[#D4B584]">
          <Sparkles className="w-3 h-3 shrink-0" />
          <span>معاينة الهوية الجديدة</span>
          <a
            href={STORE_INFO.sallaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 underline underline-offset-4 hover:text-white transition-colors"
          >
            <span>المتجر الرسمي</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
};
