import React from 'react';
import {
  MessageCircle,
  Phone,
  Mail,
  ExternalLink,
  Instagram,
  ShieldCheck,
} from 'lucide-react';
import { BRAND_CATEGORIES, MAIN_CATEGORIES, STORE_INFO } from '../data/store';
import { useStore } from '../context/StoreContext';

export const Footer: React.FC = () => {
  const { navigate } = useStore();

  return (
    <footer className="bg-[#2A1F18] text-[#EFE6DA] border-t border-[#B08D57]/25 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={STORE_INFO.logo}
                alt={STORE_INFO.fullTitle}
                className="w-12 h-12 rounded-full object-cover border border-[#B08D57]/60"
              />
              <div>
                <div className="font-en-serif text-xl tracking-[0.2em] uppercase text-white">
                  RUBA BOUTIQUE
                </div>
                <div className="text-xs text-[#D8BC8A] font-medium">بوتيك ربى • السعودية</div>
              </div>
            </div>
            <p className="text-sm leading-7 text-[#CFC2B4]">{STORE_INFO.tagline}</p>
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={STORE_INFO.contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-white/8 border border-white/12 hover:border-[#D8BC8A] hover:text-[#D8BC8A] transition-colors"
                aria-label="واتساب"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href={STORE_INFO.contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-white/8 border border-white/12 hover:border-[#D8BC8A] hover:text-[#D8BC8A] transition-colors"
                aria-label="إنستغرام"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={STORE_INFO.contact.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-full bg-white/8 border border-white/12 hover:border-[#D8BC8A] hover:text-[#D8BC8A] transition-colors text-xs font-semibold"
                aria-label="تيك توك"
              >
                TikTok
              </a>
            </div>
          </div>

          {/* Categories & Brands */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-[#D8BC8A]">الأقسام والمجموعات</h3>
            <ul className="space-y-2 text-sm text-[#D8CDBE]">
              {MAIN_CATEGORIES.map((c) => (
                <li key={c.id}>
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'category', categoryId: c.id })}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    {c.displayName}
                  </button>
                </li>
              ))}
              {BRAND_CATEGORIES.map((b) => (
                <li key={b.id}>
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'brands', brandId: b.id })}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    {b.displayName}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies & Info */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-[#D8BC8A]">روابط مهمة والسياسات</h3>
            <ul className="space-y-2 text-sm text-[#D8CDBE]">
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'about' })}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  من نحن
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'policy', policyKey: 'returns' })}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  سياسة الاسترجاع والاستبدال
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'policy', policyKey: 'shipping' })}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  سياسة الشحن والتوصيل
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'policy', policyKey: 'storePolicy' })}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  سياسة البوتيك
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'contact' })}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  تواصل معنا
                </button>
              </li>
            </ul>
          </div>

          {/* Contact & Official Link */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-[#D8BC8A]">التواصل والمتجر الرسمي</h3>
            <div className="space-y-2.5 text-sm text-[#D8CDBE]">
              <a
                href={STORE_INFO.contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#D8BC8A]" />
                <span dir="ltr">{STORE_INFO.contact.phone}</span>
              </a>
              <a
                href={`tel:${STORE_INFO.contact.phone}`}
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-[#D8BC8A]" />
                <span dir="ltr">{STORE_INFO.contact.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${STORE_INFO.contact.email}`}
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-[#D8BC8A]" />
                <span>{STORE_INFO.contact.email}</span>
              </a>
            </div>
            <a
              href={STORE_INFO.sallaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#B08D57] text-white text-xs font-bold hover:bg-[#C9A770] transition-colors"
            >
              <span>الانتقال لمتجر سلة الرسمي</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Clear Preview Disclaimer */}
        <div className="mt-10 p-4 rounded-2xl bg-white/[0.05] border border-[#D8BC8A]/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#D8CDBE]">
          <div className="flex items-start gap-2.5">
            <ShieldCheck className="w-4 h-4 text-[#D8BC8A] shrink-0 mt-0.5" />
            <p className="leading-6">
              <strong className="text-white">تنويه:</strong> هذه معاينة مقترحة للهوية البصرية لمتجر{' '}
              <strong className="text-[#D8BC8A]">Ruba Boutique</strong> ولا تجمع أي بيانات دفع أو طلبات. تتم جميع عمليات الشراء الفعلية عبر المتجر الرسمي في سلة.
            </p>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#A89A8D]">
          <span>© 2026 {STORE_INFO.fullTitle} — جميع حقوق الصور والمنتجات محفوظة لأصحابها.</span>
          <span>السوق المستهدف: {STORE_INFO.market}</span>
        </div>
      </div>
    </footer>
  );
};
