// // // // import React, { useEffect, useState } from "react";
// // // // import { apiFetch } from "../../utils/api";

// // // // export default function MyOrders() {
// // // //   const [orders, setOrders] = useState([]);
// // // //   const [loading, setLoading] = useState(true);
// // // //   const [error, setError] = useState("");

// // // //   useEffect(() => {
// // // //     loadOrders();
// // // //   }, []);

// // // //   const loadOrders = async () => {
// // // //     try {
// // // //       const token = localStorage.getItem("token");

// // // //       if (!token) {
// // // //         setError("User not logged in");
// // // //         setLoading(false);
// // // //         return;
// // // //       }

// // // //       const data = await apiFetch("/orders/my", {}, token);
// // // //       setOrders(data);
// // // //     } catch (err) {
// // // //       setError("Failed to load orders");
// // // //     } finally {
// // // //       setLoading(false);
// // // //     }
// // // //   };

// // // //   if (loading) return <p style={{ padding: 20 }}>Loading orders...</p>;
// // // //   if (error) return <p style={{ padding: 20, color: "red" }}>{error}</p>;

// // // //   return (
// // // //     <div style={{ padding: 20 }}>
// // // //       <h2>My Orders</h2>

// // // //       {orders.length === 0 && <p>No orders found</p>}

// // // //       {orders.map((order) => (
// // // //         <div
// // // //           key={order._id}
// // // //           style={{
// // // //             border: "1px solid #ddd",
// // // //             padding: 15,
// // // //             marginBottom: 15,
// // // //             borderRadius: 8,
// // // //           }}
// // // //         >
// // // //           <p><b>Order ID:</b> {order._id}</p>
// // // //           <p><b>Status:</b> {order.status}</p>
// // // //           <p><b>Payment:</b> {order.paymentMethod}</p>
// // // //           <p><b>Total:</b> ₹{order.totalAmount}</p>

// // // //           <ul>
// // // //             {order.items.map((i, idx) => (
// // // //               <li key={idx}>
// // // //                 {i.name} × {i.qty}
// // // //               </li>
// // // //             ))}
// // // //           </ul>

// // // //           {order.status === "Delivered" && !order.returnRequested && (
// // // //             <button>Return</button>
// // // //           )}
// // // //         </div>
// // // //       ))}
// // // //     </div>
// // // //   );
// // // // }
// // // import React, { useEffect, useState } from "react";
// // // import apiFetch from "../../utils/api";

// // // export default function MyOrders() {
// // //   const [orders, setOrders] = useState([]);
// // //   const [loading, setLoading] = useState(true);
// // //   const [error, setError] = useState("");

// // //   useEffect(() => {
// // //     loadOrders();
// // //   }, []);

// // //   const loadOrders = async () => {
// // //     try {
// // //       const token = localStorage.getItem("token");

// // //       if (!token) {
// // //         setError("User not logged in");
// // //         return;
// // //       }

// // //       const data = await apiFetch("/orders/my", {}, token);
// // //       setOrders(data);
// // //     } catch (err) {
// // //       setError(err.message || "Failed to load orders");
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   const requestReturn = async (id) => {
// // //     const token = localStorage.getItem("token");
// // //     await apiFetch(`/orders/${id}/return`, { method: "PUT" }, token);
// // //     loadOrders();
// // //   };

// // //   if (loading) return <p style={{ padding: 20 }}>Loading orders...</p>;
// // //   if (error) return <p style={{ padding: 20, color: "red" }}>{error}</p>;

// // //   return (
// // //     <div style={{ padding: 20, maxWidth: 800, margin: "auto" }}>
// // //       <h2>📦 My Orders</h2>

// // //       {orders.length === 0 && <p>No orders found</p>}

// // //       {orders.map((order) => (
// // //         <div
// // //           key={order._id}
// // //           style={{
// // //             border: "1px solid #ddd",
// // //             padding: 15,
// // //             marginBottom: 15,
// // //             borderRadius: 8,
// // //             background: "#fff",
// // //           }}
// // //         >
// // //           <p><b>Order ID:</b> {order._id}</p>
// // //           <p><b>Status:</b> {order.status}</p>
// // //           <p><b>Payment:</b> {order.paymentMethod}</p>
// // //           <p><b>Total:</b> ₹{order.totalAmount}</p>

// // //           <ul>
// // //             {order.items.map((i, idx) => (
// // //               <li key={idx}>
// // //                 {i.name} × {i.qty}
// // //               </li>
// // //             ))}
// // //           </ul>

// // //           {order.status === "Delivered" && !order.returnRequested && (
// // //             <button onClick={() => requestReturn(order._id)}>
// // //               Request Return
// // //             </button>
// // //           )}

// // //           {order.returnRequested && (
// // //             <p style={{ color: "orange" }}>Return Requested</p>
// // //           )}
// // //         </div>
// // //       ))}
// // //     </div>
// // //   );
// // // }
// // import React, { useEffect, useState } from "react";
// // import apiFetch from "../../utils/api";

// // export default function MyOrders() {
// //   const [orders, setOrders] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState("");

// //   useEffect(() => {
// //     loadOrders();
// //   }, []);

// //   const loadOrders = async () => {
// //     try {
// //       const token = localStorage.getItem("token");

// //       if (!token) {
// //         setError("Please login to view your orders");
// //         setLoading(false);
// //         return;
// //       }

// //       const data = await apiFetch(
// //         "/orders/my",
// //         { method: "GET" },
// //         token
// //       );

// //       setOrders(data || []);
// //     } catch (err) {
// //       setError(err.message || "Failed to load orders");
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   if (loading) return <p style={{ padding: 20 }}>Loading orders...</p>;
// //   if (error) return <p style={{ padding: 20, color: "red" }}>{error}</p>;

// //   return (
// //     <div style={{ padding: 20 }}>
// //       <h2>My Orders</h2>

// //       {orders.length === 0 && <p>No orders found</p>}

// //       {orders.map((order) => (
// //         <div
// //           key={order._id}
// //           style={{
// //             border: "1px solid #ddd",
// //             padding: 15,
// //             marginBottom: 15,
// //             borderRadius: 8,
// //           }}
// //         >
// //           <p><b>Order ID:</b> {order._id}</p>
// //           <p><b>Status:</b> {order.status}</p>
// //           <p><b>Payment:</b> {order.paymentMethod}</p>
// //           <p><b>Total:</b> ₹{order.totalAmount}</p>

// //           <ul>
// //             {order.items.map((i, idx) => (
// //               <li key={idx}>
// //                 {i.name} × {i.qty}
// //               </li>
// //             ))}
// //           </ul>

// //           {order.status === "Delivered" && !order.returnRequested && (
// //             <button>Return</button>
// //           )}
// //         </div>
// //       ))}
// //     </div>
// //   );
// // }
// import React, { useEffect, useState } from "react";
// // import { apiFetch } from "../utils/api";
// import { apiFetch } from "../../utils/api";

// export default function MyOrders() {
//   const [orders, setOrders] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     async function fetchOrders() {
//       try {
//         const data = await apiFetch("/orders/my");
//         setOrders(data || []);
//       } catch (err) {
//         setError(err.message);
//       } finally {
//         setLoading(false);
//       }
//     }
//     fetchOrders();
//   }, []);

//   if (loading) return <p>Loading orders...</p>;
//   if (error) return <p style={{ color: "red" }}>{error}</p>;

//   if (orders.length === 0) {
//     return <h3>No orders found 🛒</h3>;
//   }

//   return (
//     <div style={{ padding: 20 }}>
//       <h2>My Orders</h2>

//       {orders.map((order) => (
//         <div
//           key={order._id}
//           style={{
//             border: "1px solid #ddd",
//             padding: 15,
//             marginBottom: 15,
//           }}
//         >
//           <p><b>Order ID:</b> {order._id}</p>
//           <p><b>Status:</b> {order.status}</p>
//           <p><b>Total:</b> ₹{order.totalAmount}</p>

//           <ul>
//             {order.items.map((item, i) => (
//               <li key={i}>
//                 {item.product?.name} × {item.qty}
//               </li>
//             ))}
//           </ul>
//         </div>
//       ))}
//     </div>
//   );
// }
import React, { useEffect, useState } from "react";
import { apiFetch } from "../../utils/api";

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadOrders() {
      try {
        // 🔥 TOKEN AUTO LIFTED FROM localStorage
        const data = await apiFetch("/orders/my");
        setOrders(data || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    loadOrders();
  }, []);

  if (loading) return <p>Loading orders...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  if (orders.length === 0) {
    return <h3>No orders found 🛒</h3>;
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>My Orders</h2>

      {orders.map((order) => (
        <div
          key={order._id}
          style={{
            border: "1px solid #ddd",
            marginBottom: 15,
            padding: 15,
          }}
        >
          <p><b>Order ID:</b> {order._id}</p>
          <p><b>Status:</b> {order.status}</p>
          <p><b>Total:</b> ₹{order.totalAmount}</p>

          <ul>
            {order.items.map((item, i) => (
              <li key={i}>
                {item.product?.name} × {item.qty}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
