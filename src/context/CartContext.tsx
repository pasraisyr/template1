import React, { createContext, useContext, useState } from 'react';
import type { Product } from '../data/products';

// Definisikan struktur CartItem
export interface CartItem {
  product: Product;
  quantity: number;
}

// Definisikan struktur jenis konteks (Context Type)
interface CartContextType {
  cart: CartItem[];
  isCartOpen: boolean;
  setIsCartOpen: (isOpen: boolean) => void;
  addToCart: (product: Product) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  removeFromCart: (productId: number) => void;
  cartCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Fungsi menambah produk ke troli
  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  // Fungsi mengemas kini kuantiti produk (+ / -)
  const updateQuantity = (productId: number, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map(item => item.product.id === productId ? { ...item, quantity: newQuantity } : item)
    );
  };

  // Fungsi membuang produk dari troli
  const removeFromCart = (productId: number) => {
    setCart((prev) => prev.filter(item => item.product.id !== productId));
  };

  // Pengiraan jumlah barangan dalam troli
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <CartContext.Provider value={{
      cart,
      isCartOpen,
      setIsCartOpen,
      addToCart,
      updateQuantity,
      removeFromCart,
      cartCount
    }}>
      {children}
    </CartContext.Provider>
  );
};

// Hook kustom untuk memudahkan penggunaan Context di komponen lain
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart mesti digunakan di dalam CartProvider');
  }
  return context;
};
