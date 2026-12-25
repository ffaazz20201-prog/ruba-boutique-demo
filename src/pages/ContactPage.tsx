import React from 'react';
import {
  ChevronLeft,
  MessageCircle,
  Phone,
  Mail,
  Instagram,
  ExternalLink,
  Truck,
  ShieldAlert,
} from 'lucide-react';
import { STORE_INFO } from '../data/store';
import { useStore } from '../context/StoreContext';

export const ContactPage: React.FC = () => {
  const { navigate } = useStore();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
      <nav className="flex items-center gap-1.5 text-xs sm:text-sm text-[#6E655D]">
        <button
          type="button"
          onClick={() => navigate({ page: 'home' })}
          className="hover:text-[#141312] cursor-pointer"
        >
          الرئيسية
        </button>
        <ChevronLeft className="w-3.5 h-3.5 opacity-60" />
        <span className="text-[#141312] font-semibold">تواصل معنا</span>
      </nav>

      <div className="space-y-2">
        <h1 className="text-2xl sm:text-4xl font-extrabold text-[#141312]">تواصلي مع بوتيك ربى</h1>
        <p className="text-sm text-[#6E655D] max-w-2xl">
          قنوات التواصل الرسمية لمتجر Ruba boutique للاستفسار عن المنتجات، الطلبات، والشحن داخل المملكة العربية السعودية.
        </p>
      </div>

      {/* Contact Channels Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <a
          href={STORE_INFO.contact.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="group bg-[#141312] text-white rounded-3xl p-6 border border-[#B8925A]/30 hover:border-[#25D366] transition-all flex items-start gap-4"
        >
          <div className="w-12 h-12 rounded-2xl bg-[#25D366]/15 text-[#25D366] flex items-center justify-center shrink-0">
            <MessageCircle className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <div className="text-xs font-bold text-[#D4B584]">القناة الأسرع للرد</div>
            <h2 className="text-lg font-extrabold">واتساب بوتيك ربى</h2>
            <p className="text-sm text-[#CFC7BD]" dir="ltr">
              {STORE_INFO.contact.phone}
            </p>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-[#25D366] pt-1">
              <span>بدء محادثة واتساب الآن</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </span>
          </div>
        </a>

        <a
          href={`tel:${STORE_INFO.contact.phone}`}
          className="bg-white rounded-3xl p-6 border border-[#EAE2D6] hover:border-[#B8925A] transition-all flex items-start gap-4"
        >
          <div className="w-12 h-12 rounded-2xl bg-[#FAF7F2] text-[#8F6D3B] flex items-center justify-center shrink-0 border border-[#EAE2D6]">
            <Phone className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <div className="text-xs font-bold text-[#8F6D3B]">الاتصال الهاتفي</div>
            <h2 className="text-lg font-extrabold text-[#141312]">الجوال والهاتف</h2>
            <p className="text-sm text-[#5C534B]" dir="ltr">
              {STORE_INFO.contact.phone} / {STORE_INFO.contact.phoneDisplay}
            </p>
          </div>
        </a>

        <a
          href={`mailto:${STORE_INFO.contact.email}`}
          className="bg-white rounded-3xl p-6 border border-[#EAE2D6] hover:border-[#B8925A] transition-all flex items-start gap-4"
        >
          <div className="w-12 h-12 rounded-2xl bg-[#FAF7F2] text-[#8F6D3B] flex items-center justify-center shrink-0 border border-[#EAE2D6]">
            <Mail className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <div className="text-xs font-bold text-[#8F6D3B]">البريد الإلكتروني</div>
            <h2 className="text-lg font-extrabold text-[#141312]">المراسلات الرسمية</h2>
            <p className="text-sm text-[#5C534B]">{STORE_INFO.contact.email}</p>
          </div>
        </a>

        <div className="bg-white rounded-3xl p-6 border border-[#EAE2D6] flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#FAF7F2] text-[#8F6D3B] flex items-center justify-center shrink-0 border border-[#EAE2D6]">
            <Instagram className="w-6 h-6" />
          </div>
          <div className="space-y-2">
            <div className="text-xs font-bold text-[#8F6D3B]">حسابات التواصل الاجتماعي</div>
            <h2 className="text-lg font-extrabold text-[#141312]">تابعينا على المنصات</h2>
            <div className="flex flex-wrap gap-2 pt-1">
              <a
                href={STORE_INFO.contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#FAF7F2] border border-[#E5DDD0] text-xs font-bold text-[#141312] hover:border-[#B8925A]"
              >
                <span>Instagram @rubabutiq</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href={STORE_INFO.contact.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#FAF7F2] border border-[#E5DDD0] text-xs font-bold text-[#141312] hover:border-[#B8925A]"
              >
                <span>TikTok @rubabutiq</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Delivery Summary */}
      <div className="bg-white rounded-3xl border border-[#EAE2D6] p-6 flex items-start gap-4">
        <Truck className="w-6 h-6 text-[#B8925A] shrink-0 mt-1" />
        <div className="space-y-1 text-sm text-[#4A423B] leading-7">
          <h3 className="font-extrabold text-[#141312]">الشحن والتوصيل داخل المملكة</h3>
          <p>
            مندوب خاص داخل الرياض خلال 24 ساعة، وشحن عبر أرامكس لجميع مناطق المملكة خلال 3 إلى 7 أيام عمل، مع توصيل مجاني للطلبات فوق 200 ريال.
          </p>
        </div>
      </div>

      {/* Demo Note */}
      <div className="p-4 rounded-2xl bg-[#F5EFE6] border border-[#E2D7C6] flex items-start gap-3 text-xs text-[#5D534A] leading-6">
        <ShieldAlert className="w-5 h-5 text-[#8F6D3B] shrink-0 mt-0.5" />
        <p>
          حفاظاً على خصوصية الزوار وكون هذه النسخة عرضاً تجريبياً فقط، تم تعطيل نماذج جمع البيانات وتوجيه كافة الاستفسارات مباشرة لقنوات المتجر الرسمي أعلاه.
        </p>
      </div>
    </div>
  );
};
