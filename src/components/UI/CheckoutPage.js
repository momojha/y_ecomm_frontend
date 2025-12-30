import React, { useState } from "react";
import { useCart } from "../../hooks/CartContext";
import { apiFetch } from "../../utils/api";
import "./CheckoutPage.css";

export default function CheckoutPage() {
  const { cartItems, cartTotal, clearCart } = useCart();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
  });

  const [loading, setLoading] = useState(false);
  const token = localStorage.getItem("token");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const placeOrder = async () => {
    if (!token) {
      alert("Please login first");
      return;
    }

    if (
      !form.name ||
      !form.phone ||
      !form.address ||
      !form.city ||
      !form.pincode
    ) {
      alert("Please fill all address details");
      return;
    }

    setLoading(true);
    try {
      await apiFetch(
        "/orders/checkout",
        {
          method: "POST",
          body: JSON.stringify({
            items: cartItems,
            address: form,
            totalAmount: cartTotal,
            paymentMethod: "COD",
          }),
        },
        token
      );

      alert("✅ Order placed successfully");
      clearCart();
      window.location.href = "/my-orders";
    } catch (err) {
      alert("❌ Order failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="checkout-wrapper">
      <h2 className="checkout-title">Checkout</h2>

      <div className="checkout-grid">
        {/* LEFT – ADDRESS */}
        <div className="checkout-card">
          <h3>📍 Delivery Address</h3>

          <input
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
          />

          <input
            name="phone"
            placeholder="Mobile Number"
            value={form.phone}
            onChange={handleChange}
          />

          <textarea
            name="address"
            placeholder="Full Address"
            rows="3"
            value={form.address}
            onChange={handleChange}
          />

          <div className="row">
            <input
              name="city"
              placeholder="City"
              value={form.city}
              onChange={handleChange}
            />
            <input
              name="pincode"
              placeholder="Pincode"
              value={form.pincode}
              onChange={handleChange}
            />
          </div>

          <div className="cod-box">
            💵 <b>Cash on Delivery</b> available
          </div>
        </div>

        {/* RIGHT – ORDER SUMMARY */}
        <div className="checkout-card">
          <h3>🛒 Order Summary</h3>

          {cartItems.map((item) => (
            <div key={item._id} className="summary-item">
              <span>
                {item.name} × {item.qty}
              </span>
              <b>₹{item.price * item.qty}</b>
            </div>
          ))}

          <hr />

          <div className="summary-total">
            <span>Total</span>
            <span>₹{cartTotal}</span>
          </div>

          <button
            className="place-btn"
            onClick={placeOrder}
            disabled={loading}
          >
            {loading ? "Placing Order..." : "Place Order"}
          </button>
        </div>
      </div>
    </div>
  );
}
