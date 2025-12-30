// // // frontend/src/components/UI/CartContext.js
// // import React, {
// //   createContext,
// //   useContext,
// //   useEffect,
// //   useState,
// // } from "react";

// // const CartContext = createContext(null);

// // export function CartProvider({ children }) {
// //   const [items, setItems] = useState(() => {
// //     try {
// //       const raw = localStorage.getItem("cart");
// //       return raw ? JSON.parse(raw) : [];
// //     } catch {
// //       return [];
// //     }
// //   });

// //   useEffect(() => {
// //     localStorage.setItem("cart", JSON.stringify(items));
// //   }, [items]);

// //   const addToCart = (product) => {
// //     if (!product || !product._id) return;
// //     setItems((prev) => {
// //       const existing = prev.find((p) => p._id === product._id);
// //       if (existing) {
// //         return prev.map((p) =>
// //           p._id === product._id
// //             ? { ...p, quantity: p.quantity + 1 }
// //             : p
// //         );
// //       }
// //       return [
// //         ...prev,
// //         {
// //           _id: product._id,
// //           name: product.name,
// //           price: product.price || 0,
// //           imageUrl: product.imageUrl || product.image,
// //           quantity: 1,
// //         },
// //       ];
// //     });
// //   };

// //   const removeFromCart = (id) => {
// //     setItems((prev) => prev.filter((p) => p._id !== id));
// //   };

// //   const clearCart = () => setItems([]);

// //   const updateQty = (id, qty) => {
// //     setItems((prev) =>
// //       prev
// //         .map((p) =>
// //           p._id === id
// //             ? { ...p, quantity: Math.max(1, qty) }
// //             : p
// //         )
// //         .filter((p) => p.quantity > 0)
// //     );
// //   };

// //   const totalItems = items.reduce((sum, p) => sum + p.quantity, 0);
// //   const totalAmount = items.reduce(
// //     (sum, p) => sum + p.quantity * (p.price || 0),
// //     0
// //   );

// //   return (
// //     <CartContext.Provider
// //       value={{
// //         items,
// //         addToCart,
// //         removeFromCart,
// //         clearCart,
// //         updateQty,
// //         totalItems,
// //         totalAmount,
// //       }}
// //     >
// //       {children}
// //     </CartContext.Provider>
// //   );
// // }

// // export function useCart() {
// //   return useContext(CartContext);
// // }


// import { createContext, useContext,CartPage, useEffect, useState } from "react";

// const CartContext = createContext(null);

// export const CartProvider = ({ children }) => {
//   const [cartItems, setCartItems] = useState(() => {
//     try {
//       const stored = localStorage.getItem("cartItems");
//       return stored ? JSON.parse(stored) : [];
//     } catch {
//       return [];
//     }
//   });

//   useEffect(() => {
//     localStorage.setItem("cartItems", JSON.stringify(cartItems));
//   }, [cartItems]);

//   // ✅ ADD TO CART
//   const addToCart = (product) => {
//     console.log("ADD TO CART CALLED:", product);

//     if (!product) return;

//     const productId = product._id || product.id;
//     if (!productId) {
//       console.error("Product ID missing", product);
//       return;
//     }

//     setCartItems((prev) => {
//       const exists = prev.find((item) => item._id === productId);

//       if (exists) {
//         return prev.map((item) =>
//           item._id === productId
//             ? { ...item, qty: item.qty + 1 }
//             : item
//         );
//       }

//       return [...prev, { ...product, _id: productId, qty: 1 }];
//     });
//   };

//   // ✅ REMOVE
//   const removeFromCart = (id) => {
//     setCartItems((prev) => prev.filter((item) => item._id !== id));
//   };

//   // ✅ TOTAL
//   const cartTotal = cartItems.reduce(
//     (sum, item) => sum + (item.price || 0) * item.qty,
//     0
//   );

//   return (
//     <CartContext.Provider
//       value={{
//         cartItems,
//         addToCart,
//         removeFromCart,
//         cartTotal,
//       }}
//     >
//       {children}
//     </CartContext.Provider>
//   );
// };

// export const useCart = () => {
//   const ctx = useContext(CartContext);
//   if (!ctx) {
//     throw new Error("useCart must be used inside CartProvider");
//   }
//   return ctx;
// };

import React, { createContext, useContext, useState, useMemo } from "react";

const CartContext = createContext(null);

// ---------------- PROVIDER ----------------
export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  // ---------------- ADD TO CART ----------------
  const addToCart = (product, qty = 1) => {
    setCartItems((prev) => {
      const existing = prev.find(
        (item) => item._id === product._id
      );

      if (existing) {
        return prev.map((item) =>
          item._id === product._id
            ? { ...item, quantity: item.quantity + qty }
            : item
        );
      }

      return [
        ...prev,
        {
          ...product,
          quantity: qty,
        },
      ];
    });
  };

  // ---------------- REMOVE ----------------
  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item._id !== id));
  };

  // ---------------- UPDATE QTY ----------------
  const updateQty = (id, qty) => {
    if (qty <= 0) return;
    setCartItems((prev) =>
      prev.map((item) =>
        item._id === id ? { ...item, quantity: qty } : item
      )
    );
  };

  // ---------------- CLEAR CART (FIXED) ----------------
  const clearCart = () => {
    setCartItems([]);
  };

  // ---------------- TOTAL ----------------
  const cartTotal = useMemo(() => {
    return cartItems.reduce(
      (sum, item) =>
        sum + (Number(item.price) || 0) * (item.quantity || 1),
      0
    );
  }, [cartItems]);

  const totalItems = useMemo(() => {
    return cartItems.reduce(
      (sum, item) => sum + (item.quantity || 1),
      0
    );
  }, [cartItems]);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQty,
        clearCart,      // ✅ NOW DEFINED
        cartTotal,
        totalItems,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

// ---------------- HOOK ----------------
export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }
  return context;
}
