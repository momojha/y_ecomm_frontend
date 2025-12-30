import React, { useEffect, useState } from "react";
import apiFetch from "../../utils/api";

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // 🔄 Load all orders (ADMIN)
  const loadOrders = async () => {
    try {
      const data = await apiFetch("/admin/orders");
      setOrders(data || []);
    } catch (err) {
      setError("Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  // 🔁 Update order status
  const updateStatus = async (id, status) => {
    try {
      await apiFetch(`/admin/orders/${id}/status`, {
        method: "PUT",
        body: JSON.stringify({ status }),
      });
      loadOrders(); // refresh list
    } catch (err) {
      alert("Status update failed");
    }
  };

  if (loading) return <p>Loading orders...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div style={{ padding: 20 }}>
      <h2>🧾 Admin Orders</h2>

      {orders.length === 0 ? (
        <p>No orders found</p>
      ) : (
        orders.map((o) => (
          <div key={o._id} style={card}>
            <p><b>Order ID:</b> {o._id}</p>
            <p><b>Total:</b> ₹{o.totalAmount}</p>
            <p><b>Payment:</b> {o.paymentMethod}</p>
            <p>
              <b>Status:</b>{" "}
              <span style={{ color: "green" }}>{o.status}</span>
            </p>

            <select
              value={o.status}
              onChange={(e) => updateStatus(o._id, e.target.value)}
            >
              <option value="Placed">Placed</option>
              <option value="Shipped">Shipped</option>
              <option value="Delivered">Delivered</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>
        ))
      )}
    </div>
  );
}

const card = {
  border: "1px solid #ddd",
  padding: 12,
  marginBottom: 12,
  borderRadius: 6,
};
