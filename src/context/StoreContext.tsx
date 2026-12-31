import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { CartItem, OrderRecord, UserProfile } from '../types/store';
import { productById } from '../data/products';

const STORAGE_KEYS = {
  cart: 'myg_cart_v1',
  wishlist: 'myg_wishlist_v1',
  orders: 'myg_orders_v1',
  profile: 'myg_profile_v1',
  newsletter: 'myg_newsletter_v1',
};

const defaultProfile: UserProfile = {
  name: 'Aarav Sharma',
  email: 'aarav.sharma@example.com',
  phone: '+91 98450 12345',
  city: 'Bengaluru',
  state: 'Karnataka',
  pincode: '560001',
  address: '42 Lavelle Road, Indiranagar Residency',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

interface ToastState {
  message: string;
  actionLabel?: string;
  actionHref?: string;
}

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  orders: OrderRecord[];
  profile: UserProfile;
  subscribedEmails: string[];
  cartCount: number;
  wishlistCount: number;
  cartSubtotal: number;
  cartDiscount: number;
  shippingFee: number;
  estimatedGst: number;
  cartTotal: number;
  toast: ToastState | null;
  dismissToast: () => void;
  addToCart: (productId: string, quantity?: number, selectedColor?: string) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  placeOrder: (details: Omit<OrderRecord, 'id' | 'placedAt' | 'items' | 'subtotal' | 'discount' | 'shipping' | 'gst' | 'total'>) => OrderRecord;
  updateProfile: (profile: UserProfile) => void;
  subscribeNewsletter: (email: string) => boolean;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => readStorage(STORAGE_KEYS.cart, []));
  const [wishlist, setWishlist] = useState<string[]>(() => readStorage(STORAGE_KEYS.wishlist, []));
  const [orders, setOrders] = useState<OrderRecord[]>(() => readStorage(STORAGE_KEYS.orders, []));
  const [profile, setProfile] = useState<UserProfile>(() => readStorage(STORAGE_KEYS.profile, defaultProfile));
  const [subscribedEmails, setSubscribedEmails] = useState<string[]>(() =>
    readStorage(STORAGE_KEYS.newsletter, [])
  );
  const [toast, setToast] = useState<ToastState | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist));
    } catch {
      // ignore storage quota errors
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {
      // ignore storage quota errors
    }
  }, [orders]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
    } catch {
      // ignore storage quota errors
    }
  }, [profile]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.newsletter, JSON.stringify(subscribedEmails));
    } catch {
      // ignore storage quota errors
    }
  }, [subscribedEmails]);

  const showToast = useCallback((next: ToastState) => {
    setToast(next);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const dismissToast = useCallback(() => setToast(null), []);

  const addToCart = useCallback(
    (productId: string, quantity = 1, selectedColor?: string) => {
      const product = productById.get(productId);
      if (!product) return;
      const color = selectedColor || product.colorOptions?.[0];

      setCart((prev) => {
        const existingIndex = prev.findIndex((item) => item.productId === productId);
        if (existingIndex >= 0) {
          const updated = [...prev];
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: Math.min(product.stockCount, updated[existingIndex].quantity + quantity),
            selectedColor: color || updated[existingIndex].selectedColor,
          };
          return updated;
        }
        return [...prev, { productId, quantity: Math.min(product.stockCount, quantity), selectedColor: color }];
      });

      showToast({
        message: `Added ${product.name} to your cart`,
        actionLabel: 'View Cart',
        actionHref: '/cart',
      });
    },
    [showToast]
  );

  const removeFromCart = useCallback((productId: string) => {
    setCart((prev) => prev.filter((item) => item.productId !== productId));
  }, []);

  const updateCartQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.productId !== productId));
      return;
    }
    const product = productById.get(productId);
    const maxQty = product ? product.stockCount : 10;
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId ? { ...item, quantity: Math.min(maxQty, quantity) } : item
      )
    );
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      const product = productById.get(productId);
      if (!product) return;
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
        showToast({
          message: exists
            ? `Removed ${product.name} from wishlist`
            : `Saved ${product.name} to wishlist`,
          actionLabel: exists ? undefined : 'Wishlist',
          actionHref: exists ? undefined : '/wishlist',
        });
        return next;
      });
    },
    [showToast]
  );

  const isWishlisted = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  );

  const totals = useMemo(() => {
    let subtotal = 0;
    let mrpTotal = 0;
    let count = 0;

    for (const item of cart) {
      const product = productById.get(item.productId);
      if (!product) continue;
      count += item.quantity;
      subtotal += product.price * item.quantity;
      mrpTotal += (product.originalPrice ?? product.price) * item.quantity;
    }

    const discount = Math.max(0, mrpTotal - subtotal);
    const shipping = subtotal === 0 || subtotal >= 15000 ? 0 : 499;
    // Prices shown include 18% GST in India; we display the GST component transparently.
    const gstIncluded = Math.round(subtotal - subtotal / 1.18);
    const grandTotal = subtotal + shipping;

    return {
      cartCount: count,
      cartSubtotal: subtotal,
      cartDiscount: discount,
      shippingFee: shipping,
      estimatedGst: gstIncluded,
      cartTotal: grandTotal,
    };
  }, [cart]);

  const placeOrder: StoreContextValue['placeOrder'] = useCallback(
    (details) => {
      const orderItems = cart
        .map((item) => {
          const product = productById.get(item.productId);
          if (!product) return null;
          return {
            productId: product.id,
            name: product.name,
            brand: product.brand,
            price: product.price,
            quantity: item.quantity,
            selectedColor: item.selectedColor,
          };
        })
        .filter((x): x is NonNullable<typeof x> => x !== null);

      const orderId = `MYG-${1000 + orders.length * 7 + Math.floor(100 + Math.random() * 899)}`;
      const record: OrderRecord = {
        id: orderId,
        placedAt: new Date().toISOString(),
        items: orderItems,
        subtotal: totals.cartSubtotal,
        discount: totals.cartDiscount,
        shipping: totals.shippingFee,
        gst: totals.estimatedGst,
        total: totals.cartTotal,
        ...details,
      };

      setOrders((prev) => [record, ...prev]);
      setCart([]);
      setProfile({
        name: details.customerName,
        email: details.email,
        phone: details.phone,
        address: details.address,
        city: details.city,
        state: details.state,
        pincode: details.pincode,
      });

      return record;
    },
    [cart, orders.length, totals]
  );

  const updateProfile = useCallback(
    (next: UserProfile) => {
      setProfile(next);
      showToast({ message: 'Account details updated' });
    },
    [showToast]
  );

  const subscribeNewsletter = useCallback((email: string) => {
    const normalized = email.trim().toLowerCase();
    if (!normalized || !normalized.includes('@')) return false;
    setSubscribedEmails((prev) => (prev.includes(normalized) ? prev : [...prev, normalized]));
    return true;
  }, []);

  const value: StoreContextValue = useMemo(
    () => ({
      cart,
      wishlist,
      orders,
      profile,
      subscribedEmails,
      cartCount: totals.cartCount,
      wishlistCount: wishlist.length,
      cartSubtotal: totals.cartSubtotal,
      cartDiscount: totals.cartDiscount,
      shippingFee: totals.shippingFee,
      estimatedGst: totals.estimatedGst,
      cartTotal: totals.cartTotal,
      toast,
      dismissToast,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart,
      toggleWishlist,
      isWishlisted,
      placeOrder,
      updateProfile,
      subscribeNewsletter,
    }),
    [
      cart,
      wishlist,
      orders,
      profile,
      subscribedEmails,
      totals,
      toast,
      dismissToast,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart,
      toggleWishlist,
      isWishlisted,
      placeOrder,
      updateProfile,
      subscribeNewsletter,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
