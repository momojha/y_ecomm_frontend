import React, { useState } from "react";
import { useCart } from "../hooks/CartContext";

export default function Checkout() {
  const { cartItems, clearCart } = useCart();

  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);

  /* ================= TOTAL ================= */
  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.price * (item.qty || 1),
    0
  );

  /* ================= PLACE ORDER ================= */
  const placeOrder = async () => {
    if (!address.trim()) {
      alert("❌ Please enter delivery address");
      return;
    }

    if (cartItems.length === 0) {
      alert("❌ Cart is empty");
      return;
    }

    const userId = localStorage.getItem("userId");

    if (!userId) {
      alert("❌ Please login first");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user: userId,
          items: cartItems.map((item) => ({
            productId: item._id,
            name: item.name,
            price: item.price,
            qty: item.qty || 1,
            imageUrl: item.imageUrl,
          })),
          totalAmount,
          address,
        }),
      });

      if (!res.ok) throw new Error("Order failed");

      alert("✅ Order placed successfully");

      clearCart(); // 🔥 clear cart
      window.location.href = "/"; // redirect home
    } catch (err) {
      alert("❌ Failed to place order");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={container}>
      <h2>🧾 Checkout</h2>

      {/* CART ITEMS */}
      <div>
        {cartItems.map((item) => (
          <div key={item._id} style={itemRow}>
            <img
              src={
                item.imageUrl?.startsWith("http")
                  ? item.imageUrl
                  : `http://localhost:5000${item.imageUrl}`
              }
              alt={item.name}
              style={img}
            />

            <div>
              <h4>{item.name}</h4>
              <p>
                ₹{item.price} × {item.qty || 1}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* ADDRESS */}
      <textarea
        placeholder="Enter delivery address"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        style={textarea}
      />

      {/* TOTAL */}
      <h3>Total: ₹{totalAmount}</h3>

      {/* PLACE ORDER */}
      <button
        onClick={placeOrder}
        disabled={loading}
        style={btn}
      >
        {loading ? "Placing Order..." : "Place Order"}
      </button>
    </div>
  );
}

/* ================= STYLES ================= */

const container = {
  maxWidth: 600,
  margin: "40px auto",
  padding: 20,
  background: "#fff",
  borderRadius: 12,
  boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
};

const itemRow = {
  display: "flex",
  gap: 12,
  alignItems: "center",
  marginBottom: 12,
};

const img = {
  width: 80,
  height: 80,
  objectFit: "cover",
  borderRadius: 8,
};

const textarea = {
  width: "100%",
  height: 80,
  marginTop: 16,
  padding: 10,
  borderRadius: 8,
  border: "1px solid #d1d5db",
};

const btn = {
  marginTop: 16,
  width: "100%",
  padding: 12,
  borderRadius: 10,
  background: "#16a34a",
  color: "#fff",
  border: "none",
  fontWeight: 700,
  cursor: "pointer",
};
