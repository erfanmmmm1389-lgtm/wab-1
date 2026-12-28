import React, { createContext, useContext, useState, useEffect } from 'react';
import { CartItem, Product, Size, ColorVariant } from '../types';
import { getStoredItem, setStoredItem } from '../utils/storage';

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product, size: Size, color: ColorVariant, quantity?: number) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  updateItemOptions: (itemId: string, newSize: Size, newColor: ColorVariant) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  subtotal: number;
  totalDiscount: number;
  shippingFee: number;
  finalTotal: number;
  totalItemsCount: number;
  freeShippingThreshold: number;
  amountNeededForFreeShipping: number;
  toastMessage: string | null;
  dismissToast: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = 'raven_cart_v1';
const FREE_SHIPPING_THRESHOLD = 2000000; // 2,000,000 Toman
const BASE_SHIPPING_FEE = 85000; // 85,000 Toman

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    return getStoredItem<CartItem[]>(CART_STORAGE_KEY, []);
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    setStoredItem(CART_STORAGE_KEY, cart);
  }, [cart]);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage((prev) => (prev === message ? null : prev));
    }, 3200);
  };

  const dismissToast = () => {
    setToastMessage(null);
  };

  const addToCart = (product: Product, size: Size, color: ColorVariant, quantity = 1) => {
    setCart((prev) => {
      const itemId = `${product.id}-${size}-${color.name}`;
      const existingIndex = prev.findIndex((item) => item.id === itemId);

      if (existingIndex > -1) {
        const updated = [...prev];
        const newQty = updated[existingIndex].quantity + quantity;
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: Math.min(newQty, product.stock),
        };
        showToast(`تعداد «${product.persianName}» به سبد خرید اضافه شد.`);
        return updated;
      }

      showToast(`«${product.persianName}» به سبد خرید افزوده شد.`);
      return [
        ...prev,
        {
          id: itemId,
          productId: product.id,
          product,
          size,
          color,
          quantity: Math.min(quantity, product.stock),
        },
      ];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (itemId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== itemId));
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.id === itemId
          ? { ...item, quantity: Math.min(quantity, item.product.stock) }
          : item
      )
    );
  };

  const updateItemOptions = (itemId: string, newSize: Size, newColor: ColorVariant) => {
    setCart((prev) => {
      const itemToUpdate = prev.find((item) => item.id === itemId);
      if (!itemToUpdate) return prev;

      const newId = `${itemToUpdate.productId}-${newSize}-${newColor.name}`;
      // Check if an item with new options already exists
      const existingWithNewOptions = prev.find((item) => item.id === newId && item.id !== itemId);

      if (existingWithNewOptions) {
        return prev
          .filter((item) => item.id !== itemId)
          .map((item) =>
            item.id === newId
              ? {
                  ...item,
                  quantity: Math.min(
                    item.quantity + itemToUpdate.quantity,
                    item.product.stock
                  ),
                }
              : item
          );
      }

      return prev.map((item) =>
        item.id === itemId
          ? {
              ...item,
              id: newId,
              size: newSize,
              color: newColor,
            }
          : item
      );
    });
  };

  const clearCart = () => {
    setCart([]);
  };

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const totalDiscount = cart.reduce((sum, item) => {
    if (item.product.oldPrice && item.product.oldPrice > item.product.price) {
      return sum + (item.product.oldPrice - item.product.price) * item.quantity;
    }
    return sum;
  }, 0);

  const shippingFee = subtotal === 0 ? 0 : subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : BASE_SHIPPING_FEE;
  const finalTotal = subtotal + shippingFee;
  const totalItemsCount = cart.reduce((count, item) => count + item.quantity, 0);
  const amountNeededForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        updateItemOptions,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        subtotal,
        totalDiscount,
        shippingFee,
        finalTotal,
        totalItemsCount,
        freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
        amountNeededForFreeShipping,
        toastMessage,
        dismissToast,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
