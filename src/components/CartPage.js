// // frontend/src/components/CartPage.js

// import React from "react";
// import { useNavigate } from "react-router-dom";
// import { useCart } from "./UI/CartContext";

// export default function CartPage() {
//   const navigate = useNavigate();
//   const {
//     items,
//     totalItems,
//     totalAmount,
//     removeFromCart,
//     updateQty,
//     clearCart,
//   } = useCart();

//   return (
//     <div
//       style={{
//         maxWidth: 900,
//         margin: "30px auto",
//         padding: "0 16px 40px",
//         fontFamily: "system-ui, sans-serif",
//       }}
//     >
//       <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 10 }}>
//         Your Cart
//       </h1>

//       <p style={{ color: "#6b7280", marginTop: 0, marginBottom: 20 }}>
//         {totalItems === 0
//           ? "Your cart is empty. Start adding some beautiful products!"
//           : `You have ${totalItems} item${totalItems > 1 ? "s" : ""} in your cart.`}
//       </p>

//       {/* EMPTY CART MESSAGE */}
//       {items.length === 0 && (
//         <div
//           style={{
//             background: "#f9fafb",
//             borderRadius: 12,
//             padding: 24,
//             textAlign: "center",
//             color: "#6b7280",
//           }}
//         >
//           Looks like you haven't added anything yet.
//         </div>
//       )}

//       {/* CART ITEMS */}
//       {items.length > 0 && (
//         <>
//           <div
//             style={{
//               borderRadius: 12,
//               background: "white",
//               boxShadow: "0 8px 20px rgba(15,23,42,0.06)",
//               overflow: "hidden",
//               marginBottom: 18,
//             }}
//           >
//             {items.map((item) => (
//               <div
//                 key={item._id}
//                 style={{
//                   display: "flex",
//                   alignItems: "center",
//                   gap: 12,
//                   padding: "12px 14px",
//                   borderBottom: "1px solid #f3f4f6",
//                 }}
//               >
//                 <div
//                   style={{
//                     width: 64,
//                     height: 64,
//                     borderRadius: 10,
//                     backgroundImage: `url(${
//                       item.imageUrl ||
//                       "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=300&q=60"
//                     })`,
//                     backgroundSize: "cover",
//                     backgroundPosition: "center",
//                     flexShrink: 0,
//                   }}
//                 />

//                 <div style={{ flex: 1, minWidth: 0 }}>
//                   <div
//                     style={{
//                       fontWeight: 600,
//                       fontSize: 14,
//                       whiteSpace: "nowrap",
//                       overflow: "hidden",
//                       textOverflow: "ellipsis",
//                     }}
//                   >
//                     {item.name}
//                   </div>

//                   <div style={{ fontSize: 12, color: "#6b7280", marginTop: 3 }}>
//                     ₹{item.price} per item
//                   </div>
//                 </div>

//                 <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
//                   <input
//                     type="number"
//                     min={1}
//                     value={item.quantity}
//                     onChange={(e) =>
//                       updateQty(item._id, Number(e.target.value) || 1)
//                     }
//                     style={{
//                       width: 56,
//                       padding: 4,
//                       borderRadius: 6,
//                       border: "1px solid #d1d5db",
//                       textAlign: "center",
//                       fontSize: 13,
//                     }}
//                   />
//                 </div>

//                 <div style={{ width: 80, textAlign: "right", fontWeight: 600 }}>
//                   ₹{item.quantity * (item.price || 0)}
//                 </div>

//                 <button
//                   onClick={() => removeFromCart(item._id)}
//                   style={{
//                     marginLeft: 8,
//                     padding: "4px 10px",
//                     borderRadius: 999,
//                     border: "1px solid #fecaca",
//                     background: "#fee2e2",
//                     color: "#b91c1c",
//                     cursor: "pointer",
//                     fontSize: 12,
//                     fontWeight: 600,
//                   }}
//                 >
//                   Remove
//                 </button>
//               </div>
//             ))}
//           </div>

//           {/* FOOTER SECTION: CLEAR CART + TOTAL + CHECKOUT */}
//           <div
//             style={{
//               display: "flex",
//               justifyContent: "space-between",
//               alignItems: "center",
//               flexWrap: "wrap",
//               gap: 10,
//             }}
//           >
//             <button
//               onClick={clearCart}
//               style={{
//                 padding: "8px 14px",
//                 borderRadius: 999,
//                 border: "1px solid #e5e7eb",
//                 background: "white",
//                 cursor: "pointer",
//                 fontSize: 13,
//               }}
//             >
//               Clear Cart
//             </button>

//             <div style={{ textAlign: "right" }}>
//               <div
//                 style={{
//                   fontSize: 14,
//                   color: "#6b7280",
//                   marginBottom: 4,
//                 }}
//               >
//                 Total payable
//               </div>

//               <div
//                 style={{
//                   fontSize: 20,
//                   fontWeight: 800,
//                   color: "#111827",
//                 }}
//               >
//                 ₹{totalAmount}
//               </div>

//               {/* ✅ PROCEED TO CHECKOUT BUTTON FIXED */}
//               <button
//                 onClick={() => {
//                   console.log("Proceed to Checkout clicked");
//                   navigate("/checkout");
//                 }}
//                 style={{
//                   marginTop: 6,
//                   padding: "8px 18px",
//                   borderRadius: 999,
//                   border: "none",
//                   background: "#1d3557",
//                   color: "white",
//                   fontWeight: 700,
//                   cursor: "pointer",
//                   fontSize: 14,
//                 }}
//               >
//                 Proceed to Checkout
//               </button>
//             </div>
//           </div>
//         </>
//       )}
//     </div>
//   );
// }





// import { useCart } from "../hooks/CartContext";

// const CartPage = () => {
//   const { cartItems, removeFromCart, cartTotal } = useCart();

//   return (
//     <div>
//       <h2>Cart</h2>

//       {cartItems.length === 0 && <p>Cart is empty</p>}

//       {cartItems.map((item) => (
//         <div key={item._id}>
//           <h4>{item.name}</h4>
//           <p>Qty: {item.qty}</p>
//           <p>₹{item.price}</p>
//           <button onClick={() => removeFromCart(item._id)}>Remove</button>
//         </div>
//       ))}

//       <h3>Total: ₹{cartTotal}</h3>
//     </div>
//   );
// };

// export default CartPage;
// import { createContext, useContext, useEffect, useState } from "react";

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


// import { useCart } from "../hooks/CartContext";

// const CartPage = () => {
//   const { cartItems, removeFromCart, cartTotal } = useCart();

//   return (
//     <div style={{ maxWidth: 800, margin: "20px auto" }}>
//       <h2>My Cart</h2>

//       {cartItems.length === 0 && <p>Cart is empty</p>}

//       {cartItems.map((item) => (
//         <div
//           key={item._id}
//           style={{
//             display: "flex",
//             justifyContent: "space-between",
//             marginBottom: 10,
//             padding: 10,
//             border: "1px solid #ddd",
//           }}
//         >
//           <div>
//             <strong>{item.name}</strong>
//             <p>Qty: {item.qty}</p>
//             <p>₹{item.price}</p>
//           </div>

//           <button onClick={() => removeFromCart(item._id)}>
//             Remove
//           </button>
//         </div>
//       ))}

//       <h3>Total: ₹{cartTotal}</h3>
//     </div>
//   );
// };

// export default CartPage;   // ✅ THIS LINE IS MUST


// import React from "react";
// import { useNavigate } from "react-router-dom";
// // import { useCart } from "../hooks/CartContext";
// import { useCart } from "../../hooks/CartContext";
// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useCart } from "../../hooks/CartContext";



// const CartPage = () => {
//   const { cartItems, removeFromCart, cartTotal } = useCart();
//   const navigate = useNavigate();

//   if (cartItems.length === 0) {
//     return (
//       <div style={{ padding: 30, textAlign: "center" }}>
//         <h2>Your Cart is Empty</h2>
//         <button
//           onClick={() => navigate("/products")}
//           style={{
//             marginTop: 12,
//             padding: "10px 16px",
//             borderRadius: 8,
//             border: "none",
//             background: "#1d3557",
//             color: "white",
//             cursor: "pointer",
//           }}
//         >
//           Go to Products
//         </button>
//       </div>
//     );
//   }

//   return (
//     <div style={{ maxWidth: 800, margin: "30px auto", padding: 16 }}>
//       <h2>My Cart</h2>

//       {cartItems.map((item) => (
//         <div
//           key={item._id}
//           style={{
//             display: "flex",
//             justifyContent: "space-between",
//             alignItems: "center",
//             marginBottom: 12,
//             padding: 12,
//             border: "1px solid #e5e7eb",
//             borderRadius: 8,
//           }}
//         >
//           <div>
//             <strong>{item.name}</strong>
//             <p style={{ margin: "4px 0" }}>Qty: {item.qty}</p>
//             <p style={{ margin: 0 }}>₹{item.price}</p>
//           </div>

//           <button
//             onClick={() => removeFromCart(item._id)}
//             style={{
//               padding: "6px 12px",
//               borderRadius: 6,
//               border: "none",
//               background: "#fee2e2",
//               color: "#b91c1c",
//               cursor: "pointer",
//               fontWeight: 600,
//             }}
//           >
//             Remove
//           </button>
//         </div>
//       ))}

//       {/* TOTAL + CHECKOUT */}
//       <div
//         style={{
//           marginTop: 20,
//           paddingTop: 12,
//           borderTop: "1px solid #e5e7eb",
//           display: "flex",
//           justifyContent: "space-between",
//           alignItems: "center",
//         }}
//       >
//         <h3>Total: ₹{cartTotal}</h3>

//         <button
//           onClick={() => navigate("/checkout")}
//           style={{
//             padding: "12px 20px",
//             borderRadius: 999,
//             border: "none",
//             background: "#1d3557",
//             color: "white",
//             fontWeight: 700,
//             cursor: "pointer",
//             fontSize: 15,
//           }}
//         >
//           Proceed to Checkout
//         </button>
//       </div>
//     </div>
//   );
// };

// export default CartPage;

import React from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../hooks/CartContext";

const CartPage = () => {
  const { cartItems, removeFromCart, cartTotal } = useCart();
  const navigate = useNavigate();

  if (!cartItems || cartItems.length === 0) {
    return (
      <div style={{ padding: 30, textAlign: "center" }}>
        <h2>Your Cart is Empty</h2>
        <button
          onClick={() => navigate("/products")}
          style={{
            marginTop: 12,
            padding: "10px 16px",
            borderRadius: 8,
            border: "none",
            background: "#1d3557",
            color: "white",
            cursor: "pointer",
          }}
        >
          Go to Products
        </button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 800, margin: "30px auto", padding: 16 }}>
      <h2>My Cart</h2>

      {cartItems.map((item) => (
        <div
          key={item._id}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 12,
            padding: 12,
            border: "1px solid #e5e7eb",
            borderRadius: 8,
          }}
        >
          <div>
            <strong>{item.name}</strong>
            <p style={{ margin: "4px 0" }}>Qty: {item.qty}</p>
            <p style={{ margin: 0 }}>₹{item.price}</p>
          </div>

          <button
            onClick={() => removeFromCart(item._id)}
            style={{
              padding: "6px 12px",
              borderRadius: 6,
              border: "none",
              background: "#fee2e2",
              color: "#b91c1c",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            Remove
          </button>
        </div>
      ))}

      {/* TOTAL + CHECKOUT */}
      <div
        style={{
          marginTop: 20,
          paddingTop: 12,
          borderTop: "1px solid #e5e7eb",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h3>Total: ₹{cartTotal}</h3>

        <button
          onClick={() => navigate("/checkout")}
          style={{
            padding: "12px 20px",
            borderRadius: 999,
            border: "none",
            background: "#1d3557",
            color: "white",
            fontWeight: 700,
            cursor: "pointer",
            fontSize: 15,
          }}
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default CartPage;

