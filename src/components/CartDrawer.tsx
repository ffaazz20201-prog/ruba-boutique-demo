import React from 'react';
import { X, Trash2, Plus, Minus, ExternalLink, ShoppingBag, Truck, Info } from 'lucide-react';
import { formatPrice, getProductById, STORE_INFO } from '../data/store';
import { useStore } from '../context/StoreContext';

const FREE_SHIPPING_THRESHOLD = 200;

export const CartDrawer: React.FC = () => {
  const {
    isCartOpen,
    setCartOpen,
    cart,
    cartSubtotal,
    updateCartQty,
    removeFromCart,
    clearCart,
    navigate,
  } = useStore();

  if (!isCartOpen) return null;

  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - cartSubtotal);
  const progress = Math.min(100, Math.round((cartSubtotal / FREE_SHIPPING_THRESHOLD) * 100));

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-[#141312]/55 backdrop-blur-xs"
        onClick={() => setCartOpen(false)}
      />

      <aside className="relative w-full max-w-md bg-[#FAF7F2] h-full shadow-2xl flex flex-col z-10">
        {/* Header */}
        <div className="px-5 py-4 bg-[#141312] text-[#FAF7F2] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#D4B584]" />
            <div>
              <h2 className="text-base font-bold">السلة التجريبية</h2>
              <p className="text-[11px] text-[#BFB6AA]">للمعاينة وحفظ اختياراتك محلياً فقط</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            className="p-2 rounded-xl hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="إغلاق السلة"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Progress */}
        <div className="px-5 py-3 bg-white border-b border-[#EAE2D6] space-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#1F1B18]">
            <Truck className="w-4 h-4 text-[#B8925A] shrink-0" />
            {remaining > 0 ? (
              <span>
                أضف منتجات بقيمة <strong className="text-[#8F6D3B] tabular-nums">{formatPrice(remaining)}</strong> للتأهل للتوصيل المجاني
              </span>
            ) : (
              <span className="text-[#1F6A43]">مبارك! طلبك مؤهل للتوصيل المجاني (فوق 200 ر.س)</span>
            )}
          </div>
          <div className="h-1.5 rounded-full bg-[#EFE7DB] overflow-hidden">
            <div
              className="h-full bg-[#B8925A] transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-14 space-y-3">
              <div className="w-16 h-16 rounded-full bg-white border border-[#E6DED2] flex items-center justify-center text-[#B8925A]">
                <ShoppingBag className="w-7 h-7" />
              </div>
              <h3 className="text-base font-bold text-[#141312]">السلة التجريبية فارغة</h3>
              <p className="text-xs text-[#6E655D] max-w-xs">
                أضف المنتجات التي تعجبك هنا للمقارنة وحساب المجموع، ثم انتقل لصفحة المنتج الأصلية في سلة لإتمام الطلب.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCartOpen(false);
                  navigate({ page: 'products' });
                }}
                className="px-5 py-2.5 rounded-xl bg-[#141312] text-white text-xs font-bold hover:bg-[#8F6D3B] cursor-pointer"
              >
                تصفح المنتجات
              </button>
            </div>
          ) : (
            cart.map((item) => {
              const prod = getProductById(item.productId);
              if (!prod) return null;
              return (
                <div
                  key={item.productId}
                  className="bg-white rounded-2xl border border-[#EAE2D6] p-3.5 flex gap-3"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setCartOpen(false);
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
                          setCartOpen(false);
                          navigate({ page: 'product', productId: prod.id });
                        }}
                        className="text-right text-xs sm:text-sm font-bold text-[#141312] line-clamp-2 hover:text-[#8F6D3B] cursor-pointer"
                      >
                        {prod.name}
                      </button>
                      <button
                        type="button"
                        onClick={() => removeFromCart(prod.id)}
                        className="p-1 text-[#9A9086] hover:text-[#9E2A2B] cursor-pointer"
                        aria-label="حذف المنتج"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-extrabold text-[#8F6D3B] tabular-nums">
                        {formatPrice(prod.price * item.quantity)}
                      </span>

                      <div className="inline-flex items-center rounded-xl border border-[#E5DDD0] bg-[#FAF7F2]">
                        <button
                          type="button"
                          onClick={() => updateCartQty(prod.id, item.quantity - 1)}
                          className="p-1.5 text-[#141312] hover:text-[#8F6D3B] cursor-pointer"
                          aria-label="تقليل الكمية"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-2.5 text-xs font-bold tabular-nums">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateCartQty(prod.id, item.quantity + 1)}
                          className="p-1.5 text-[#141312] hover:text-[#8F6D3B] cursor-pointer"
                          aria-label="زيادة الكمية"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <a
                      href={prod.sallaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-[#141312] hover:text-[#8F6D3B] underline underline-offset-4"
                    >
                      <span>شراء هذا المنتج من سلة</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="p-5 bg-white border-t border-[#EAE2D6] space-y-3.5">
            <div className="p-3 rounded-xl bg-[#FAF7F2] border border-[#E6DED2] flex items-start gap-2 text-[11px] text-[#5D534A] leading-5">
              <Info className="w-4 h-4 text-[#B8925A] shrink-0 mt-0.5" />
              <span>
                هذه سلة تجريبية محلية فقط ولا تُنشئ طلباً فعلياً. لإتمام الشراء الرسمي اضغط على رابط كل منتج أو انتقل للمتجر الرسمي في سلة.
              </span>
            </div>

            <div className="flex items-center justify-between text-base font-extrabold text-[#141312] tabular-nums">
              <span>المجموع التقديري</span>
              <span>{formatPrice(cartSubtotal)}</span>
            </div>

            <a
              href={STORE_INFO.sallaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-[#141312] text-[#FAF7F2] text-sm font-bold hover:bg-[#8F6D3B] transition-colors"
            >
              <span>الانتقال للمتجر الرسمي في سلة</span>
              <ExternalLink className="w-4 h-4 text-[#D4B584]" />
            </a>

            <button
              type="button"
              onClick={clearCart}
              className="w-full py-2 text-xs font-semibold text-[#8E847A] hover:text-[#9E2A2B] cursor-pointer"
            >
              تفريغ السلة التجريبية
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};
