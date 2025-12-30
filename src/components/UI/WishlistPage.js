import React, { useEffect, useState } from "react";
import { apiFetch } from "../../utils/api";
import { useCart } from "../../hooks/CartContext";

export default function WishlistPage() {
  const [wishlist, setWishlist] = useState([]);
  const { addToCart } = useCart();

  // LOAD WISHLIST
  useEffect(() => {
    async function loadWishlist() {
      try {
        const token = localStorage.getItem("token");
        const data = await apiFetch("/wishlist", {}, token);
        setWishlist(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Failed to load wishlist", err);
        setWishlist([]);
      }
    }
    loadWishlist();
  }, []);

  // MOVE TO CART
  const moveToCart = async (item) => {
    addToCart(item);
    await removeFromWishlist(item._id);
  };

  // REMOVE FROM WISHLIST
  const removeFromWishlist = async (id) => {
    try {
      const token = localStorage.getItem("token");
      await apiFetch(`/wishlist/${id}`, { method: "DELETE" }, token);

      setWishlist((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      console.error("Failed to remove from wishlist", err);
      alert("Failed to remove item");
    }
  };

  return (
    <div style={{ maxWidth: 900, margin: "30px auto", padding: 16 }}>
      <h2>❤️ My Wishlist</h2>

      {wishlist.length === 0 && (
        <p style={{ color: "#6b7280" }}>No items in wishlist.</p>
      )}

      {wishlist.map((item) => (
        <div
          key={item._id}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: 14,
            marginBottom: 10,
            borderRadius: 10,
            background: "#fff",
            boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
          }}
        >
          {/* LEFT */}
          <div>
            <b>{item.name}</b>
            <div style={{ fontSize: 13, color: "#6b7280" }}>
              ₹{item.price}
            </div>
          </div>

          {/* RIGHT ACTIONS */}
          <div style={{ display: "flex", gap: 8 }}>
            <button
              onClick={() => moveToCart(item)}
              style={btnPrimary}
            >
              Move to Cart
            </button>

            <button
              onClick={() => removeFromWishlist(item._id)}
              style={btnDanger}
            >
              Remove
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

const btnPrimary = {
  padding: "6px 14px",
  borderRadius: 8,
  background: "#1d3557",
  color: "white",
  border: "none",
  cursor: "pointer",
};

const btnDanger = {
  padding: "6px 14px",
  borderRadius: 8,
  background: "#fee2e2",
  color: "#b91c1c",
  border: "1px solid #fecaca",
  cursor: "pointer",
};
