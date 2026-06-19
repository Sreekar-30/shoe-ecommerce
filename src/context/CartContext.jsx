import { createContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext(null);
const STORAGE_KEY = "aurelia-cart";

const CartProvider = ({ children }) => {
  const [items, setItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const value = useMemo(
    () => ({
      items,
      itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
      subtotal: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
      addItem: (item) => {
        setItems((current) => {
          const existing = current.find(
            (cartItem) =>
              cartItem.productId === item.productId && cartItem.size === item.size && cartItem.color === item.color
          );

          if (existing) {
            return current.map((cartItem) =>
              cartItem === existing
                ? { ...cartItem, quantity: cartItem.quantity + item.quantity }
                : cartItem
            );
          }

          return [...current, item];
        });
      },
      removeItem: (id) => setItems((current) => current.filter((item) => item.id !== id)),
      clearCart: () => setItems([]),
      updateQuantity: (id, quantity) => {
        setItems((current) =>
          current.map((item) => (item.id === id ? { ...item, quantity: Math.max(quantity, 1) } : item))
        );
      },
    }),
    [items]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export { CartContext, CartProvider };
