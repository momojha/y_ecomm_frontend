// // // // // frontend/src/components/UI/AdminOrdersPage.js
// // // // import React, { useEffect, useState } from "react";
// // // // import { apiFetch } from "../../utils/api";

// // // // export default function AdminOrdersPage() {
// // // //   const [orders, setOrders] = useState([]);
// // // //   const [err, setErr] = useState("");

// // // //   async function load() {
// // // //     setErr("");
// // // //     try {
// // // //       const token = localStorage.getItem("adminToken");
// // // //       const data = await apiFetch("/orders/admin", { method: "GET" }, token);
// // // //       setOrders(data || []);
// // // //     } catch (e) {
// // // //       console.error(e);
// // // //       setErr("Failed to load orders. Check admin token.");
// // // //     }
// // // //   }

// // // //   useEffect(() => { load(); }, []);

// // // //   return (
// // // //     <div style={{ maxWidth: 1100, margin: "20px auto", padding: 16 }}>
// // // //       <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
// // // //         <h2 style={{ margin: 0 }}>All Orders</h2>
// // // //         <button onClick={load} style={{ padding: "8px 12px", borderRadius: 8, cursor: "pointer" }}>Refresh</button>
// // // //       </div>

// // // //       {err && <div style={{ background: "#fee2e2", padding: 8, borderRadius: 8 }}>{err}</div>}

// // // //       <div style={{ display: "grid", gap: 12 }}>
// // // //         {orders.length === 0 && <div style={{ color: "#6b7280" }}>No orders yet.</div>}

// // // //         {orders.map((o) => (
// // // //           <div key={o._id} style={{ background: "white", padding: 12, borderRadius: 10, boxShadow: "0 6px 18px rgba(0,0,0,0.04)" }}>
// // // //             <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
// // // //               <div>
// // // //                 <div style={{ fontWeight: 700 }}>Order #{o._id}</div>
// // // //                 <div style={{ color: "#6b7280", fontSize: 13 }}>{new Date(o.createdAt).toLocaleString()}</div>
// // // //               </div>
// // // //               <div style={{ textAlign: "right" }}>
// // // //                 <div style={{ fontWeight: 700 }}>₹{o.totalAmount}</div>
// // // //                 <div style={{ fontSize: 13, color: "#6b7280" }}>{o.status}</div>
// // // //               </div>
// // // //             </div>

// // // //             <div style={{ fontSize: 13, marginBottom: 6 }}>
// // // //               <strong>Items:</strong> {o.items?.map(it => `${it.name} × ${it.quantity}`).join(", ")}
// // // //             </div>

// // // //             <div style={{ fontSize: 12, color: "#6b7280" }}>
// // // //               <strong>Shipping:</strong> {o.shipping?.name}, {o.shipping?.address}, {o.shipping?.city} - {o.shipping?.pincode}
// // // //             </div>
// // // //           </div>
// // // //         ))}
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // }

// // // import React, { useEffect, useState } from "react";

// // // const STATUS_OPTIONS = ["Placed", "Shipped", "Delivered", "Cancelled"];

// // // const AdminOrdersPage = () => {
// // //   const [orders, setOrders] = useState([]);

// // //   // Load orders
// // //   useEffect(() => {
// // //     const stored = JSON.parse(localStorage.getItem("orders")) || [];
// // //     setOrders(stored);
// // //   }, []);

// // //   // Update status
// // //   const updateStatus = (orderId, newStatus) => {
// // //     const updated = orders.map((order) =>
// // //       order.id === orderId
// // //         ? { ...order, status: newStatus }
// // //         : order
// // //     );

// // //     setOrders(updated);
// // //     localStorage.setItem("orders", JSON.stringify(updated));
// // //   };

// // //   if (orders.length === 0) {
// // //     return (
// // //       <div style={{ padding: 30 }}>
// // //         <h2>Admin Orders</h2>
// // //         <p>No orders found.</p>
// // //       </div>
// // //     );
// // //   }

// // //   return (
// // //     <div style={{ maxWidth: 1000, margin: "30px auto", padding: 16 }}>
// // //       <h2>Admin Orders – Status Update</h2>

// // //       {orders.map((order) => (
// // //         <div
// // //           key={order.id}
// // //           style={{
// // //             background: "white",
// // //             borderRadius: 12,
// // //             padding: 16,
// // //             marginBottom: 20,
// // //             boxShadow: "0 6px 18px rgba(15,23,42,0.06)",
// // //           }}
// // //         >
// // //           {/* HEADER */}
// // //           <div
// // //             style={{
// // //               display: "flex",
// // //               justifyContent: "space-between",
// // //               marginBottom: 10,
// // //             }}
// // //           >
// // //             <div>
// // //               <strong>Order ID:</strong> #{order.id}
// // //             </div>

// // //             <select
// // //               value={order.status}
// // //               onChange={(e) =>
// // //                 updateStatus(order.id, e.target.value)
// // //               }
// // //               style={{
// // //                 padding: 6,
// // //                 borderRadius: 6,
// // //                 fontWeight: 600,
// // //               }}
// // //             >
// // //               {STATUS_OPTIONS.map((s) => (
// // //                 <option key={s} value={s}>
// // //                   {s}
// // //                 </option>
// // //               ))}
// // //             </select>
// // //           </div>

// // //           {/* ITEMS */}
// // //           <div style={{ marginBottom: 10 }}>
// // //             {order.items.map((item, i) => (
// // //               <div
// // //                 key={i}
// // //                 style={{
// // //                   display: "flex",
// // //                   justifyContent: "space-between",
// // //                   fontSize: 14,
// // //                 }}
// // //               >
// // //                 <span>
// // //                   {item.name} × {item.quantity || item.qty}
// // //                 </span>
// // //                 <span>
// // //                   ₹
// // //                   {(item.price || 0) *
// // //                     (item.quantity || item.qty || 1)}
// // //                 </span>
// // //               </div>
// // //             ))}
// // //           </div>

// // //           <hr />

// // //           {/* FOOTER */}
// // //           <div
// // //             style={{
// // //               display: "flex",
// // //               justifyContent: "space-between",
// // //               fontWeight: 700,
// // //             }}
// // //           >
// // //             <div>
// // //               Status:{" "}
// // //               <span
// // //                 style={{
// // //                   color:
// // //                     order.status === "Delivered"
// // //                       ? "#059669"
// // //                       : order.status === "Cancelled"
// // //                       ? "#b91c1c"
// // //                       : "#1d4ed8",
// // //                 }}
// // //               >
// // //                 {order.status}
// // //               </span>
// // //             </div>

// // //             <div>Total: ₹{order.totalAmount || order.total}</div>
// // //           </div>

// // //           {/* SHIPPING */}
// // //           {order.shipping && (
// // //             <div
// // //               style={{
// // //                 marginTop: 8,
// // //                 fontSize: 13,
// // //                 color: "#6b7280",
// // //               }}
// // //             >
// // //               <strong>Ship to:</strong>{" "}
// // //               {order.shipping.name}, {order.shipping.address},{" "}
// // //               {order.shipping.city} – {order.shipping.pincode}
// // //             </div>
// // //           )}
// // //         </div>
// // //       ))}
// // //     </div>
// // //   );
// // // };

// // // export default AdminOrdersPage;

// // import React, { useEffect, useState } from "react";
// // import { apiFetch } from "../../utils/api";

// // export default function AdminOrdersPage() {
// //   const [orders, setOrders] = useState([]);
// //   const adminToken = localStorage.getItem("adminToken");

// //   useEffect(() => {
// //     async function load() {
// //       try {
// //         const res = await apiFetch(
// //           "/admin/orders",
// //           { method: "GET" },
// //           adminToken
// //         );
// //         setOrders(res || []);
// //       } catch (err) {
// //         console.error("Failed to load admin orders", err);
// //       }
// //     }
// //     load();
// //   }, [adminToken]);

// //   const approveCancel = async (orderId) => {
// //     try {
// //       await apiFetch(
// //         `/admin/orders/${orderId}/approve-cancel`,
// //         { method: "PUT" },
// //         adminToken
// //       );
// //       alert("Order cancelled successfully");
// //       window.location.reload();
// //     } catch (err) {
// //       alert("Failed to approve cancel");
// //     }
// //   };

// //   return (
// //     <div style={{ maxWidth: 1000, margin: "30px auto", padding: 16 }}>
// //       <h2>Admin Orders</h2>

// //       <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
// //         {orders.map((order) => (
// //           <div
// //             key={order._id}
// //             style={{
// //               background: "white",
// //               padding: 16,
// //               borderRadius: 10,
// //               boxShadow: "0 6px 18px rgba(15,23,42,0.06)",
// //               border: "1px solid #e5e7eb",
// //             }}
// //           >
// //             <div style={{ display: "flex", justifyContent: "space-between" }}>
// //               <div>
// //                 <strong>Order #{order._id}</strong>
// //                 <div style={{ fontSize: 12, color: "#6b7280" }}>
// //                   {new Date(order.createdAt).toLocaleString()}
// //                 </div>
// //               </div>

// //               <div style={{ textAlign: "right" }}>
// //                 <div style={{ fontWeight: 700 }}>₹{order.totalAmount}</div>
// //                 <div style={{ fontSize: 12 }}>{order.status}</div>
// //               </div>
// //             </div>

// //             <div style={{ marginTop: 8, fontSize: 13 }}>
// //               <strong>User:</strong> {order.shipping?.name}
// //             </div>

// //             <div style={{ marginTop: 6, fontSize: 12 }}>
// //               <strong>Payment:</strong> {order.paymentMethod}
// //             </div>

// //             {/* APPROVE CANCEL */}
// //             {order.status === "Cancel Requested" && (
// //               <button
// //                 onClick={() => approveCancel(order._id)}
// //                 style={{
// //                   marginTop: 10,
// //                   padding: "6px 14px",
// //                   borderRadius: 6,
// //                   border: "none",
// //                   background: "#dc2626",
// //                   color: "white",
// //                   cursor: "pointer",
// //                   fontWeight: 700,
// //                 }}
// //               >
// //                 Approve Cancel
// //               </button>
// //             )}
// //           </div>
// //         ))}
// //       </div>
// //     </div>
// //   );
// // }

// import React, { useEffect, useState } from "react";
// import { apiFetch } from "../../utils/api";

// export default function AdminOrdersPage() {
//   const [orders, setOrders] = useState([]);
//   const adminToken = localStorage.getItem("adminToken");

//   useEffect(() => {
//     loadOrders();
//     // eslint-disable-next-line
//   }, []);

//   const loadOrders = async () => {
//     try {
//       const res = await apiFetch(
//         "/admin/orders",
//         { method: "GET" },
//         adminToken
//       );
//       setOrders(res || []);
//     } catch (err) {
//       console.error("Failed to load admin orders", err);
//       setOrders([]);
//     }
//   };

//   const approveCancel = async (orderId) => {
//     try {
//       await apiFetch(
//         `/admin/orders/${orderId}/approve-cancel`,
//         { method: "PUT" },
//         adminToken
//       );
//       alert("Cancel approved successfully");
//       loadOrders(); // reload list
//     } catch (err) {
//       console.error("Approve cancel failed", err);
//       alert("Failed to approve cancel");
//     }
//   };

//   return (
//     <div style={{ maxWidth: 1000, margin: "30px auto", padding: 16 }}>
//       <h2>Admin Orders</h2>

//       {orders.length === 0 && (
//         <p style={{ color: "#6b7280" }}>No orders found.</p>
//       )}

//       <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
//         {orders.map((order) => (
//           <div
//             key={order._id}
//             style={{
//               background: "white",
//               padding: 16,
//               borderRadius: 10,
//               border: "1px solid #e5e7eb",
//               boxShadow: "0 6px 18px rgba(15,23,42,0.06)",
//             }}
//           >
//             <div style={{ display: "flex", justifyContent: "space-between" }}>
//               <div>
//                 <strong>Order #{order._id}</strong>
//                 <div style={{ fontSize: 12, color: "#6b7280" }}>
//                   {new Date(order.createdAt).toLocaleString()}
//                 </div>
//               </div>

//               <div style={{ textAlign: "right" }}>
//                 <div style={{ fontWeight: 700 }}>₹{order.totalAmount}</div>
//                 <div
//                   style={{
//                     fontSize: 13,
//                     fontWeight: 600,
//                     color:
//                       order.status === "Cancel Requested"
//                         ? "#d97706"
//                         : order.status === "Cancelled" ||
//                           order.status === "Refunded"
//                         ? "#dc2626"
//                         : "#16a34a",
//                   }}
//                 >
//                   {order.status}
//                 </div>
//               </div>
//             </div>

//             <div style={{ marginTop: 8, fontSize: 13 }}>
//               <strong>User:</strong> {order.shipping?.name}
//             </div>

//             <div style={{ marginTop: 6, fontSize: 12 }}>
//               <strong>Payment:</strong> {order.paymentMethod}
//             </div>

//             {/* ✅ APPROVE CANCEL BUTTON (FIXED) */}
//             {order.status === "Cancel Requested" && (
//               <button
//                 onClick={() => approveCancel(order._id)}
//                 style={{
//                   marginTop: 12,
//                   padding: "8px 16px",
//                   borderRadius: 6,
//                   border: "none",
//                   background: "#dc2626",
//                   color: "white",
//                   cursor: "pointer",
//                   fontWeight: 700,
//                 }}
//               >
//                 Approve Cancel
//               </button>
//             )}
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }
import React, { useEffect, useState } from "react";
import { apiFetch } from "../../utils/api";

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    async function load() {
      const data = await apiFetch("/orders");
      setOrders(data || []);
    }
    load();
  }, []);

  return (
    <div style={{ maxWidth: 1000, margin: "30px auto" }}>
      <h2>Admin Orders</h2>

      {orders.map((order) => (
        <div
          key={order._id}
          style={{
            padding: 14,
            marginBottom: 12,
            border: "1px solid #e5e7eb",
            borderRadius: 10,
          }}
        >
          <b>Order #{order._id}</b>
          <div>Status: {order.status}</div>

          {order.status === "Return Requested" && (
            <button
              onClick={async () => {
                await apiFetch(
                  `/admin/orders/${order._id}/approve-return`,
                  { method: "PUT" }
                );
                alert("Return approved");
                window.location.reload();
              }}
            >
              ✅ Approve Return
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
