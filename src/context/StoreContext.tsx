import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { CartItem, RouteState } from '../types/store';
import { getProductById } from '../data/store';

interface ToastMessage {
  id: number;
  text: string;
}

interface StoreContextValue {
  route: RouteState;
  navigate: (next: RouteState) => void;
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  addToCart: (productId: string, qty?: number) => void;
  updateCartQty: (productId: string, qty: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  wishlist: string[];
  isWishlisted: (productId: string) => boolean;
  toggleWishlist: (productId: string) => void;
  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  isWishlistOpen: boolean;
  setWishlistOpen: (open: boolean) => void;
  isSearchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  isMobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  quickViewProductId: string | null;
  setQuickViewProductId: (id: string | null) => void;
  isAudioPlaying: boolean;
  toggleAudio: () => void;
  toast: ToastMessage | null;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const CART_KEY = 'ruba_boutique_demo_cart_v1';
const WISHLIST_KEY = 'ruba_boutique_demo_wishlist_v1';

function parseHashToRoute(hash: string): RouteState {
  const clean = hash.replace(/^#\/?/, '').trim();
  if (!clean) return { page: 'home' };

  const [pathPart, queryPart] = clean.split('?');
  const segments = pathPart.split('/').filter(Boolean);
  const params = new URLSearchParams(queryPart || '');

  switch (segments[0]) {
    case 'products':
      return {
        page: 'products',
        categoryId: params.get('category') || undefined,
        brandId: params.get('brand') || undefined,
        query: params.get('q') || undefined,
      };
    case 'category':
      return segments[1]
        ? { page: 'category', categoryId: segments[1] }
        : { page: 'products' };
    case 'brands':
      return { page: 'brands', brandId: segments[1] || undefined };
    case 'offers':
      return { page: 'offers' };
    case 'product':
      return segments[1]
        ? { page: 'product', productId: segments[1] }
        : { page: 'products' };
    case 'about':
      return { page: 'about' };
    case 'contact':
      return { page: 'contact' };
    case 'policy':
      return { page: 'policy', policyKey: segments[1] || 'returns' };
    default:
      return { page: 'home' };
  }
}

export function routeToHash(route: RouteState): string {
  switch (route.page) {
    case 'home':
      return '#/';
    case 'products': {
      const sp = new URLSearchParams();
      if (route.categoryId) sp.set('category', route.categoryId);
      if (route.brandId) sp.set('brand', route.brandId);
      if (route.query) sp.set('q', route.query);
      const q = sp.toString();
      return q ? `#/products?${q}` : '#/products';
    }
    case 'category':
      return `#/category/${route.categoryId}`;
    case 'brands':
      return route.brandId ? `#/brands/${route.brandId}` : '#/brands';
    case 'offers':
      return '#/offers';
    case 'product':
      return `#/product/${route.productId}`;
    case 'about':
      return '#/about';
    case 'contact':
      return '#/contact';
    case 'policy':
      return `#/policy/${route.policyKey}`;
  }
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [route, setRoute] = useState<RouteState>(() => parseHashToRoute(window.location.hash));
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(WISHLIST_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setCartOpen] = useState(false);
  const [isWishlistOpen, setWishlistOpen] = useState(false);
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [quickViewProductId, setQuickViewProductId] = useState<string | null>(null);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const audioRef = React.useRef<HTMLAudioElement | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const toggleAudio = () => {
    const el = audioRef.current;
    if (!el) return;
    if (isAudioPlaying) {
      el.pause();
      setIsAudioPlaying(false);
    } else {
      el.volume = 0.55;
      el.muted = false;
      const playPromise = el.play();
      if (playPromise) {
        playPromise
          .then(() => setIsAudioPlaying(true))
          .catch(() => setIsAudioPlaying(false));
      } else {
        setIsAudioPlaying(true);
      }
    }
  };

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashToRoute(window.location.hash));
      setCartOpen(false);
      setWishlistOpen(false);
      setSearchOpen(false);
      setMobileMenuOpen(false);
      setQuickViewProductId(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    } catch {
      // ignore storage errors
    }
  }, [wishlist]);

  const showToast = (text: string) => {
    const id = Date.now();
    setToast({ id, text });
    window.setTimeout(() => {
      setToast((prev) => (prev?.id === id ? null : prev));
    }, 2600);
  };

  const navigate = (next: RouteState) => {
    const hash = routeToHash(next);
    if (window.location.hash !== hash) {
      window.location.hash = hash;
    } else {
      setRoute(next);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
    setSearchOpen(false);
  };

  const addToCart = (productId: string, qty = 1) => {
    const product = getProductById(productId);
    if (!product) return;
    setCart((prev) => {
      const existing = prev.find((item) => item.productId === productId);
      if (existing) {
        return prev.map((item) =>
          item.productId === productId
            ? { ...item, quantity: Math.min(20, item.quantity + qty) }
            : item
        );
      }
      return [...prev, { productId, quantity: qty }];
    });
    showToast(`أُضيف «${product.name}» إلى السلة التجريبية`);
  };

  const updateCartQty = (productId: string, qty: number) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((item) => item.productId !== productId));
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId ? { ...item, quantity: Math.min(20, qty) } : item
      )
    );
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.productId !== productId));
  };

  const clearCart = () => setCart([]);

  const isWishlisted = (productId: string) => wishlist.includes(productId);

  const toggleWishlist = (productId: string) => {
    const product = getProductById(productId);
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        if (product) showToast(`تمت إزالة «${product.name}» من المفضلة`);
        return prev.filter((id) => id !== productId);
      }
      if (product) showToast(`تم حفظ «${product.name}» في المفضلة`);
      return [...prev, productId];
    });
  };

  const cartCount = useMemo(
    () => cart.reduce((acc, item) => acc + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () =>
      cart.reduce((acc, item) => {
        const prod = getProductById(item.productId);
        return acc + (prod ? prod.price * item.quantity : 0);
      }, 0),
    [cart]
  );

  return (
    <StoreContext.Provider
      value={{
        route,
        navigate,
        cart,
        cartCount,
        cartSubtotal,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        wishlist,
        isWishlisted,
        toggleWishlist,
        isCartOpen,
        setCartOpen,
        isWishlistOpen,
        setWishlistOpen,
        isSearchOpen,
        setSearchOpen,
        isMobileMenuOpen,
        setMobileMenuOpen,
        quickViewProductId,
        setQuickViewProductId,
        isAudioPlaying,
        toggleAudio,
        toast,
      }}
    >
      <audio
        ref={audioRef}
        src="./audio/boutique-ambience.wav"
        loop
        playsInline
        preload="auto"
      />
      {children}
    </StoreContext.Provider>
  );
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
