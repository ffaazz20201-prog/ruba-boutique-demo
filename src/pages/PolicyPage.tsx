import React from 'react';
import { ChevronLeft, ExternalLink, FileText } from 'lucide-react';
import { POLICIES } from '../data/store';
import { useStore } from '../context/StoreContext';

interface PolicyPageProps {
  policyKey: string;
}

const POLICY_TABS = [
  { key: 'returns', label: 'سياسة الاسترجاع والاستبدال' },
  { key: 'shipping', label: 'سياسة الشحن والتوصيل' },
  { key: 'storePolicy', label: 'سياسة البوتيك' },
];

export const PolicyPage: React.FC<PolicyPageProps> = ({ policyKey }) => {
  const { navigate } = useStore();
  const activeKey = POLICIES[policyKey] ? policyKey : 'returns';
  const policy = POLICIES[activeKey];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-7">
      <nav className="flex items-center gap-1.5 text-xs sm:text-sm text-[#6E655D]">
        <button
          type="button"
          onClick={() => navigate({ page: 'home' })}
          className="hover:text-[#141312] cursor-pointer"
        >
          الرئيسية
        </button>
        <ChevronLeft className="w-3.5 h-3.5 opacity-60" />
        <span className="text-[#141312] font-semibold">{policy?.title || 'السياسات'}</span>
      </nav>

      {/* Policy Tabs */}
      <div className="flex flex-wrap gap-2">
        {POLICY_TABS.map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => navigate({ page: 'policy', policyKey: tab.key })}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition-colors cursor-pointer ${
              activeKey === tab.key
                ? 'bg-[#141312] text-[#D4B584] border-[#141312]'
                : 'bg-white text-[#1F1B18] border-[#E5DDD0] hover:border-[#B8925A]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Policy Card */}
      <article className="bg-white rounded-3xl border border-[#EAE2D6] p-6 sm:p-9 space-y-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#F0E9DF]">
          <div className="flex items-center gap-2.5">
            <FileText className="w-5 h-5 text-[#B8925A]" />
            <h1 className="text-xl sm:text-2xl font-extrabold text-[#141312]">
              {policy?.title}
            </h1>
          </div>
          {policy?.url && (
            <a
              href={policy.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#8F6D3B] hover:underline"
            >
              <span>المصدر الرسمي في سلة</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>

        <div className="text-sm sm:text-base leading-8 text-[#36302B] whitespace-pre-line">
          {policy?.content || 'لم يتم العثور على نص السياسة.'}
        </div>
      </article>
    </div>
  );
};
