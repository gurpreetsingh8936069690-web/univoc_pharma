import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { PRODUCTS } from "../data/products";
import {
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_FEE,
} from "../data/demoConfig";

const STORAGE_KEYS = {
  CART: "univoc_cart_v1",
  WISHLIST: "univoc_wishlist_v1",
  ADDRESSES: "univoc_addresses_v1",
  ORDERS: "univoc_orders_v1",
  CONTACT: "univoc_contact_v1",
};

function safeReadJson(storage, key, fallback) {
  try {
    const raw = storage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

const StoreContext = createContext(undefined);

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => {
    const saved = safeReadJson(window.localStorage, STORAGE_KEYS.CART, []);
    return Array.isArray(saved) ? saved : [];
  });
  const [wishlistIds, setWishlistIds] = useState(() => {
    const saved = safeReadJson(window.localStorage, STORAGE_KEYS.WISHLIST, []);
    if (!Array.isArray(saved)) return [];
    return saved.filter((id) => PRODUCTS.some((p) => p.id === id));
  });
  const [addresses, setAddresses] = useState(() => {
    const saved = safeReadJson(window.localStorage, STORAGE_KEYS.ADDRESSES, []);
    if (!Array.isArray(saved)) return [];
    // Only keep addresses saved by the customer on this browser.
    return saved
      .filter((a) => a && a.ownerId === "guest")
      .map((a) => ({ ...a, ownerId: "guest" }));
  });
  const [orders, setOrders] = useState(() => {
    const saved = safeReadJson(window.localStorage, STORAGE_KEYS.ORDERS, []);
    return Array.isArray(saved) ? saved : [];
  });
  const [savedContact, setSavedContact] = useState(() => {
    const saved = safeReadJson(window.localStorage, STORAGE_KEYS.CONTACT, null);
    return saved && typeof saved === "object" ? saved : null;
  });
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = useCallback((msg) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.WISHLIST,
        JSON.stringify(wishlistIds)
      );
    } catch {
      // ignore storage errors
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.ADDRESSES,
        JSON.stringify(addresses)
      );
    } catch {
      // ignore storage errors
    }
  }, [addresses]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    } catch {
      // ignore storage errors
    }
  }, [orders]);

  useEffect(() => {
    try {
      if (savedContact) {
        window.localStorage.setItem(
          STORAGE_KEYS.CONTACT,
          JSON.stringify(savedContact)
        );
      } else {
        window.localStorage.removeItem(STORAGE_KEYS.CONTACT);
      }
    } catch {
      // ignore storage errors
    }
  }, [savedContact]);

  const addToCart = useCallback(
    (productId, quantity = 1, openDrawer = true) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      if (!product) return;

      setCart((prev) => {
        const existing = prev.find((item) => item.productId === productId);
        if (existing) {
          return prev.map((item) =>
            item.productId === productId
              ? { ...item, quantity: Math.min(20, item.quantity + quantity) }
              : item
          );
        }
        return [
          ...prev,
          { productId, quantity: Math.min(20, Math.max(1, quantity)) },
        ];
      });

      if (openDrawer) {
        setCartOpen(true);
      }
    },
    []
  );

  const updateQuantity = useCallback((productId, quantity) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.productId !== productId));
      return;
    }
    const clamped = Math.min(20, quantity);
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId ? { ...item, quantity: clamped } : item
      )
    );
  }, []);

  const removeFromCart = useCallback(
    (productId) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      setCart((prev) => prev.filter((item) => item.productId !== productId));
      if (product) {
        showToast(`Removed "${product.name}" from cart`);
      }
    },
    [showToast]
  );

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback(
    (productId) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      const exists = wishlistIds.includes(productId);
      setWishlistIds((prev) =>
        prev.includes(productId)
          ? prev.filter((id) => id !== productId)
          : [...prev, productId]
      );
      if (product) {
        showToast(
          exists
            ? `Removed "${product.name}" from wishlist`
            : `Saved "${product.name}" to wishlist`
        );
      }
    },
    [wishlistIds, showToast]
  );

  const isWishlisted = useCallback(
    (productId) => wishlistIds.includes(productId),
    [wishlistIds]
  );

  const addAddress = useCallback(
    (address) => {
      const newAddress = {
        ...address,
        ownerId: "guest",
        id: `addr-${Date.now()}`,
      };
      setAddresses((prev) => {
        const base = newAddress.isDefault
          ? prev.map((a) => ({ ...a, isDefault: false }))
          : prev;
        return [newAddress, ...base];
      });
      showToast("Saved delivery address");
      return newAddress;
    },
    [showToast]
  );

  const deleteAddress = useCallback(
    (id) => {
      setAddresses((prev) => prev.filter((a) => a.id !== id));
      showToast("Address removed");
    },
    [showToast]
  );

  const setDefaultAddress = useCallback((id) => {
    setAddresses((prev) =>
      prev.map((a) => ({ ...a, isDefault: a.id === id }))
    );
  }, []);

  const saveContact = useCallback((contact) => {
    setSavedContact({
      fullName: contact.fullName.trim(),
      email: contact.email.trim(),
      phone: contact.phone.trim(),
    });
  }, []);

  const cartItems = useMemo(() => {
    return cart
      .map((entry) => {
        const product = PRODUCTS.find((p) => p.id === entry.productId);
        if (!product) return null;
        const unitMrp = product.originalPrice ?? product.price;
        return {
          product,
          quantity: entry.quantity,
          lineMrp: unitMrp * entry.quantity,
          lineTotal: product.price * entry.quantity,
        };
      })
      .filter(Boolean);
  }, [cart]);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const subtotalMrp = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.lineMrp, 0),
    [cartItems]
  );

  const subtotalSale = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.lineTotal, 0),
    [cartItems]
  );

  const productDiscount = Math.max(0, subtotalMrp - subtotalSale);

  const shippingCharge =
    cartItems.length === 0 || subtotalSale >= FREE_SHIPPING_THRESHOLD
      ? 0
      : STANDARD_SHIPPING_FEE;

  const finalTotal = subtotalSale + shippingCharge;

  const placeDemoOrder = useCallback(
    (input) => {
      const orderId = `UV-${Math.floor(1000 + Math.random() * 9000)}`;
      const now = new Date();
      const today = now.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
      const estimatedDelivery = new Date(
        now.getTime() + 4 * 24 * 60 * 60 * 1000
      ).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
      const newOrder = {
        id: orderId,
        date: today,
        placedAt: now.toISOString(),
        status: "Confirmed",
        estimatedDelivery,
        paymentMethod: input.paymentMethod,
        subtotal: subtotalMrp,
        discount: productDiscount,
        shipping: shippingCharge,
        total: finalTotal,
        recipientName: input.recipientName,
        email: input.email,
        phone: input.phone,
        deliveryAddress: input.shippingAddress,
        shippingAddress: `${input.recipientName}, ${input.shippingAddress} · Ph: ${input.phone}`,
        items: cartItems.map((item) => ({
          productId: item.product.id,
          name: item.product.name,
          image: item.product.images[0],
          quantity: item.quantity,
          unitPrice: item.product.price,
        })),
      };

      setOrders((prev) => [newOrder, ...prev]);
      setCart([]);
      return newOrder;
    },
    [cartItems, finalTotal, productDiscount, shippingCharge, subtotalMrp]
  );

  const value = {
    cartItems,
    cartCount,
    subtotalMrp,
    productDiscount,
    subtotalSale,
    shippingCharge,
    finalTotal,
    freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
    cartOpen,
    setCartOpen,
    wishlistOpen,
    setWishlistOpen,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    wishlistIds,
    toggleWishlist,
    isWishlisted,
    addresses,
    addAddress,
    deleteAddress,
    setDefaultAddress,
    savedContact,
    saveContact,
    orders,
    placeDemoOrder,
    toastMessage,
    showToast,
  };

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside a StoreProvider");
  }
  return ctx;
}
