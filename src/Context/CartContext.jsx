import { createContext, useContext, useEffect, useState } from "react";
import { AuthContext } from "./authContext";

export const CartContext = createContext();
export const CartProvider = ({ children }) => {
  const { user } = useContext(AuthContext);
  const [cartItems, setCartItems] = useState(() => {
    if (user) {
      const saved = localStorage.getItem(`cart-${user.id}`);
      return saved ? JSON.parse(saved) : [];
    }
  });

  useEffect(() => {
    if (user) {
      const saved = localStorage.getItem(`cart-${user.id}`);
      setCartItems(saved ? JSON.parse(saved) : []);
    } else {
      setCartItems([]);
    }
  }, [user]);

  // useEffect(() => {
  //   const storedProduct = localStorage.getItem("product");
  //   if (storedProduct) {
  //     try {
  //       const parsedProduct = JSON.parse(storedProduct);
  //       setCartItems(parsedProduct);
  //     } catch (error) {
  //       console.error("Error parsing Product from localStorage:", error);
  //     }
  //   }
  // }, []);

  useEffect(() => {
    if (user) {
      localStorage.setItem(`cart-${user.id}`, JSON.stringify(cartItems));
    }
  }, [cartItems, user]);

  const addToCart = (product, quantity = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        return [...prev, { ...product, quantity }];
      }
    });
  };
  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };
  const clearCart = () => {
    setCartItems([]);
  };

  return (
    <CartContext.Provider
      value={{ addToCart, cartItems, clearCart, removeFromCart }}
    >
      {children}
    </CartContext.Provider>
  );
};
