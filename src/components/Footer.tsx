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
    <footer className="bg-[#141312] text-[#E8E0D5] border-t border-[#B8925A]/25 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={STORE_INFO.logo}
                alt={STORE_INFO.fullTitle}
                className="w-12 h-12 rounded-full object-cover border border-[#B8925A]/50"
              />
              <div>
                <div className="text-lg font-extrabold text-white">{STORE_INFO.arabicName}</div>
                <div className="text-[11px] tracking-[0.2em] uppercase text-[#D4B584]">
                  {STORE_INFO.name}
                </div>
              </div>
            </div>
            <p className="text-sm leading-7 text-[#B8AFA4]">{STORE_INFO.tagline}</p>
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={STORE_INFO.contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-[#B8925A] hover:text-[#D4B584] transition-colors"
                aria-label="واتساب"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href={STORE_INFO.contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-[#B8925A] hover:text-[#D4B584] transition-colors"
                aria-label="إنستغرام"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={STORE_INFO.contact.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-2 rounded-xl bg-white/5 border border-white/10 hover:border-[#B8925A] hover:text-[#D4B584] transition-colors text-xs font-semibold"
                aria-label="تيك توك"
              >
                TikTok
              </a>
            </div>
          </div>

          {/* Categories & Brands */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-[#D4B584]">الأقسام والمجموعات</h3>
            <ul className="space-y-2 text-sm text-[#C7BFB5]">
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
            <h3 className="text-sm font-bold text-[#D4B584]">روابط مهمة والسياسات</h3>
            <ul className="space-y-2 text-sm text-[#C7BFB5]">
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
            <h3 className="text-sm font-bold text-[#D4B584]">التواصل والمتجر الرسمي</h3>
            <div className="space-y-2.5 text-sm text-[#C7BFB5]">
              <a
                href={STORE_INFO.contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#D4B584]" />
                <span dir="ltr">{STORE_INFO.contact.phone}</span>
              </a>
              <a
                href={`tel:${STORE_INFO.contact.phone}`}
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-[#D4B584]" />
                <span dir="ltr">{STORE_INFO.contact.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${STORE_INFO.contact.email}`}
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-[#D4B584]" />
                <span>{STORE_INFO.contact.email}</span>
              </a>
            </div>
            <a
              href={STORE_INFO.sallaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#B8925A] text-[#141312] text-xs font-bold hover:bg-[#D4B584] transition-colors"
            >
              <span>الانتقال لمتجر سلة الرسمي</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Clear Demo Disclaimer */}
        <div className="mt-10 p-4 rounded-2xl bg-white/[0.04] border border-[#B8925A]/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#C7BFB5]">
          <div className="flex items-start gap-2.5">
            <ShieldCheck className="w-4 h-4 text-[#D4B584] shrink-0 mt-0.5" />
            <p className="leading-6">
              <strong className="text-white">تنويه هام:</strong> هذه نسخة تصميم وتجربة تصفح تجريبية فقط لمتجر{' '}
              <strong className="text-[#D4B584]">Ruba boutique</strong>، ولا تُعد قناة بيع رسمية ولا تجمع أي بيانات دفع أو طلبات. تتم جميع عمليات الشراء الفعلية مباشرةً عبر المتجر الرسمي في سلة.
            </p>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#8E857B]">
          <span>© 2026 {STORE_INFO.fullTitle} — جميع حقوق الصور والمنتجات محفوظة لأصحابها.</span>
          <span>السوق المستهدف: {STORE_INFO.market}</span>
        </div>
      </div>
    </footer>
  );
};
