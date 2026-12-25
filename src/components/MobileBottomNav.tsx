import React from 'react';
import { Home, LayoutGrid, Search, Percent, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const MobileBottomNav: React.FC = () => {
  const { route, navigate, setSearchOpen, setCartOpen, cartCount } = useStore();

  const itemCls = (active: boolean) =>
    `flex flex-col items-center justify-center gap-0.5 py-1.5 px-2 rounded-xl text-[10px] font-bold transition-colors cursor-pointer ${
      active ? 'text-[#8C6A37]' : 'text-[#726356] hover:text-[#2A1F18]'
    }`;

  return (
    <nav
      aria-label="التنقل السريع للجوال"
      className="lg:hidden fixed bottom-3 inset-x-3 z-40 rounded-2xl bg-[#FBF8F3]/95 backdrop-blur-xl border border-[#DFD4C4] shadow-[0_10px_30px_rgba(42,31,24,0.14)] px-2 py-1.5"
    >
      <div className="grid grid-cols-5 items-center">
        <button
          type="button"
          onClick={() => navigate({ page: 'home' })}
          className={itemCls(route.page === 'home')}
        >
          <Home className="w-4 h-4 stroke-[1.75]" />
          <span>الرئيسية</span>
        </button>

        <button
          type="button"
          onClick={() => navigate({ page: 'products' })}
          className={itemCls(route.page === 'products' || route.page === 'category')}
        >
          <LayoutGrid className="w-4 h-4 stroke-[1.75]" />
          <span>المنتجات</span>
        </button>

        <button
          type="button"
          onClick={() => setSearchOpen(true)}
          className={itemCls(false)}
        >
          <Search className="w-4 h-4 stroke-[1.75]" />
          <span>بحث</span>
        </button>

        <button
          type="button"
          onClick={() => navigate({ page: 'offers' })}
          className={itemCls(route.page === 'offers')}
        >
          <Percent className="w-4 h-4 stroke-[1.75]" />
          <span>العروض</span>
        </button>

        <button
          type="button"
          onClick={() => setCartOpen(true)}
          className={`relative ${itemCls(false)}`}
        >
          <ShoppingBag className="w-4 h-4 stroke-[1.75]" />
          <span>السلة</span>
          {cartCount > 0 && (
            <span className="absolute top-0.5 right-3 min-w-[16px] h-4 px-1 rounded-full bg-[#3B2E26] text-[#FBF8F3] text-[9px] font-extrabold flex items-center justify-center tabular-nums">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
};
