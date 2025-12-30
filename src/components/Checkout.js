// // frontend/src/components/Checkout.jsx
// import React, { useEffect, useMemo, useState } from 'react';
// import { useNavigate } from 'react-router-dom';

// /**
//  * Checkout.jsx (demo)
//  * - Reads cart from localStorage (key: 'cart')
//  * - Simple shipping form + client-side validation
//  * - Calculates totals (tax + shipping)
//  * - Simulates placing an order and stores order in localStorage ('orders_history')
//  */

// function currencyFormat(n, cur = 'INR') {
//   if (typeof n !== 'number') return n;
//   try {
//     return new Intl.NumberFormat('en-IN', { style: 'currency', currency: cur }).format(n);
//   } catch {
//     return `${cur} ${n}`;
//   }
// }

// const defaultAddress = {
//   name: '',
//   phone: '',
//   addressLine1: '',
//   addressLine2: '',
//   city: '',
//   state: '',
//   pincode: '',
//   country: 'India'
// };

// export default function Checkout() {
//   const nav = useNavigate();
//   const [cart, setCart] = useState([]);
//   const [loadingCart, setLoadingCart] = useState(true);

//   const [address, setAddress] = useState(defaultAddress);
//   const [useSameAddress, setUseSameAddress] = useState(false); // future
//   const [errors, setErrors] = useState({});
//   const [placing, setPlacing] = useState(false);
//   const [message, setMessage] = useState('');

//   useEffect(() => {
//     loadCart();
//     const onUpdate = () => loadCart();
//     window.addEventListener('cartUpdated', onUpdate);
//     return () => window.removeEventListener('cartUpdated', onUpdate);
//   }, []);

//   const loadCart = () => {
//     try {
//       const c = JSON.parse(localStorage.getItem('cart') || '[]');
//       setCart(Array.isArray(c) ? c : []);
//     } catch {
//       setCart([]);
//     } finally {
//       setLoadingCart(false);
//     }
//   };

//   const itemsTotal = useMemo(() => cart.reduce((s, it) => s + (Number(it.price || 0) * Number(it.qty || 0)), 0), [cart]);
//   const tax = +(itemsTotal * 0.05).toFixed(2); // 5% tax demo
//   const shipping = itemsTotal > 0 ? 50 : 0;
//   const orderTotal = +(itemsTotal + tax + shipping).toFixed(2);

//   const updateAddressField = (k, v) => {
//     setAddress(prev => ({ ...prev, [k]: v }));
//     setErrors(prev => ({ ...prev, [k]: undefined }));
//   };

//   const validate = () => {
//     const e = {};
//     if (!address.name || address.name.trim().length < 2) e.name = 'Name is required';
//     if (!address.phone || !/^\d{7,15}$/.test(address.phone.replace(/\s+/g, ''))) e.phone = 'Enter valid phone (digits only)';
//     if (!address.addressLine1 || address.addressLine1.trim().length < 5) e.addressLine1 = 'Enter address';
//     if (!address.city) e.city = 'City is required';
//     if (!address.pincode || !/^\d{4,8}$/.test(address.pincode)) e.pincode = 'Enter valid pincode';
//     if (!address.state) e.state = 'State is required';
//     if (!address.country) e.country = 'Country is required';
//     setErrors(e);
//     return Object.keys(e).length === 0;
//   };

//   const clearCart = () => {
//     localStorage.removeItem('cart');
//     window.dispatchEvent(new Event('cartUpdated'));
//     setCart([]);
//   };

//   const placeOrder = async () => {
//     if (cart.length === 0) {
//       setMessage('Cart is empty — add items before checkout.');
//       return;
//     }
//     if (!validate()) {
//       setMessage('Please fix form errors.');
//       return;
//     }

//     setPlacing(true);
//     setMessage('');
//     try {
//       // simulate API delay
//       await new Promise(r => setTimeout(r, 1000));

//       const order = {
//         id: 'ORD-' + Date.now(),
//         createdAt: new Date().toISOString(),
//         items: cart,
//         address,
//         totals: { itemsTotal, tax, shipping, orderTotal },
//         status: 'placed'
//       };

//       // save order to local storage history
//       try {
//         const hist = JSON.parse(localStorage.getItem('orders_history') || '[]');
//         hist.unshift(order);
//         localStorage.setItem('orders_history', JSON.stringify(hist));
//       } catch (e) {
//         console.warn('orders_history save failed', e);
//       }

//       // clear cart
//       clearCart();
//       setMessage('Order placed successfully. Redirecting...');
//       // small delay to show message
//       setTimeout(() => {
//         nav('/'); // go home or to thank-you page if you create one
//       }, 900);
//     } catch (err) {
//       console.error('placeOrder err', err);
//       setMessage('Failed to place order. Try again.');
//     } finally {
//       setPlacing(false);
//     }
//   };

//   if (loadingCart) return <div style={{ padding: 20 }}>Loading...</div>;

//   return (
//     <div style={{ maxWidth: 980, margin: '20px auto', padding: 12 }}>
//       <h2>Checkout</h2>

//       <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 20 }}>
//         {/* LEFT: Address form */}
//         <div>
//           <div style={{ marginBottom: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
//             <div><strong>Shipping address</strong></div>
//             <div style={{ fontSize: 13, color: '#666' }}>
//               <label style={{ display: 'inline-flex', gap: 6, alignItems: 'center' }}>
//                 <input type="checkbox" checked={useSameAddress} onChange={e => setUseSameAddress(e.target.checked)} /> Use same for billing
//               </label>
//             </div>
//           </div>

//           <div style={{ display: 'grid', gap: 8 }}>
//             <div>
//               <label style={{ display: 'block', fontSize: 13 }}>Full name *</label>
//               <input value={address.name} onChange={e => updateAddressField('name', e.target.value)} style={inputStyle} />
//               {errors.name && <div style={errStyle}>{errors.name}</div>}
//             </div>

//             <div>
//               <label style={{ display: 'block', fontSize: 13 }}>Phone *</label>
//               <input value={address.phone} onChange={e => updateAddressField('phone', e.target.value)} style={inputStyle} />
//               {errors.phone && <div style={errStyle}>{errors.phone}</div>}
//             </div>

//             <div>
//               <label style={{ display: 'block', fontSize: 13 }}>Address line 1 *</label>
//               <input value={address.addressLine1} onChange={e => updateAddressField('addressLine1', e.target.value)} style={inputStyle} />
//               {errors.addressLine1 && <div style={errStyle}>{errors.addressLine1}</div>}
//             </div>

//             <div>
//               <label style={{ display: 'block', fontSize: 13 }}>Address line 2</label>
//               <input value={address.addressLine2} onChange={e => updateAddressField('addressLine2', e.target.value)} style={inputStyle} />
//             </div>

//             <div style={{ display: 'flex', gap: 8 }}>
//               <div style={{ flex: 2 }}>
//                 <label style={{ display: 'block', fontSize: 13 }}>City *</label>
//                 <input value={address.city} onChange={e => updateAddressField('city', e.target.value)} style={inputStyle} />
//                 {errors.city && <div style={errStyle}>{errors.city}</div>}
//               </div>
//               <div style={{ flex: 2 }}>
//                 <label style={{ display: 'block', fontSize: 13 }}>State *</label>
//                 <input value={address.state} onChange={e => updateAddressField('state', e.target.value)} style={inputStyle} />
//                 {errors.state && <div style={errStyle}>{errors.state}</div>}
//               </div>
//             </div>

//             <div style={{ display: 'flex', gap: 8 }}>
//               <div style={{ flex: 1 }}>
//                 <label style={{ display: 'block', fontSize: 13 }}>Pincode *</label>
//                 <input value={address.pincode} onChange={e => updateAddressField('pincode', e.target.value)} style={inputStyle} />
//                 {errors.pincode && <div style={errStyle}>{errors.pincode}</div>}
//               </div>
//               <div style={{ flex: 1 }}>
//                 <label style={{ display: 'block', fontSize: 13 }}>Country *</label>
//                 <input value={address.country} onChange={e => updateAddressField('country', e.target.value)} style={inputStyle} />
//                 {errors.country && <div style={errStyle}>{errors.country}</div>}
//               </div>
//             </div>

//             <div style={{ marginTop: 8 }}>
//               <button onClick={placeOrder} disabled={placing} style={{ padding: '10px 14px', background: '#111', color: '#fff', border: 'none', borderRadius: 6 }}>
//                 {placing ? 'Placing order...' : 'Place order'}
//               </button>
//               <button onClick={() => nav(-1)} style={{ marginLeft: 8, padding: '10px 12px' }}>Cancel</button>
//             </div>

//             {message && <div style={{ marginTop: 12, color: placing ? '#666' : '#007700' }}>{message}</div>}
//           </div>
//         </div>

//         {/* RIGHT: Order summary */}
//         <div style={{ border: '1px solid #eee', borderRadius: 8, padding: 12 }}>
//           <h3 style={{ marginTop: 0 }}>Order summary</h3>

//           {cart.length === 0 ? (
//             <div style={{ padding: 12, color: '#666' }}>No items in cart</div>
//           ) : (
//             <div style={{ display: 'grid', gap: 12 }}>
//               {cart.map((it, i) => (
//                 <div key={it.id + '_' + i} style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
//                   <img src={it.image || 'https://via.placeholder.com/80'} alt={it.title} style={{ width: 72, height: 72, objectFit: 'cover', borderRadius: 6 }} />
//                   <div style={{ flex: 1 }}>
//                     <div style={{ fontWeight: 700 }}>{it.title}</div>
//                     <div style={{ color: '#666', fontSize: 13 }}>{it.age ? `Age: ${it.age}` : ''} {it.color ? ` • ${it.color}` : ''}</div>
//                     <div style={{ fontSize: 13, color: '#444', marginTop: 6 }}>{it.qty} × {currencyFormat(Number(it.price || 0), it.currency || 'INR')}</div>
//                   </div>
//                   <div style={{ fontWeight: 700 }}>{currencyFormat(Number(it.price || 0) * Number(it.qty || 0), it.currency || 'INR')}</div>
//                 </div>
//               ))}

//               <div style={{ borderTop: '1px dashed #eee', paddingTop: 8 }}>
//                 <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
//                   <div>Subtotal</div>
//                   <div>{currencyFormat(itemsTotal)}</div>
//                 </div>
//                 <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
//                   <div>Tax (5%)</div>
//                   <div>{currencyFormat(tax)}</div>
//                 </div>
//                 <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
//                   <div>Shipping</div>
//                   <div>{currencyFormat(shipping)}</div>
//                 </div>

//                 <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, fontWeight: 800, fontSize: 16 }}>
//                   <div>Total</div>
//                   <div>{currencyFormat(orderTotal)}</div>
//                 </div>
//               </div>
//             </div>
//           )}

//           <div style={{ marginTop: 12 }}>
//             <button onClick={() => { if (window.confirm('Clear cart?')) { clearCart(); } }} style={{ padding: '8px 10px', border: '1px solid #ddd' }}>Clear cart</button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// const inputStyle = { width: '100%', padding: 8, borderRadius: 6, border: '1px solid #ddd', boxSizing: 'border-box' };
// const errStyle = { color: 'red', fontSize: 12, marginTop: 6 };
// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useCart } from "../../hooks/CartContext";

// const CheckoutPage = () => {
//   const { cartItems, cartTotal, removeFromCart } = useCart();
//   const navigate = useNavigate();

//   const [address, setAddress] = useState("");
//   const [phone, setPhone] = useState("");
//   const [loading, setLoading] = useState(false);

//   const placeOrder = async () => {
//     if (!address || !phone) {
//       alert("Please enter address and phone number");
//       return;
//     }

//     if (cartItems.length === 0) {
//       alert("Cart is empty");
//       return;
//     }

//     setLoading(true);

//     try {
//       // 🔹 TEMP: simulate API call
//       console.log("ORDER PLACED:", {
//         items: cartItems,
//         total: cartTotal,
//         address,
//         phone,
//         paymentMethod: "COD",
//       });

//       // 🔹 clear cart (simple way)
//       cartItems.forEach((item) => removeFromCart(item._id));

//       alert("Order placed successfully 🎉");
//       navigate("/orders");
//     } catch (err) {
//       console.error(err);
//       alert("Order failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div style={{ maxWidth: 800, margin: "30px auto", padding: 16 }}>
//       <h2>Checkout</h2>

//       {/* CART SUMMARY */}
//       <div
//         style={{
//           background: "#f9fafb",
//           padding: 16,
//           borderRadius: 10,
//           marginBottom: 20,
//         }}
//       >
//         <h3>Order Summary</h3>

//         {cartItems.map((item) => (
//           <div
//             key={item._id}
//             style={{
//               display: "flex",
//               justifyContent: "space-between",
//               marginBottom: 8,
//             }}
//           >
//             <span>
//               {item.name} × {item.qty}
//             </span>
//             <span>₹{item.price * item.qty}</span>
//           </div>
//         ))}

//         <hr />
//         <h3>Total: ₹{cartTotal}</h3>
//       </div>

//       {/* ADDRESS */}
//       <div style={{ marginBottom: 16 }}>
//         <label>Delivery Address</label>
//         <textarea
//           value={address}
//           onChange={(e) => setAddress(e.target.value)}
//           rows={3}
//           style={{
//             width: "100%",
//             padding: 10,
//             borderRadius: 8,
//             border: "1px solid #d1d5db",
//           }}
//         />
//       </div>

//       {/* PHONE */}
//       <div style={{ marginBottom: 16 }}>
//         <label>Phone Number</label>
//         <input
//           value={phone}
//           onChange={(e) => setPhone(e.target.value)}
//           style={{
//             width: "100%",
//             padding: 10,
//             borderRadius: 8,
//             border: "1px solid #d1d5db",
//           }}
//         />
//       </div>

//       {/* PAYMENT */}
//       <div style={{ marginBottom: 20 }}>
//         <label>Payment Method</label>
//         <div
//           style={{
//             padding: 10,
//             borderRadius: 8,
//             background: "#e5e7eb",
//             marginTop: 6,
//           }}
//         >
//           Cash on Delivery (COD)
//         </div>
//       </div>

//       {/* PLACE ORDER */}
//       <button
//         onClick={placeOrder}
//         disabled={loading}
//         style={{
//           padding: "12px 20px",
//           borderRadius: 999,
//           border: "none",
//           background: "#1d3557",
//           color: "white",
//           fontWeight: 700,
//           cursor: "pointer",
//           width: "100%",
//           fontSize: 16,
//         }}
//       >
//         {loading ? "Placing Order..." : "Place Order"}
//       </button>
//     </div>
//   );
// };

// export default CheckoutPage;

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../hooks/CartContext";

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { cartItems, cartTotal } = useCart();

  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  // 🔴 SAFETY: cart empty
  if (!cartItems || cartItems.length === 0) {
    return (
      <div style={{ padding: 30, textAlign: "center" }}>
        <h2>Your cart is empty</h2>
        <button
          onClick={() => navigate("/products")}
          style={{
            marginTop: 10,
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

  const placeOrder = () => {
    if (!address.trim() || !phone.trim()) {
      alert("Please enter delivery address and phone number");
      return;
    }

    setLoading(true);

    // 🔹 Save order locally (backend later)
    const existingOrders =
      JSON.parse(localStorage.getItem("orders")) || [];

    existingOrders.push({
      id: Date.now(),
      items: cartItems,
      total: cartTotal,
      address,
      phone,
      status: "Placed",
      createdAt: new Date().toISOString(),
    });

    localStorage.setItem("orders", JSON.stringify(existingOrders));
    localStorage.removeItem("cartItems");

    alert("Order placed successfully 🎉");
    navigate("/orders");
  };

  return (
    <div style={{ maxWidth: 800, margin: "30px auto", padding: 16 }}>
      <h2>Checkout</h2>

      {/* ORDER SUMMARY */}
      <div
        style={{
          background: "#f9fafb",
          padding: 16,
          borderRadius: 10,
          marginBottom: 20,
        }}
      >
        <h3>Order Summary</h3>

        {cartItems.map((item) => (
          <div
            key={item._id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: 6,
              fontSize: 14,
            }}
          >
            <span>
              {item.name} × {item.qty}
            </span>
            <span>₹{item.price * item.qty}</span>
          </div>
        ))}

        <hr />
        <h3>Total: ₹{cartTotal}</h3>
      </div>

      {/* ADDRESS */}
      <div style={{ marginBottom: 16 }}>
        <label>Delivery Address</label>
        <textarea
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          rows={3}
          style={{
            width: "100%",
            padding: 10,
            borderRadius: 8,
            border: "1px solid #d1d5db",
          }}
        />
      </div>

      {/* PHONE */}
      <div style={{ marginBottom: 16 }}>
        <label>Phone Number</label>
        <input
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          style={{
            width: "100%",
            padding: 10,
            borderRadius: 8,
            border: "1px solid #d1d5db",
          }}
        />
      </div>

      {/* PAYMENT */}
      <div style={{ marginBottom: 20 }}>
        <label>Payment Method</label>
        <div
          style={{
            padding: 10,
            borderRadius: 8,
            background: "#e5e7eb",
            marginTop: 6,
          }}
        >
          Cash on Delivery (COD)
        </div>
      </div>

      {/* PLACE ORDER */}
      <button
        onClick={placeOrder}
        disabled={loading}
        style={{
          padding: "12px 20px",
          borderRadius: 999,
          border: "none",
          background: "#1d3557",
          color: "white",
          fontWeight: 700,
          cursor: "pointer",
          width: "100%",
          fontSize: 16,
        }}
      >
        {loading ? "Placing Order..." : "Place Order"}
      </button>
    </div>
  );
};

export default CheckoutPage;
