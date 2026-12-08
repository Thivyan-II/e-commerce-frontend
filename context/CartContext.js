import React, { createContext, useState, useEffect, useContext } from "react";
import Toast from "react-native-toast-message";
import api from "../services/api";
import { AuthContext } from "./AuthContext";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { token } = useContext(AuthContext);
  const [cart, setCart] = useState({ items: [], totalAmount: 0 });
  const [loadingCart, setLoadingCart] = useState(false);

  const fetchCart = async () => {
    if (!token) return;
    try {
      setLoadingCart(true);
      const { data } = await api.get("/cart");
      setCart(data);
    } catch (err) {
      console.log("Cart fetch error:", err.message);
    } finally {
      setLoadingCart(false);
    }
  };

  useEffect(() => {
    if (token) fetchCart();
    else setCart({ items: [], totalAmount: 0 });
  }, [token]);

  const updateCartItem = async (productId, quantity = 1, notify = true) => {
    try {
      const { data } = await api.post("/cart", { productId, quantity });
      setCart(data);
      if (notify) {
        Toast.show({ type: "success", text1: "Cart updated" });
      }
    } catch (err) {
      Toast.show({
        type: "error",
        text1: err.response?.data?.message || "Cart update failed",
      });
    }
  };

  const removeItem = async (productId) => {
    try {
      const { data } = await api.delete(`/cart/${productId}`);
      setCart(data);
      Toast.show({ type: "info", text1: "Item removed" });
    } catch (err) {
      Toast.show({ type: "error", text1: "Could not remove item" });
    }
  };

  const clearLocalCart = () => setCart({ items: [], totalAmount: 0 });

  const itemCount = cart.items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        itemCount,
        loadingCart,
        fetchCart,
        updateCartItem,
        removeItem,
        clearLocalCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
