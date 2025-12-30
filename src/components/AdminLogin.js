// // // // const submit = async (e) => {
// // // //   e.preventDefault();

// // // //   try {
// // // //     const res = await fetch("http://localhost:5000/api/auth/login", {
// // // //       method: "POST",
// // // //       headers: { "Content-Type": "application/json" },
// // // //       body: JSON.stringify({ email, password }),
// // // //     });

// // // //     const data = await res.json();
// // // //     if (!res.ok) throw new Error(data.message);

// // // //     // save auth
// // // //     localStorage.setItem("token", data.token);
// // // //     localStorage.setItem("user", JSON.stringify(data.user));

// // // //     // 🔥 ADMIN REDIRECT
// // // //     if (data.user.role === "admin") {
// // // //       navigate("/admin/dashboard");
// // // //     } else {
// // // //       navigate("/home");
// // // //     }
// // // //   } catch (err) {
// // // //     alert(err.message);
// // // //   }
// // // // };
// // // import React, { useState } from "react";
// // // import { useNavigate } from "react-router-dom";

// // // export default function AdminLogin() {
// // //   const navigate = useNavigate();

// // //   const [email, setEmail] = useState("");
// // //   const [password, setPassword] = useState("");
// // //   const [loading, setLoading] = useState(false);

// // //   const submit = async (e) => {
// // //     e.preventDefault();
// // //     setLoading(true);

// // //     try {
// // //       const res = await fetch("http://localhost:5000/api/auth/login", {
// // //         method: "POST",
// // //         headers: { "Content-Type": "application/json" },
// // //         body: JSON.stringify({ email, password }),
// // //       });

// // //       const data = await res.json();
// // //       if (!res.ok) throw new Error(data.message || "Login failed");

// // //       // save auth
// // //       localStorage.setItem("token", data.token);
// // //       localStorage.setItem("user", JSON.stringify(data.user));

// // //       // 🔥 ADMIN REDIRECT
// // //       if (data.user.role === "admin") {
// // //         navigate("/admin/dashboard");
// // //       } else {
// // //         alert("You are not admin");
// // //       }
// // //     } catch (err) {
// // //       alert(err.message);
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   return (
// // //     <div style={container}>
// // //       <form onSubmit={submit} style={card}>
// // //         <h2 style={{ marginBottom: 16 }}>Admin Login</h2>

// // //         <input
// // //           type="email"
// // //           placeholder="Admin Email"
// // //           value={email}
// // //           onChange={(e) => setEmail(e.target.value)}
// // //           required
// // //           style={input}
// // //         />

// // //         <input
// // //           type="password"
// // //           placeholder="Password"
// // //           value={password}
// // //           onChange={(e) => setPassword(e.target.value)}
// // //           required
// // //           style={input}
// // //         />

// // //         <button type="submit" disabled={loading} style={btn}>
// // //           {loading ? "Logging in..." : "Login"}
// // //         </button>
// // //       </form>
// // //     </div>
// // //   );
// // // }

// // // /* ---------- STYLES ---------- */

// // // const container = {
// // //   height: "100vh",
// // //   display: "flex",
// // //   alignItems: "center",
// // //   justifyContent: "center",
// // //   background: "#f1f5f9",
// // // };

// // // const card = {
// // //   width: 320,
// // //   padding: 24,
// // //   borderRadius: 12,
// // //   background: "white",
// // //   boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
// // //   display: "flex",
// // //   flexDirection: "column",
// // //   gap: 12,
// // // };

// // // const input = {
// // //   padding: "10px 12px",
// // //   borderRadius: 8,
// // //   border: "1px solid #d1d5db",
// // // };

// // // const btn = {
// // //   marginTop: 8,
// // //   padding: "10px",
// // //   borderRadius: 8,
// // //   border: "none",
// // //   background: "#1d4ed8",
// // //   color: "white",
// // //   fontWeight: 700,
// // //   cursor: "pointer",
// // // };
// // import React, { useState, useContext } from "react";
// // import { useNavigate } from "react-router-dom";
// // import { AuthContext } from "../AuthContext";
// // import { apiFetch } from "../utils/api";

// // export default function AdminLogin() {
// //   const [email, setEmail] = useState("");
// //   const [password, setPassword] = useState("");
// //   const { login } = useContext(AuthContext);
// //   const navigate = useNavigate();

// //   const submit = async (e) => {
// //     e.preventDefault();

// //     try {
// //       const data = await apiFetch("/auth/login", {
// //         method: "POST",
// //         body: JSON.stringify({ email, password }),
// //       });

// //       // 🔥 IMPORTANT: save user + token
// //       login(data.user, data.token);

// //       // 🔥 ADMIN redirect
// //       if (data.user.role === "admin") {
// //         navigate("/admin/home");
// //       } else {
// //         navigate("/home");
// //       }
// //     } catch (err) {
// //       alert(err.message || "Login failed");
// //     }
// //   };

// //   return (
// //     <form onSubmit={submit} style={{ maxWidth: 400, margin: "80px auto" }}>
// //       <h2>Admin Login</h2>

// //       <input
// //         placeholder="Email"
// //         value={email}
// //         onChange={(e) => setEmail(e.target.value)}
// //         required
// //       />

// //       <input
// //         type="password"
// //         placeholder="Password"
// //         value={password}
// //         onChange={(e) => setPassword(e.target.value)}
// //         required
// //       />

// //       <button type="submit">Login</button>
// //     </form>
// //   );
// // }
// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { apiFetch } from "../utils/api";

// export default function AdminLogin() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate();

//   const submit = async (e) => {
//     e.preventDefault();

//     try {
//       // 🔥 IMPORTANT: ADMIN LOGIN API
//       const data = await apiFetch("/admin/login", {
//         method: "POST",
//         body: JSON.stringify({ email, password }),
//       });

//       // 🔐 SAVE ADMIN TOKEN
//       localStorage.setItem("token", data.token);
//       localStorage.setItem("admin", JSON.stringify(data.admin || {}));

//       // 🔥 REDIRECT TO ADMIN ORDERS
//       navigate("/admin/orders");
//     } catch (err) {
//       alert(err.message || "Admin login failed");
//     }
//   };

//   return (
//     <form onSubmit={submit} style={{ maxWidth: 400, margin: "80px auto" }}>
//       <h2>Admin Login</h2>

//       <input
//         type="email"
//         placeholder="Admin Email"
//         value={email}
//         onChange={(e) => setEmail(e.target.value)}
//         required
//       />

//       <input
//         type="password"
//         placeholder="Password"
//         value={password}
//         onChange={(e) => setPassword(e.target.value)}
//         required
//       />

//       <button type="submit">Login</button>
//     </form>
//   );
// }
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiFetch } from "../utils/api";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();

    try {
      // ✅ ONLY ADMIN LOGIN API
      const data = await apiFetch("/admin/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });

      // 🔥 SAVE ADMIN TOKEN
      localStorage.setItem("token", data.token);

      // 🔥 REDIRECT
      navigate("/admin/orders");
    } catch (err) {
      alert(err.message || "Admin login failed");
    }
  };

  return (
    <form onSubmit={submit} style={{ maxWidth: 400, margin: "80px auto" }}>
      <h2>Admin Login</h2>

      <input
        type="email"
        placeholder="Admin Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <button type="submit">Login</button>
    </form>
  );
}
