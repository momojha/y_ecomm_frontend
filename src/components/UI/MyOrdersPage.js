// // // // // frontend/src/components/UI/MyOrdersPage.js
// // // // import React, { useEffect, useState } from "react";
// // // // import { apiFetch } from "../../utils/api";

// // // // export default function MyOrdersPage() {
// // // //   const [orders, setOrders] = useState([]);

// // // //   useEffect(() => {
// // // //     async function load() {
// // // //       const token = localStorage.getItem("token");
// // // //       if (token) {
// // // //         try {
// // // //           const res = await apiFetch("/orders/my", { method: "GET" }, token);
// // // //           setOrders(res || []);
// // // //           return;
// // // //         } catch (err) {
// // // //           console.warn("Server orders fetch failed, falling back to localStorage", err);
// // // //         }
// // // //       }
// // // //       // fallback
// // // //       try {
// // // //         const raw = localStorage.getItem("orders");
// // // //         setOrders(raw ? JSON.parse(raw) : []);
// // // //       } catch {
// // // //         setOrders([]);
// // // //       }
// // // //     }
// // // //     load();
// // // //   }, []);

// // // //   return (
// // // //     <div style={{ maxWidth: 900, margin: "26px auto", padding: "0 16px 40px" }}>
// // // //       <h1>My Orders</h1>
// // // //       <p style={{ color: "#6b7280" }}>Your recent orders.</p>

// // // //       {orders.length === 0 && (
// // // //         <div style={{ marginTop: 16, padding: 20, borderRadius: 12, background: "#f9fafb", textAlign: "center", color: "#6b7280" }}>
// // // //           No orders yet.
// // // //         </div>
// // // //       )}

// // // //       <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 12 }}>
// // // //         {orders.map((order) => (
// // // //           <div key={order._id || order.id} style={{ background: "white", borderRadius: 12, padding: 14, boxShadow: "0 6px 18px rgba(15,23,42,0.06)", border: "1px solid #e5e7eb" }}>
// // // //             <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
// // // //               <div>
// // // //                 <div style={{ fontSize: 14, fontWeight: 700 }}>Order #{order._id || order.id}</div>
// // // //                 <div style={{ fontSize: 12, color: "#6b7280" }}>{new Date(order.placedAt || order.createdAt || order.created_at || Date.now()).toLocaleString()}</div>
// // // //               </div>
// // // //               <div style={{ textAlign: "right" }}>
// // // //                 <div style={{ fontSize: 13, fontWeight: 700 }}>₹{order.totalAmount}</div>
// // // //                 <div style={{ fontSize: 12, color: order.status === "Placed" ? "#2563eb" : "#16a34a" }}>{order.status}</div>
// // // //               </div>
// // // //             </div>

// // // //             <div style={{ fontSize: 13, color: "#4b5563", marginBottom: 6 }}>
// // // //               <strong>Items:</strong> {order.items?.map(it => `${it.name} × ${it.quantity}`).join(", ")}
// // // //             </div>

// // // //             <div style={{ fontSize: 12, color: "#6b7280" }}>
// // // //               <strong>Shipping:</strong> {order.shipping?.name}, {order.shipping?.address}, {order.shipping?.city} - {order.shipping?.pincode}
// // // //             </div>
// // // //           </div>
// // // //         ))}
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // }

// // // // frontend/src/components/UI/MyOrdersPage.js
// // // import React, { useEffect, useState } from "react";
// // // import { apiFetch } from "../../utils/api";
// // // import OrderTimeline from "./OrderTimeline";

// // // export default function MyOrdersPage() {
// // //   const [orders, setOrders] = useState([]);
// // //   const [loading, setLoading] = useState(true);

// // //   useEffect(() => {
// // //     async function load() {
// // //       const token = localStorage.getItem("token");

// // //       // 🔹 TRY BACKEND FIRST
// // //       if (token) {
// // //         try {
// // //           // keep this path consistent with backend
// // //           const res = await apiFetch("/orders/my", { method: "GET" }, token);
// // //           setOrders(res || []);
// // //           setLoading(false);
// // //           return;
// // //         } catch (err) {
// // //           console.warn(
// // //             "Server orders fetch failed, falling back to localStorage",
// // //             err
// // //           );
// // //         }
// // //       }

// // //       // 🔹 FALLBACK: localStorage (demo mode)
// // //       try {
// // //         const raw = localStorage.getItem("orders");
// // //         setOrders(raw ? JSON.parse(raw) : []);
// // //       } catch {
// // //         setOrders([]);
// // //       } finally {
// // //         setLoading(false);
// // //       }
// // //     }

// // //     load();

// // //     // 🔁 auto-refresh every 5s (real-time feel)
// // //     const timer = setInterval(load, 5000);
// // //     return () => clearInterval(timer);
// // //   }, []);

// // //   const statusColor = (status) => {
// // //     switch (status) {
// // //       case "Placed":
// // //         return "#2563eb";
// // //       case "Shipped":
// // //         return "#d97706";
// // //       case "Delivered":
// // //         return "#16a34a";
// // //       case "Cancelled":
// // //         return "#b91c1c";
// // //       default:
// // //         return "#6b7280";
// // //     }
// // //   };

// // //   if (loading) {
// // //     return <div style={{ padding: 30 }}>Loading orders…</div>;
// // //   }

// // //   return (
// // //     <div style={{ maxWidth: 900, margin: "26px auto", padding: "0 16px 40px" }}>
// // //       <h1>My Orders</h1>
// // //       <p style={{ color: "#6b7280" }}>Your recent orders.</p>

// // //       {orders.length === 0 && (
// // //         <div
// // //           style={{
// // //             marginTop: 16,
// // //             padding: 20,
// // //             borderRadius: 12,
// // //             background: "#f9fafb",
// // //             textAlign: "center",
// // //             color: "#6b7280",
// // //           }}
// // //         >
// // //           No orders yet.
// // //         </div>
// // //       )}

// // //       <div
// // //         style={{
// // //           marginTop: 16,
// // //           display: "flex",
// // //           flexDirection: "column",
// // //           gap: 12,
// // //         }}
// // //       >
// // //         {orders.map((order) => (
// // //           <div
// // //             key={order._id || order.id}
// // //             style={{
// // //               background: "white",
// // //               borderRadius: 12,
// // //               padding: 14,
// // //               boxShadow: "0 6px 18px rgba(15,23,42,0.06)",
// // //               border: "1px solid #e5e7eb",
// // //             }}
// // //           >
// // //             {/* HEADER */}
// // //             <div
// // //               style={{
// // //                 display: "flex",
// // //                 justifyContent: "space-between",
// // //                 marginBottom: 8,
// // //               }}
// // //             >
// // //               <div>
// // //                 <div style={{ fontSize: 14, fontWeight: 700 }}>
// // //                   Order #{order._id || order.id}
// // //                 </div>
// // //                 <div style={{ fontSize: 12, color: "#6b7280" }}>
// // //                   {new Date(
// // //                     order.placedAt ||
// // //                       order.createdAt ||
// // //                       order.created_at ||
// // //                       Date.now()
// // //                   ).toLocaleString()}
// // //                 </div>
// // //               </div>

// // //               <div style={{ textAlign: "right" }}>
// // //                 <div style={{ fontSize: 13, fontWeight: 700 }}>
// // //                   ₹{order.totalAmount || order.total}
// // //                 </div>
// // //                 <div
// // //                   style={{
// // //                     fontSize: 12,
// // //                     fontWeight: 600,
// // //                     color: statusColor(order.status),
// // //                   }}
// // //                 >
// // //                   {order.status}
// // //                 </div>
// // //               </div>
// // //             </div>

// // //             {/* ITEMS */}
// // //             <div style={{ fontSize: 13, color: "#4b5563", marginBottom: 6 }}>
// // //               <strong>Items:</strong>{" "}
// // //               {order.items
// // //                 ?.map(
// // //                   (it) =>
// // //                     `${it.name} × ${it.quantity ?? it.qty ?? 1}`
// // //                 )
// // //                 .join(", ")}
// // //             </div>

// // //             {/* TIMELINE */}
// // //             <OrderTimeline status={order.status} />

// // //             {/* SHIPPING */}
// // //             {order.shipping && (
// // //               <div style={{ fontSize: 12, color: "#6b7280", marginTop: 6 }}>
// // //                 <strong>Shipping:</strong>{" "}
// // //                 {order.shipping.name}, {order.shipping.address},{" "}
// // //                 {order.shipping.city} - {order.shipping.pincode}
// // //               </div>
// // //             )}
// // //           </div>
// // //         ))}
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // import React, { useEffect, useState } from "react";

// // export default function MyOrdersPage() {
// //   const [orders, setOrders] = useState([]);

// //   useEffect(() => {
// //     // ✅ DIRECTLY FROM localStorage (admin uses same source)
// //     try {
// //       const raw = localStorage.getItem("orders");
// //       const parsed = raw ? JSON.parse(raw) : [];
// //       setOrders(parsed.reverse());
// //     } catch (e) {
// //       console.error("Failed to load orders", e);
// //       setOrders([]);
// //     }
// //   }, []);

// //   return (
// //     <div style={{ maxWidth: 900, margin: "30px auto", padding: 16 }}>
// //       <h2>My Orders</h2>

// //       {orders.length === 0 && (
// //         <div style={{ color: "#6b7280", marginTop: 20 }}>
// //           No orders found.
// //         </div>
// //       )}

// //       {orders.map((order) => (
// //         <div
// //           key={order.id}
// //           style={{
// //             background: "white",
// //             borderRadius: 12,
// //             padding: 16,
// //             marginTop: 16,
// //             boxShadow: "0 6px 18px rgba(15,23,42,0.06)",
// //           }}
// //         >
// //           {/* HEADER */}
// //           <div style={{ display: "flex", justifyContent: "space-between" }}>
// //             <div>
// //               <strong>Order #{order.id}</strong>
// //               <div style={{ fontSize: 12, color: "#6b7280" }}>
// //                 {new Date(order.placedAt).toLocaleString()}
// //               </div>
// //             </div>

// //             <div style={{ fontWeight: 700 }}>{order.status}</div>
// //           </div>

// //           {/* ITEMS */}
// //           <div style={{ marginTop: 10 }}>
// //             {order.items.map((item, i) => (
// //               <div
// //                 key={i}
// //                 style={{
// //                   display: "flex",
// //                   justifyContent: "space-between",
// //                   fontSize: 14,
// //                 }}
// //               >
// //                 <span>
// //                   {item.name} × {item.quantity}
// //                 </span>
// //                 <span>₹{item.price * item.quantity}</span>
// //               </div>
// //             ))}
// //           </div>

// //           <hr />

// //           <div style={{ fontWeight: 700 }}>
// //             Total: ₹{order.totalAmount}
// //           </div>
// //         </div>
// //       ))}
// //     </div>
// //   );
// // }

// import React, { useEffect, useState } from "react";
// import { apiFetch } from "../../utils/api";

// export default function MyOrdersPage() {
//   const [orders, setOrders] = useState([]);
//   const token = localStorage.getItem("token");

//   useEffect(() => {
//     async function loadOrders() {
//       try {
//         const res = await apiFetch("/orders/my", { method: "GET" }, token);
//         setOrders(res || []);
//       } catch (err) {
//         console.error("Failed to load orders", err);
//         setOrders([]);
//       }
//     }
//     loadOrders();
//   }, [token]);

//   const requestCancel = async (orderId) => {
//     try {
//       await apiFetch(
//         `/orders/${orderId}/cancel`,
//         { method: "PUT" },
//         token
//       );
//       alert("Cancel request sent");
//       window.location.reload();
//     } catch (err) {
//       alert("Failed to cancel order");
//     }
//   };

//   return (
//     <div style={{ maxWidth: 900, margin: "30px auto", padding: 16 }}>
//       <h2>My Orders</h2>

//       {orders.length === 0 && (
//         <p style={{ color: "#6b7280" }}>No orders found.</p>
//       )}

//       <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
//         {orders.map((order) => (
//           <div
//             key={order._id}
//             style={{
//               background: "white",
//               padding: 16,
//               borderRadius: 10,
//               boxShadow: "0 6px 18px rgba(15,23,42,0.06)",
//               border: "1px solid #e5e7eb",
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
//                     fontSize: 12,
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
//               <strong>Items:</strong>{" "}
//               {order.items?.map(
//                 (it) => `${it.name} × ${it.quantity}`
//               ).join(", ")}
//             </div>

//             <div style={{ marginTop: 6, fontSize: 12, color: "#6b7280" }}>
//               <strong>Payment:</strong> {order.paymentMethod}
//             </div>

//             {/* CANCEL BUTTON */}
//             {["Placed", "Paid"].includes(order.status) && (
//               <button
//                 onClick={() => requestCancel(order._id)}
//                 style={{
//                   marginTop: 10,
//                   padding: "6px 14px",
//                   borderRadius: 6,
//                   border: "1px solid #ef4444",
//                   background: "#fee2e2",
//                   color: "#b91c1c",
//                   cursor: "pointer",
//                   fontWeight: 600,
//                 }}
//               >
//                 Cancel Order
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

export default function MyOrdersPage() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    async function load() {
      const token = localStorage.getItem("token");
      const data = await apiFetch("/orders/my", {}, token);
      setOrders(data || []);
    }
    load();
  }, []);

  const canReturn = (order) => {
    if (order.status !== "Delivered") return false;
    const diff =
      (Date.now() - new Date(order.deliveredAt)) /
      (1000 * 60 * 60 * 24);
    return diff <= 5;
  };

  return (
    <div style={{ maxWidth: 900, margin: "30px auto" }}>
      <h2>My Orders</h2>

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
          <div>Total: ₹{order.totalAmount}</div>

          {canReturn(order) && (
            <button
              onClick={async () => {
                const reason = prompt("Reason for return?");
                if (!reason) return;

                const token = localStorage.getItem("token");
                await apiFetch(
                  `/orders/${order._id}/return`,
                  {
                    method: "PUT",
                    body: JSON.stringify({ reason }),
                  },
                  token
                );
                alert("Return requested");
                window.location.reload();
              }}
            >
              🔁 Return Order
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
