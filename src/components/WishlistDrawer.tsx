import React from 'react';
import { X, Heart, ShoppingBag, ExternalLink } from 'lucide-react';
import { formatPrice, getProductById } from '../data/store';
import { useStore } from '../context/StoreContext';

export const WishlistDrawer: React.FC = () => {
  const {
    isWishlistOpen,
    setWishlistOpen,
    wishlist,
    toggleWishlist,
    addToCart,
    navigate,
  } = useStore();

  if (!isWishlistOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-[#141312]/55 backdrop-blur-xs"
        onClick={() => setWishlistOpen(false)}
      />

      <aside className="relative w-full max-w-md bg-[#FAF7F2] h-full shadow-2xl flex flex-col z-10">
        <div className="px-5 py-4 bg-[#141312] text-[#FAF7F2] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Heart className="w-5 h-5 text-[#D4B584]" />
            <div>
              <h2 className="text-base font-bold">قائمة المفضلة</h2>
              <p className="text-[11px] text-[#BFB6AA]">محفوظة محلياً على جهازك ({wishlist.length})</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setWishlistOpen(false)}
            className="p-2 rounded-xl hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="إغلاق المفضلة"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {wishlist.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-14 space-y-3">
              <div className="w-16 h-16 rounded-full bg-white border border-[#E6DED2] flex items-center justify-center text-[#B8925A]">
                <Heart className="w-7 h-7" />
              </div>
              <h3 className="text-base font-bold text-[#141312]">لا توجد منتجات في المفضلة</h3>
              <p className="text-xs text-[#6E655D] max-w-xs">
                اضغط على أيقونة القلب في أي منتج لحفظه والرجوع إليه بسهولة لاحقاً.
              </p>
            </div>
          ) : (
            wishlist.map((pid) => {
              const prod = getProductById(pid);
              if (!prod) return null;
              return (
                <div
                  key={pid}
                  className="bg-white rounded-2xl border border-[#EAE2D6] p-3.5 flex gap-3"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setWishlistOpen(false);
                      navigate({ page: 'product', productId: prod.id });
                    }}
                    className="w-20 h-20 rounded-xl overflow-hidden bg-[#F7F3EC] shrink-0 cursor-pointer"
                  >
                    <img
                      src={prod.images[0]}
                      alt={prod.name}
                      className="w-full h-full object-cover"
                    />
                  </button>

                  <div className="flex-1 min-w-0 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setWishlistOpen(false);
                          navigate({ page: 'product', productId: prod.id });
                        }}
                        className="text-right text-sm font-bold text-[#141312] line-clamp-2 hover:text-[#8F6D3B] cursor-pointer"
                      >
                        {prod.name}
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleWishlist(prod.id)}
                        className="p-1 text-[#9A9086] hover:text-[#9E2A2B] cursor-pointer"
                        aria-label="إزالة من المفضلة"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="text-sm font-extrabold text-[#8F6D3B] tabular-nums">
                      {formatPrice(prod.price)}
                    </div>

                    <div className="flex items-center gap-2">
                      {prod.inStock && (
                        <button
                          type="button"
                          onClick={() => addToCart(prod.id, 1)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#141312] text-white text-[11px] font-bold hover:bg-[#8F6D3B] cursor-pointer"
                        >
                          <ShoppingBag className="w-3 h-3" />
                          <span>أضف للسلة</span>
                        </button>
                      )}
                      <a
                        href={prod.sallaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#E5DDD0] text-[11px] font-bold text-[#141312] hover:border-[#B8925A]"
                      >
                        <span>صفحة سلة</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </aside>
    </div>
  );
};
