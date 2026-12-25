import React from 'react';

const MARQUEE_ITEMS = [
  'توصيل مجاني للطلبات فوق 200 ريال',
  'عطور JEYLAN الفاخرة',
  'منتجات عناية لونيسا LUNESSA',
  'حنا لها — عناية طبيعية أصلية',
  'مجموعات سولڤي SULVEE الفاخرة',
  'مندوب خاص خلال 24 ساعة في الرياض',
  'شحن سريع لجميع مناطق المملكة',
  'عروض الشهر بخصم يصل إلى 38%',
];

export const LuxuryMarquee: React.FC = () => {
  return (
    <div
      dir="ltr"
      className="marquee-wrap relative overflow-hidden bg-[#181614] border-y border-[#C5A065]/25 py-3.5 select-none"
      aria-label="مزايا وعلامات بوتيك ربى"
    >
      <div className="animate-marquee items-center">
        {[0, 1].map((loopIdx) => (
          <div key={loopIdx} className="flex items-center shrink-0">
            {MARQUEE_ITEMS.map((item, idx) => (
              <div
                key={`${loopIdx}-${idx}`}
                dir="rtl"
                className="flex items-center gap-6 px-6 text-xs sm:text-sm font-semibold text-[#EAE0D3] whitespace-nowrap"
              >
                <span>{item}</span>
                <span className="text-[#C5A065] text-xs">✦</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};
