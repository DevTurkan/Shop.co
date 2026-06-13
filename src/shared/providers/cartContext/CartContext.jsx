import { createContext, useState, useEffect } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem("shop_co_cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem("shop_co_cart", JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product, quantity, color, size) => {
    setCartItems((prevItems) => {
      const existingItemIndex = prevItems.findIndex(
        (item) =>
          item.id === product.id &&
          item.selectedColor.id === color.id &&
          item.selectedSize.id === size.id,
      );

      if (existingItemIndex > -1) {
        const newItems = [...prevItems];
        const currentQty = newItems[existingItemIndex].quantity;
        const maxStock = product.stock || 1;

        newItems[existingItemIndex].quantity = Math.min(
          currentQty + quantity,
          maxStock,
        );
        return newItems;
      }

      return [
        ...prevItems,
        {
          id: product.id,
          title: product.title,
          thumbnail: product.thumbnail,
          price: product.price,
          discountPercentage: product.discountPercentage,
          selectedColor: color,
          selectedSize: size,
          quantity: quantity,
          stock: product.stock,
        },
      ];
    });
  };

  const removeFromCart = (id, colorId, sizeId) => {
    setCartItems((prevItems) =>
      prevItems.filter(
        (item) =>
          !(
            item.id === id &&
            item.selectedColor.id === colorId &&
            item.selectedSize.id === sizeId
          ),
      ),
    );
  };

  const updateQuantity = (id, colorId, sizeId, newQty) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id &&
        item.selectedColor.id === colorId &&
        item.selectedSize.id === sizeId
          ? {
              ...item,
              quantity: Math.max(1, Math.min(newQty, item.stock || 1)),
            }
          : item,
      ),
    );
  };

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, removeFromCart, updateQuantity }}
    >
      {children}
    </CartContext.Provider>
  );
};
