import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ShoppingBag, X } from 'lucide-react';
import { getProductBySlug, type Product } from '../data/products';
import { FARM_EASE } from './MotionPrimitives';

export interface StoredCartItem {
  slug: string;
  quantity: number;
}

export interface HydratedCartItem {
  product: Product;
  quantity: number;
  lineTotal: number | null;
}

interface CartContextValue {
  items: HydratedCartItem[];
  totalQuantity: number;
  pricedSubtotal: number;
  hasUnpricedItems: boolean;
  unpricedCount: number;
  hasDemoPrices: boolean;
  isOpen: boolean;
  badgePulseKey: number;
  openCart: () => void;
  closeCart: () => void;
  addItem: (slug: string, quantity?: number) => void;
  updateQuantity: (slug: string, quantity: number) => void;
  removeItem: (slug: string) => void;
  clearCart: () => void;
}

const STORAGE_KEY = 'al_sandi_farm_cart_v1';

const CartContext = createContext<CartContextValue | null>(null);

function loadStoredCart(): StoredCartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (entry): entry is StoredCartItem =>
          typeof entry?.slug === 'string' &&
          typeof entry?.quantity === 'number' &&
          Number.isFinite(entry.quantity) &&
          entry.quantity > 0
      )
      .map((entry) => ({
        slug: entry.slug,
        quantity: Math.min(999, Math.floor(entry.quantity)),
      }));
  } catch {
    return [];
  }
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used inside CartProvider');
  }
  return ctx;
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [storedItems, setStoredItems] = useState<StoredCartItem[]>(() => loadStoredCart());
  const [isOpen, setIsOpen] = useState(false);
  const [badgePulseKey, setBadgePulseKey] = useState(0);
  const [toast, setToast] = useState<{ name: string; quantity: number } | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(storedItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [storedItems]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((name: string, quantity: number) => {
    setToast({ name, quantity });
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 2800);
  }, []);

  const addItem = useCallback(
    (slug: string, quantity = 1) => {
      const product = getProductBySlug(slug);
      if (!product || product.stockStatus === 'out_of_stock') return;
      const safeQty = Math.max(1, Math.min(999, Math.floor(quantity)));

      setStoredItems((prev) => {
        const existing = prev.find((item) => item.slug === slug);
        if (existing) {
          return prev.map((item) =>
            item.slug === slug
              ? { ...item, quantity: Math.min(999, item.quantity + safeQty) }
              : item
          );
        }
        return [...prev, { slug, quantity: safeQty }];
      });

      setBadgePulseKey((k) => k + 1);
      showToast(product.name, safeQty);
    },
    [showToast]
  );

  const updateQuantity = useCallback((slug: string, quantity: number) => {
    const safeQty = Math.floor(quantity);
    if (safeQty <= 0) {
      setStoredItems((prev) => prev.filter((item) => item.slug !== slug));
      return;
    }
    setStoredItems((prev) =>
      prev.map((item) =>
        item.slug === slug ? { ...item, quantity: Math.min(999, safeQty) } : item
      )
    );
  }, []);

  const removeItem = useCallback((slug: string) => {
    setStoredItems((prev) => prev.filter((item) => item.slug !== slug));
  }, []);

  const clearCart = useCallback(() => {
    setStoredItems([]);
  }, []);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const computed = useMemo(() => {
    const items: HydratedCartItem[] = [];
    let totalQuantity = 0;
    let pricedSubtotal = 0;
    let unpricedCount = 0;
    let hasDemoPrices = false;

    for (const stored of storedItems) {
      const product = getProductBySlug(stored.slug);
      if (!product) continue;
      const lineTotal = product.price !== null ? product.price * stored.quantity : null;
      items.push({ product, quantity: stored.quantity, lineTotal });
      totalQuantity += stored.quantity;
      if (lineTotal !== null) {
        pricedSubtotal += lineTotal;
        if (product.isDemoPrice) hasDemoPrices = true;
      } else {
        unpricedCount += 1;
      }
    }

    return {
      items,
      totalQuantity,
      pricedSubtotal,
      hasUnpricedItems: unpricedCount > 0,
      unpricedCount,
      hasDemoPrices,
    };
  }, [storedItems]);

  const value: CartContextValue = {
    ...computed,
    isOpen,
    badgePulseKey,
    openCart,
    closeCart,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
  };

  return (
    <CartContext.Provider value={value}>
      {children}

      {/* Add-to-cart feedback toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={`${toast.name}-${badgePulseKey}`}
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.24, ease: FARM_EASE }}
            role="status"
            aria-live="polite"
            className="fixed bottom-20 right-4 left-4 z-50 mx-auto flex max-w-sm items-center justify-between gap-3 border border-[#F2A900]/40 bg-[#3B1B0D] px-4 py-3 text-sm text-[#FFFDF8] shadow-xl sm:bottom-20 sm:left-auto sm:right-5 sm:mx-0"
          >
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F2A900] text-[#3B1B0D]">
                <Check className="h-4 w-4 stroke-[2.5]" />
              </span>
              <div className="min-w-0">
                <p className="truncate font-semibold text-[#FFFDF8]">{toast.name}</p>
                <p className="text-xs text-[#F7E8C8]/80">
                  +{toast.quantity} ditambahkan ke keranjang
                </p>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setToast(null);
                  setIsOpen(true);
                }}
                className="inline-flex items-center gap-1 bg-[#F2A900] px-2.5 py-1.5 text-xs font-bold text-[#3B1B0D] transition-colors hover:bg-[#D99500] cursor-pointer whitespace-nowrap"
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                <span>Lihat</span>
              </button>
              <button
                type="button"
                onClick={() => setToast(null)}
                aria-label="Tutup notifikasi"
                className="p-1 text-[#F7E8C8]/70 hover:text-[#FFFDF8] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </CartContext.Provider>
  );
}
