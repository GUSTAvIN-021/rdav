/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();

// Cada combinação produto + modelo + tamanho é um item diferente no carrinho
export function getCartKey(item) {
  return [item.id, item.selectedModel || "", item.selectedSize || ""].join("|");
}

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem("rdav-cart"));
    if (!Array.isArray(saved)) return [];
    return saved.map((item) => ({ ...item, cartKey: getCartKey(item) }));
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(loadCart);

  useEffect(() => {
    localStorage.setItem("rdav-cart", JSON.stringify(cart));
  }, [cart]);

  function addToCart(product, quantity = 1) {
    const cartKey = getCartKey(product);
    setCart((prev) => {
      if (prev.some((item) => item.cartKey === cartKey)) {
        return prev.map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { ...product, cartKey, quantity }];
    });
  }

  function removeFromCart(cartKey) {
    setCart((prev) => prev.filter((item) => item.cartKey !== cartKey));
  }

  function changeQuantity(cartKey, delta) {
    setCart((prev) =>
      prev.map((item) =>
        item.cartKey === cartKey
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  }

  const increaseQuantity = (cartKey) => changeQuantity(cartKey, 1);
  const decreaseQuantity = (cartKey) => changeQuantity(cartKey, -1);
  const clearCart = () => setCart([]);

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const totalPrice = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        clearCart,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}

export function variantLabel(item) {
  return [item.selectedModel, item.selectedSize && `Tam. ${item.selectedSize}`]
    .filter(Boolean)
    .join(" • ");
}
