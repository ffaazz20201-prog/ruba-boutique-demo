import React, { useEffect, useRef, useState } from 'react';
import { Search as SearchIcon, X, ArrowLeft } from 'lucide-react';
import { formatPrice, searchProducts } from '../data/store';
import { useStore } from '../context/StoreContext';

const QUICK_TERMS = ['عطر', 'بكج', 'سدر', 'حناء', 'فيوريه', 'واقي شمس', 'بوكس'];

export const Search: React.FC = () => {
  const { isSearchOpen, setSearchOpen, navigate } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isSearchOpen) setSearchOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isSearchOpen, setSearchOpen]);

  if (!isSearchOpen) return null;

  const results = query.trim() ? searchProducts(query).slice(0, 8) : [];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    navigate({ page: 'products', query: query.trim() });
    setSearchOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-12 sm:pt-20 px-4">
      <div
        className="fixed inset-0 bg-[#141312]/60 backdrop-blur-xs"
        onClick={() => setSearchOpen(false)}
      />

      <div className="relative w-full max-w-2xl bg-[#FAF7F2] rounded-3xl shadow-2xl border border-[#E4DBCE] overflow-hidden z-10 animate-fade-up">
        <form onSubmit={handleSubmit} className="flex items-center gap-3 px-5 py-4 bg-white border-b border-[#EAE2D6]">
          <SearchIcon className="w-5 h-5 text-[#B8925A] shrink-0" />
          <input
            id="search-modal-input"
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث باسم المنتج، العطر، أو الماركة (مثل: تيليا، سدر، جيلان، لونيسا)..."
            className="flex-1 bg-transparent text-sm sm:text-base text-[#141312] placeholder:text-[#9A9086] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="p-1.5 rounded-full text-[#6E655D] hover:bg-[#F2ECE2] cursor-pointer"
              aria-label="مسح البحث"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            className="px-3 py-1.5 rounded-xl bg-[#F2ECE2] text-xs font-semibold text-[#1F1B18] hover:bg-[#E7DDD0] cursor-pointer"
          >
            إغلاق
          </button>
        </form>

        <div className="p-5 max-h-[68vh] overflow-y-auto space-y-4">
          {!query.trim() ? (
            <div>
              <div className="text-xs font-bold text-[#8F6D3B] mb-3">عمليات بحث شائعة</div>
              <div className="flex flex-wrap gap-2">
                {QUICK_TERMS.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="px-3.5 py-1.5 rounded-full bg-white border border-[#E5DDD0] text-sm text-[#1F1B18] hover:border-[#B8925A] hover:text-[#8F6D3B] transition-colors cursor-pointer"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          ) : results.length === 0 ? (
            <div className="py-10 text-center space-y-2">
              <p className="text-base font-bold text-[#1F1B18]">لا توجد نتائج مطابقة لـ «{query}»</p>
              <p className="text-xs text-[#6E655D]">جرّب كلمات أقصر مثل: عطر، سدر، مقشر، بكج، أو تصفح جميع المنتجات.</p>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-[#6E655D]">
                <span>نتائج فورية ({results.length})</span>
                <button
                  type="button"
                  onClick={() => {
                    navigate({ page: 'products', query: query.trim() });
                    setSearchOpen(false);
                  }}
                  className="inline-flex items-center gap-1 text-[#8F6D3B] font-semibold hover:underline cursor-pointer"
                >
                  <span>عرض كل النتائج</span>
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="divide-y divide-[#EAE2D6] bg-white rounded-2xl border border-[#EAE2D6] overflow-hidden">
                {results.map((prod) => (
                  <button
                    key={prod.id}
                    type="button"
                    onClick={() => {
                      navigate({ page: 'product', productId: prod.id });
                      setSearchOpen(false);
                    }}
                    className="w-full flex items-center gap-3.5 p-3 hover:bg-[#FAF7F2] transition-colors text-right cursor-pointer"
                  >
                    <img
                      src={prod.images[0]}
                      alt={prod.name}
                      className="w-14 h-14 rounded-xl object-cover bg-[#F7F3EC] border border-[#EFE7DB] shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-bold text-[#141312] truncate">{prod.name}</div>
                      <div className="text-xs text-[#6E655D] truncate">
                        {prod.brand || prod.categories[0] || 'بوتيك ربى'}
                      </div>
                    </div>
                    <div className="text-left shrink-0 tabular-nums">
                      <div className="text-sm font-bold text-[#8F6D3B]">{formatPrice(prod.price)}</div>
                      {prod.regularPrice && (
                        <div className="text-[11px] line-through text-[#9A9086]">
                          {formatPrice(prod.regularPrice)}
                        </div>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
