import React from 'react';
import { Home, LayoutGrid, Search, Percent, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const MobileBottomNav: React.FC = () => {
  const { route, navigate, setSearchOpen, setCartOpen, cartCount } = useStore();

  const itemCls = (active: boolean) =>
    `flex flex-col items-center justify-center gap-0.5 py-1.5 px-2 rounded-xl text-[10px] font-bold transition-colors cursor-pointer ${
      active ? 'text-[#DFC291]' : 'text-[#BDB4AA] hover:text-white'
    }`;

  return (
    <nav
      aria-label="التنقل السريع للجوال"
      className="lg:hidden fixed bottom-3 inset-x-3 z-40 rounded-2xl bg-[#11100F]/92 backdrop-blur-xl border border-[#C5A065]/35 shadow-2xl shadow-black/40 px-2 py-1.5"
    >
      <div className="grid grid-cols-5 items-center">
        <button
          type="button"
          onClick={() => navigate({ page: 'home' })}
          className={itemCls(route.page === 'home')}
        >
          <Home className="w-4 h-4" />
          <span>الرئيسية</span>
        </button>

        <button
          type="button"
          onClick={() => navigate({ page: 'products' })}
          className={itemCls(route.page === 'products' || route.page === 'category')}
        >
          <LayoutGrid className="w-4 h-4" />
          <span>المنتجات</span>
        </button>

        <button
          type="button"
          onClick={() => setSearchOpen(true)}
          className={itemCls(false)}
        >
          <Search className="w-4 h-4" />
          <span>بحث</span>
        </button>

        <button
          type="button"
          onClick={() => navigate({ page: 'offers' })}
          className={itemCls(route.page === 'offers')}
        >
          <Percent className="w-4 h-4" />
          <span>العروض</span>
        </button>

        <button
          type="button"
          onClick={() => setCartOpen(true)}
          className={`relative ${itemCls(false)}`}
        >
          <ShoppingBag className="w-4 h-4" />
          <span>السلة</span>
          {cartCount > 0 && (
            <span className="absolute top-0.5 right-3 min-w-[16px] h-4 px-1 rounded-full bg-[#C5A065] text-[#11100F] text-[9px] font-extrabold flex items-center justify-center tabular-nums">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
};
