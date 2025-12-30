// // // // // // // // // // frontend/src/components/Navbar.js
// // // // // // // // // import React, { useContext, useEffect, useState } from "react";
// // // // // // // // // import { Link, useNavigate } from "react-router-dom";
// // // // // // // // // import { AuthContext } from "../AuthContext";
// // // // // // // // // import { useCart } from "../hooks/CartContext";

// // // // // // // // // export default function Navbar() {
// // // // // // // // //   const { user, logout } = useContext(AuthContext);
// // // // // // // // //   const { cartItems } = useCart();
// // // // // // // // //   const [wishlistCount, setWishlistCount] = useState(0);
// // // // // // // // //   const nav = useNavigate();

// // // // // // // // //   useEffect(() => {
// // // // // // // // //     const raw = localStorage.getItem("wishlist");
// // // // // // // // //     const list = raw ? JSON.parse(raw) : [];
// // // // // // // // //     setWishlistCount(list.length);
// // // // // // // // //   }, [cartItems]);

// // // // // // // // //   const handleLogout = () => {
// // // // // // // // //     logout();
// // // // // // // // //     nav("/login");
// // // // // // // // //   };

// // // // // // // // //   return (
// // // // // // // // //     <nav style={navStyle}>
// // // // // // // // //       {/* LEFT : LOGO */}
// // // // // // // // //       <div style={logo} onClick={() => nav("/home")}>
// // // // // // // // //         GEETA<span style={{ color: "#fbbf24" }}>SHOP</span>
// // // // // // // // //       </div>

// // // // // // // // //       {/* CENTER : LINKS */}
// // // // // // // // //       <div style={center}>
// // // // // // // // //         <NavLink to="/home" label="Home" />
// // // // // // // // //         <NavLink to="/products" label="Products" />
// // // // // // // // //         <NavLink to="/orders" label="Orders" />

// // // // // // // // //         <NavLink to="/wishlist" label="Wishlist ❤️" count={wishlistCount} />
// // // // // // // // //         <NavLink to="/cart" label="Cart 🛒" count={cartItems.length} />
// // // // // // // // //       </div>

// // // // // // // // //       {/* RIGHT : USER */}
// // // // // // // // //       <div style={right}>
// // // // // // // // //         {user && (
// // // // // // // // //           <span style={userText}>
// // // // // // // // //             Hi, <b>{user.name || "User"}</b>
// // // // // // // // //           </span>
// // // // // // // // //         )}
// // // // // // // // //         <button onClick={handleLogout} style={logoutBtn}>
// // // // // // // // //           Logout
// // // // // // // // //         </button>
// // // // // // // // //       </div>
// // // // // // // // //     </nav>
// // // // // // // // //   );
// // // // // // // // // }

// // // // // // // // // /* ---------------- SUB COMPONENT ---------------- */

// // // // // // // // // function NavLink({ to, label, count }) {
// // // // // // // // //   return (
// // // // // // // // //     <Link to={to} style={link}>
// // // // // // // // //       {label}
// // // // // // // // //       {count > 0 && <span style={badge}>{count}</span>}
// // // // // // // // //     </Link>
// // // // // // // // //   );
// // // // // // // // // }

// // // // // // // // // /* ---------------- STYLES ---------------- */

// // // // // // // // // const navStyle = {
// // // // // // // // //   height: 64,
// // // // // // // // //   display: "flex",
// // // // // // // // //   alignItems: "center",
// // // // // // // // //   justifyContent: "space-between",
// // // // // // // // //   padding: "0 24px",
// // // // // // // // //   background: "#1d3557",
// // // // // // // // //   color: "white",
// // // // // // // // //   boxShadow: "0 4px 12px rgba(0,0,0,0.25)",
// // // // // // // // //   position: "sticky",
// // // // // // // // //   top: 0,
// // // // // // // // //   zIndex: 100,
// // // // // // // // // };

// // // // // // // // // const logo = {
// // // // // // // // //   fontSize: 22,
// // // // // // // // //   fontWeight: 900,
// // // // // // // // //   letterSpacing: 1,
// // // // // // // // //   cursor: "pointer",
// // // // // // // // // };

// // // // // // // // // const center = {
// // // // // // // // //   display: "flex",
// // // // // // // // //   alignItems: "center",
// // // // // // // // //   gap: 22,
// // // // // // // // // };

// // // // // // // // // const right = {
// // // // // // // // //   display: "flex",
// // // // // // // // //   alignItems: "center",
// // // // // // // // //   gap: 12,
// // // // // // // // // };

// // // // // // // // // const link = {
// // // // // // // // //   color: "white",
// // // // // // // // //   textDecoration: "none",
// // // // // // // // //   fontWeight: 500,
// // // // // // // // //   position: "relative",
// // // // // // // // // };

// // // // // // // // // const badge = {
// // // // // // // // //   marginLeft: 6,
// // // // // // // // //   padding: "2px 8px",
// // // // // // // // //   borderRadius: 999,
// // // // // // // // //   background: "#fbbf24",
// // // // // // // // //   color: "#1f2937",
// // // // // // // // //   fontSize: 11,
// // // // // // // // //   fontWeight: 800,
// // // // // // // // // };

// // // // // // // // // const userText = {
// // // // // // // // //   fontSize: 13,
// // // // // // // // //   opacity: 0.9,
// // // // // // // // // };

// // // // // // // // // const logoutBtn = {
// // // // // // // // //   padding: "6px 14px",
// // // // // // // // //   borderRadius: 999,
// // // // // // // // //   border: "1px solid rgba(255,255,255,0.4)",
// // // // // // // // //   background: "transparent",
// // // // // // // // //   color: "white",
// // // // // // // // //   cursor: "pointer",
// // // // // // // // //   fontSize: 13,
// // // // // // // // //   fontWeight: 600,
// // // // // // // // // };


// // // // // // // // import React, { useContext, useEffect, useState } from "react";
// // // // // // // // import { Link, useNavigate } from "react-router-dom";
// // // // // // // // import { AuthContext } from "../AuthContext";
// // // // // // // // import { useCart } from "../hooks/CartContext";

// // // // // // // // export default function Navbar() {
// // // // // // // //   const { user, logout } = useContext(AuthContext);
// // // // // // // //   const { cartItems } = useCart();
// // // // // // // //   const [wishlistCount, setWishlistCount] = useState(0);
// // // // // // // //   const nav = useNavigate();

// // // // // // // //   useEffect(() => {
// // // // // // // //     const raw = localStorage.getItem("wishlist");
// // // // // // // //     const list = raw ? JSON.parse(raw) : [];
// // // // // // // //     setWishlistCount(list.length);
// // // // // // // //   }, [cartItems]);

// // // // // // // //   const handleLogout = () => {
// // // // // // // //     logout();
// // // // // // // //     nav("/login");
// // // // // // // //   };

// // // // // // // //   return (
// // // // // // // //     <nav style={navStyle}>
// // // // // // // //       {/* LEFT : LOGO */}
// // // // // // // //       <div style={logo} onClick={() => nav("/home")}>
// // // // // // // //         GEETA<span style={{ color: "#fbbf24" }}>SHOP</span>
// // // // // // // //       </div>

// // // // // // // //       {/* CENTER : LINKS */}
// // // // // // // //       <div style={center}>
// // // // // // // //         <NavLink to="/home" label="Home" />
// // // // // // // //         <NavLink to="/products" label="Products" />

// // // // // // // //         {/* ADMIN ONLY */}
// // // // // // // //         {user?.role === "admin" && (
// // // // // // // //           <>
// // // // // // // //             <NavLink to="/admin/products" label="Add Products ➕" />
// // // // // // // //             <NavLink to="/admin/orders" label="Orders" />
// // // // // // // //           </>
// // // // // // // //         )}

// // // // // // // //         {/* USER ONLY */}
// // // // // // // //         {user?.role !== "admin" && (
// // // // // // // //           <>
// // // // // // // //             <NavLink
// // // // // // // //               to="/wishlist"
// // // // // // // //               label="Wishlist ❤️"
// // // // // // // //               count={wishlistCount}
// // // // // // // //             />
// // // // // // // //             <NavLink
// // // // // // // //               to="/cart"
// // // // // // // //               label="Cart 🛒"
// // // // // // // //               count={cartItems.length}
// // // // // // // //             />
// // // // // // // //           </>
// // // // // // // //         )}
// // // // // // // //       </div>

// // // // // // // //       {/* RIGHT : USER */}
// // // // // // // //       <div style={right}>
// // // // // // // //         {user && (
// // // // // // // //           <span style={userText}>
// // // // // // // //             Hi, <b>{user.name || "User"}</b>
// // // // // // // //           </span>
// // // // // // // //         )}
// // // // // // // //         <button onClick={handleLogout} style={logoutBtn}>
// // // // // // // //           Logout
// // // // // // // //         </button>
// // // // // // // //       </div>
// // // // // // // //     </nav>
// // // // // // // //   );
// // // // // // // // }

// // // // // // // // /* ---------------- SUB COMPONENT ---------------- */

// // // // // // // // function NavLink({ to, label, count }) {
// // // // // // // //   return (
// // // // // // // //     <Link to={to} style={link}>
// // // // // // // //       {label}
// // // // // // // //       {count > 0 && <span style={badge}>{count}</span>}
// // // // // // // //     </Link>
// // // // // // // //   );
// // // // // // // // }

// // // // // // // // /* ---------------- STYLES ---------------- */

// // // // // // // // const navStyle = {
// // // // // // // //   height: 64,
// // // // // // // //   display: "flex",
// // // // // // // //   alignItems: "center",
// // // // // // // //   justifyContent: "space-between",
// // // // // // // //   padding: "0 24px",
// // // // // // // //   background: "#1d3557",
// // // // // // // //   color: "white",
// // // // // // // //   boxShadow: "0 4px 12px rgba(0,0,0,0.25)",
// // // // // // // //   position: "sticky",
// // // // // // // //   top: 0,
// // // // // // // //   zIndex: 100,
// // // // // // // // };

// // // // // // // // const logo = {
// // // // // // // //   fontSize: 22,
// // // // // // // //   fontWeight: 900,
// // // // // // // //   letterSpacing: 1,
// // // // // // // //   cursor: "pointer",
// // // // // // // // };

// // // // // // // // const center = {
// // // // // // // //   display: "flex",
// // // // // // // //   alignItems: "center",
// // // // // // // //   gap: 22,
// // // // // // // // };

// // // // // // // // const right = {
// // // // // // // //   display: "flex",
// // // // // // // //   alignItems: "center",
// // // // // // // //   gap: 12,
// // // // // // // // };

// // // // // // // // const link = {
// // // // // // // //   color: "white",
// // // // // // // //   textDecoration: "none",
// // // // // // // //   fontWeight: 500,
// // // // // // // //   position: "relative",
// // // // // // // // };

// // // // // // // // const badge = {
// // // // // // // //   marginLeft: 6,
// // // // // // // //   padding: "2px 8px",
// // // // // // // //   borderRadius: 999,
// // // // // // // //   background: "#fbbf24",
// // // // // // // //   color: "#1f2937",
// // // // // // // //   fontSize: 11,
// // // // // // // //   fontWeight: 800,
// // // // // // // // };

// // // // // // // // const userText = {
// // // // // // // //   fontSize: 13,
// // // // // // // //   opacity: 0.9,
// // // // // // // // };

// // // // // // // // const logoutBtn = {
// // // // // // // //   padding: "6px 14px",
// // // // // // // //   borderRadius: 999,
// // // // // // // //   border: "1px solid rgba(255,255,255,0.4)",
// // // // // // // //   background: "transparent",
// // // // // // // //   color: "white",
// // // // // // // //   cursor: "pointer",
// // // // // // // //   fontSize: 13,
// // // // // // // //   fontWeight: 600,
// // // // // // // // };

// // // // // // // import React, { useContext, useEffect, useState } from "react";
// // // // // // // import { Link, useNavigate } from "react-router-dom";
// // // // // // // import { AuthContext } from "../AuthContext";
// // // // // // // import { useCart } from "../hooks/CartContext";

// // // // // // // export default function Navbar() {
// // // // // // //   const { user, logout } = useContext(AuthContext);
// // // // // // //   const { cartItems } = useCart();
// // // // // // //   const [wishlistCount, setWishlistCount] = useState(0);
// // // // // // //   const nav = useNavigate();

// // // // // // //   useEffect(() => {
// // // // // // //     const raw = localStorage.getItem("wishlist");
// // // // // // //     const list = raw ? JSON.parse(raw) : [];
// // // // // // //     setWishlistCount(list.length);
// // // // // // //   }, [cartItems]);

// // // // // // //   const handleLogout = () => {
// // // // // // //     logout();
// // // // // // //     nav("/login");
// // // // // // //   };

// // // // // // //   return (
// // // // // // //     <nav style={navStyle}>
// // // // // // //       {/* LEFT : LOGO */}
// // // // // // //       <div style={logo} onClick={() => nav("/home")}>
// // // // // // //         GEETA<span style={{ color: "#fbbf24" }}>SHOP</span>
// // // // // // //       </div>

// // // // // // //       {/* CENTER : LINKS */}
// // // // // // //       <div style={center}>
// // // // // // //         <NavLink to="/home" label="Home" />
// // // // // // //         <NavLink to="/products" label="Products" />

// // // // // // //         {/* ADMIN ONLY */}
// // // // // // //         {user?.role === "admin" && (
// // // // // // //           <NavLink to="/admin/products" label="Add Products ➕" />
// // // // // // //         )}

// // // // // // //         {/* USER ONLY */}
// // // // // // //         {user?.role !== "admin" && (
// // // // // // //           <NavLink
// // // // // // //             to="/wishlist"
// // // // // // //             label="Wishlist ❤️"
// // // // // // //             count={wishlistCount}
// // // // // // //           />
// // // // // // //         )}

// // // // // // //         {/* CART - BOTH */}
// // // // // // //         <NavLink
// // // // // // //           to="/cart"
// // // // // // //           label="Cart 🛒"
// // // // // // //           count={cartItems.length}
// // // // // // //         />
// // // // // // //       </div>

// // // // // // //       {/* RIGHT : USER */}
// // // // // // //       <div style={right}>
// // // // // // //         {user && (
// // // // // // //           <span style={userText}>
// // // // // // //             Hi, <b>{user.name || "User"}</b>
// // // // // // //           </span>
// // // // // // //         )}
// // // // // // //         <button onClick={handleLogout} style={logoutBtn}>
// // // // // // //           Logout
// // // // // // //         </button>
// // // // // // //       </div>
// // // // // // //     </nav>
// // // // // // //   );
// // // // // // // }

// // // // // // // /* ---------------- SUB COMPONENT ---------------- */

// // // // // // // function NavLink({ to, label, count }) {
// // // // // // //   return (
// // // // // // //     <Link to={to} style={link}>
// // // // // // //       {label}
// // // // // // //       {count > 0 && <span style={badge}>{count}</span>}
// // // // // // //     </Link>
// // // // // // //   );
// // // // // // // }

// // // // // // // /* ---------------- STYLES ---------------- */

// // // // // // // const navStyle = {
// // // // // // //   height: 64,
// // // // // // //   display: "flex",
// // // // // // //   alignItems: "center",
// // // // // // //   justifyContent: "space-between",
// // // // // // //   padding: "0 24px",
// // // // // // //   background: "#1d3557",
// // // // // // //   color: "white",
// // // // // // //   boxShadow: "0 4px 12px rgba(0,0,0,0.25)",
// // // // // // //   position: "sticky",
// // // // // // //   top: 0,
// // // // // // //   zIndex: 100,
// // // // // // // };

// // // // // // // const logo = {
// // // // // // //   fontSize: 22,
// // // // // // //   fontWeight: 900,
// // // // // // //   letterSpacing: 1,
// // // // // // //   cursor: "pointer",
// // // // // // // };

// // // // // // // const center = {
// // // // // // //   display: "flex",
// // // // // // //   alignItems: "center",
// // // // // // //   gap: 22,
// // // // // // // };

// // // // // // // const right = {
// // // // // // //   display: "flex",
// // // // // // //   alignItems: "center",
// // // // // // //   gap: 12,
// // // // // // // };

// // // // // // // const link = {
// // // // // // //   color: "white",
// // // // // // //   textDecoration: "none",
// // // // // // //   fontWeight: 500,
// // // // // // //   position: "relative",
// // // // // // // };

// // // // // // // const badge = {
// // // // // // //   marginLeft: 6,
// // // // // // //   padding: "2px 8px",
// // // // // // //   borderRadius: 999,
// // // // // // //   background: "#fbbf24",
// // // // // // //   color: "#1f2937",
// // // // // // //   fontSize: 11,
// // // // // // //   fontWeight: 800,
// // // // // // // };

// // // // // // // const userText = {
// // // // // // //   fontSize: 13,
// // // // // // //   opacity: 0.9,
// // // // // // // };

// // // // // // // const logoutBtn = {
// // // // // // //   padding: "6px 14px",
// // // // // // //   borderRadius: 999,
// // // // // // //   border: "1px solid rgba(255,255,255,0.4)",
// // // // // // //   background: "transparent",
// // // // // // //   color: "white",
// // // // // // //   cursor: "pointer",
// // // // // // //   fontSize: 13,
// // // // // // //   fontWeight: 600,
// // // // // // // };

// // // // // // import React, { useContext, useEffect, useState } from "react";
// // // // // // import { Link, useNavigate } from "react-router-dom";
// // // // // // import { AuthContext } from "../AuthContext";
// // // // // // import { useCart } from "../hooks/CartContext";

// // // // // // export default function Navbar() {
// // // // // //   const { user, logout } = useContext(AuthContext);

// // // // // //   // fallback for refresh
// // // // // //   const currentUser =
// // // // // //     user || JSON.parse(localStorage.getItem("user") || "null");

// // // // // //   const isAdmin = currentUser?.role === "admin";

// // // // // //   const { cartItems } = useCart();
// // // // // //   const [wishlistCount, setWishlistCount] = useState(0);
// // // // // //   const nav = useNavigate();

// // // // // //   useEffect(() => {
// // // // // //     if (!isAdmin) {
// // // // // //       const raw = localStorage.getItem("wishlist");
// // // // // //       const list = raw ? JSON.parse(raw) : [];
// // // // // //       setWishlistCount(list.length);
// // // // // //     }
// // // // // //   }, [cartItems, isAdmin]);

// // // // // //   const handleLogout = () => {
// // // // // //     logout();
// // // // // //     nav("/login");
// // // // // //   };

// // // // // //   return (
// // // // // //     <nav style={navStyle}>
// // // // // //       {/* LOGO */}
// // // // // //       <div style={logo} onClick={() => nav("/home")}>
// // // // // //         GEETA<span style={{ color: "#fbbf24" }}>SHOP</span>
// // // // // //       </div>

// // // // // //       {/* LINKS */}
// // // // // //       <div style={center}>
// // // // // //         <NavLink to="/home" label="Home" />
// // // // // //         <NavLink to="/products" label="Products" />

// // // // // //         {/* 🔥 ROLE BASED LINK */}
// // // // // //         {isAdmin ? (
// // // // // //           <NavLink to="/admin/add-product" label="Add Product ➕" />
// // // // // //         ) : (
// // // // // //           <NavLink
// // // // // //             to="/wishlist"
// // // // // //             label="Wishlist ❤️"
// // // // // //             count={wishlistCount}
// // // // // //           />
// // // // // //         )}

// // // // // //         {/* CART – BOTH */}
// // // // // //         <NavLink
// // // // // //           to="/cart"
// // // // // //           label="Cart 🛒"
// // // // // //           count={cartItems.length}
// // // // // //         />
// // // // // //       </div>

// // // // // //       {/* USER INFO */}
// // // // // //       <div style={right}>
// // // // // //         {currentUser && (
// // // // // //           <span style={userText}>
// // // // // //             Hi, <b>{currentUser.name || "User"}</b>
// // // // // //           </span>
// // // // // //         )}
// // // // // //         <button onClick={handleLogout} style={logoutBtn}>
// // // // // //           Logout
// // // // // //         </button>
// // // // // //       </div>
// // // // // //     </nav>
// // // // // //   );
// // // // // // }

// // // // // // /* ---------------- SUB COMPONENT ---------------- */

// // // // // // function NavLink({ to, label, count }) {
// // // // // //   return (
// // // // // //     <Link to={to} style={link}>
// // // // // //       {label}
// // // // // //       {count > 0 && <span style={badge}>{count}</span>}
// // // // // //     </Link>
// // // // // //   );
// // // // // // }

// // // // // // /* ---------------- STYLES ---------------- */

// // // // // // const navStyle = {
// // // // // //   height: 64,
// // // // // //   display: "flex",
// // // // // //   alignItems: "center",
// // // // // //   justifyContent: "space-between",
// // // // // //   padding: "0 24px",
// // // // // //   background: "#1d3557",
// // // // // //   color: "white",
// // // // // //   boxShadow: "0 4px 12px rgba(0,0,0,0.25)",
// // // // // //   position: "sticky",
// // // // // //   top: 0,
// // // // // //   zIndex: 100,
// // // // // // };

// // // // // // const logo = {
// // // // // //   fontSize: 22,
// // // // // //   fontWeight: 900,
// // // // // //   cursor: "pointer",
// // // // // // };

// // // // // // const center = {
// // // // // //   display: "flex",
// // // // // //   alignItems: "center",
// // // // // //   gap: 22,
// // // // // // };

// // // // // // const right = {
// // // // // //   display: "flex",
// // // // // //   alignItems: "center",
// // // // // //   gap: 12,
// // // // // // };

// // // // // // const link = {
// // // // // //   color: "white",
// // // // // //   textDecoration: "none",
// // // // // //   fontWeight: 500,
// // // // // //   position: "relative",
// // // // // // };

// // // // // // const badge = {
// // // // // //   marginLeft: 6,
// // // // // //   padding: "2px 8px",
// // // // // //   borderRadius: 999,
// // // // // //   background: "#fbbf24",
// // // // // //   color: "#1f2937",
// // // // // //   fontSize: 11,
// // // // // //   fontWeight: 800,
// // // // // // };

// // // // // // const userText = {
// // // // // //   fontSize: 13,
// // // // // // };

// // // // // // const logoutBtn = {
// // // // // //   padding: "6px 14px",
// // // // // //   borderRadius: 999,
// // // // // //   border: "1px solid rgba(255,255,255,0.4)",
// // // // // //   background: "transparent",
// // // // // //   color: "white",
// // // // // //   cursor: "pointer",
// // // // // //   fontSize: 13,
// // // // // //   fontWeight: 600,
// // // // // // };
// // // // // import React, { useContext, useEffect, useState } from "react";
// // // // // import { Link, useNavigate } from "react-router-dom";
// // // // // import { AuthContext } from "../AuthContext";
// // // // // import { useCart } from "../hooks/CartContext";

// // // // // export default function Navbar() {
// // // // //   const { user, logout } = useContext(AuthContext);
// // // // //   const navigate = useNavigate();
// // // // //   const { cartItems } = useCart();

// // // // //   // 🔥 fallback for refresh
// // // // //   const currentUser =
// // // // //     user || JSON.parse(localStorage.getItem("user") || "null");

// // // // //   const isAdmin = currentUser?.role === "admin";

// // // // //   const [wishlistCount, setWishlistCount] = useState(0);

// // // // //   useEffect(() => {
// // // // //     if (!isAdmin) {
// // // // //       const raw = localStorage.getItem("wishlist");
// // // // //       const list = raw ? JSON.parse(raw) : [];
// // // // //       setWishlistCount(list.length);
// // // // //     }
// // // // //   }, [cartItems, isAdmin]);

// // // // //   const handleLogout = () => {
// // // // //     logout();
// // // // //     localStorage.clear();
// // // // //     navigate("/login");
// // // // //   };

// // // // //   return (
// // // // //     <nav style={navStyle}>
// // // // //       {/* LOGO */}
// // // // //       <div
// // // // //         style={logo}
// // // // //         onClick={() =>
// // // // //           isAdmin ? navigate("/admin/dashboard") : navigate("/home")
// // // // //         }
// // // // //       >
// // // // //         GEETA<span style={{ color: "#fbbf24" }}>SHOP</span>
// // // // //       </div>

// // // // //       {/* NAV LINKS */}
// // // // //       <div style={center}>
// // // // //         {isAdmin ? (
// // // // //           <>
// // // // //             <NavLink to="/admin/dashboard" label="Dashboard" />
// // // // //             <NavLink to="/products" label="Products" />
// // // // //             <NavLink to="/admin/add-product" label="Add Product ➕" />
// // // // //             <NavLink to="/cart" label="Cart 🛒" count={cartItems.length} />
// // // // //           </>
// // // // //         ) : (
// // // // //           <>
// // // // //             <NavLink to="/home" label="Home" />
// // // // //             <NavLink to="/products" label="Products" />
// // // // //             <NavLink
// // // // //               to="/wishlist"
// // // // //               label="Wishlist ❤️"
// // // // //               count={wishlistCount}
// // // // //             />
// // // // //             <NavLink
// // // // //               to="/cart"
// // // // //               label="Cart 🛒"
// // // // //               count={cartItems.length}
// // // // //             />
// // // // //           </>
// // // // //         )}
// // // // //       </div>

// // // // //       {/* USER INFO */}
// // // // //       <div style={right}>
// // // // //         {currentUser && (
// // // // //           <span style={userText}>
// // // // //             Hi, <b>{currentUser.name || "User"}</b>
// // // // //           </span>
// // // // //         )}
// // // // //         <button onClick={handleLogout} style={logoutBtn}>
// // // // //           Logout
// // // // //         </button>
// // // // //       </div>
// // // // //     </nav>
// // // // //   );
// // // // // }

// // // // // /* ---------------- SUB COMPONENT ---------------- */

// // // // // function NavLink({ to, label, count }) {
// // // // //   return (
// // // // //     <Link to={to} style={link}>
// // // // //       {label}
// // // // //       {count > 0 && <span style={badge}>{count}</span>}
// // // // //     </Link>
// // // // //   );
// // // // // }

// // // // // /* ---------------- STYLES ---------------- */

// // // // // const navStyle = {
// // // // //   height: 64,
// // // // //   display: "flex",
// // // // //   alignItems: "center",
// // // // //   justifyContent: "space-between",
// // // // //   padding: "0 24px",
// // // // //   background: "#1d3557",
// // // // //   color: "white",
// // // // //   boxShadow: "0 4px 12px rgba(0,0,0,0.25)",
// // // // //   position: "sticky",
// // // // //   top: 0,
// // // // //   zIndex: 100,
// // // // // };

// // // // // const logo = {
// // // // //   fontSize: 22,
// // // // //   fontWeight: 900,
// // // // //   cursor: "pointer",
// // // // // };

// // // // // const center = {
// // // // //   display: "flex",
// // // // //   alignItems: "center",
// // // // //   gap: 22,
// // // // // };

// // // // // const right = {
// // // // //   display: "flex",
// // // // //   alignItems: "center",
// // // // //   gap: 12,
// // // // // };

// // // // // const link = {
// // // // //   color: "white",
// // // // //   textDecoration: "none",
// // // // //   fontWeight: 500,
// // // // //   position: "relative",
// // // // // };

// // // // // const badge = {
// // // // //   marginLeft: 6,
// // // // //   padding: "2px 8px",
// // // // //   borderRadius: 999,
// // // // //   background: "#fbbf24",
// // // // //   color: "#1f2937",
// // // // //   fontSize: 11,
// // // // //   fontWeight: 800,
// // // // // };

// // // // // const userText = {
// // // // //   fontSize: 13,
// // // // // };

// // // // // const logoutBtn = {
// // // // //   padding: "6px 14px",
// // // // //   borderRadius: 999,
// // // // //   border: "1px solid rgba(255,255,255,0.4)",
// // // // //   background: "transparent",
// // // // //   color: "white",
// // // // //   cursor: "pointer",
// // // // //   fontSize: 13,
// // // // //   fontWeight: 600,
// // // // // };

// // // // import React, { useContext } from "react";
// // // // import { Link, useNavigate } from "react-router-dom";
// // // // import { AuthContext } from "../AuthContext";
// // // // import { useCart } from "../hooks/CartContext";

// // // // export default function Navbar() {
// // // //   const { user, logout } = useContext(AuthContext);
// // // //   const { cartItems } = useCart();
// // // //   const navigate = useNavigate();

// // // //   const isAdmin = user?.role === "admin";

// // // //   const handleLogout = () => {
// // // //     logout();
// // // //     navigate("/login");
// // // //   };

// // // //   return (
// // // //     <nav style={nav}>
// // // //       <b onClick={() => navigate(isAdmin ? "/admin/dashboard" : "/home")}>
// // // //         GEETASHOP
// // // //       </b>

// // // //       <div style={{ display: "flex", gap: 20 }}>
// // // //         <Link to={isAdmin ? "/admin/dashboard" : "/home"}>Home</Link>
// // // //         <Link to="/products">Products</Link>

// // // //         {isAdmin ? (
// // // //           <Link to="/admin/add-product">Add Product ➕</Link>
// // // //         ) : (
// // // //           <Link to="/wishlist">Wishlist ❤️</Link>
// // // //         )}

// // // //         <Link to="/cart">Cart 🛒 ({cartItems.length})</Link>
// // // //       </div>

// // // //       <button onClick={handleLogout}>Logout</button>
// // // //     </nav>
// // // //   );
// // // // }

// // // // const nav = {
// // // //   display: "flex",
// // // //   justifyContent: "space-between",
// // // //   padding: 16,
// // // //   background: "#1d3557",
// // // //   color: "white",
// // // // };
// // // import React, { useContext, useEffect, useState } from "react";
// // // import { Link, useNavigate } from "react-router-dom";
// // // import { AuthContext } from "../AuthContext";
// // // import { useCart } from "../hooks/CartContext";

// // // export default function Navbar() {
// // //   const { user, logout } = useContext(AuthContext);
// // //   const { cartItems } = useCart();
// // //   const navigate = useNavigate();

// // //   // refresh-safe user
// // //   const currentUser =
// // //     user || JSON.parse(localStorage.getItem("user") || "null");

// // //   const isAdmin = currentUser?.role === "admin";
// // //   const [wishlistCount, setWishlistCount] = useState(0);

// // //   useEffect(() => {
// // //     if (!isAdmin) {
// // //       const raw = localStorage.getItem("wishlist");
// // //       const list = raw ? JSON.parse(raw) : [];
// // //       setWishlistCount(list.length);
// // //     }
// // //   }, [cartItems, isAdmin]);

// // //   const handleLogout = () => {
// // //     logout();
// // //     localStorage.clear();
// // //     navigate("/login");
// // //   };

// // //   return (
// // //     <nav style={styles.nav}>
// // //       {/* LOGO */}
// // //       <div
// // //         style={styles.logo}
// // //         onClick={() =>
// // //           navigate(isAdmin ? "/admin/dashboard" : "/home")
// // //         }
// // //       >
// // //         GEETA<span style={{ color: "#fbbf24" }}>SHOP</span>
// // //       </div>

// // //       {/* LINKS */}
// // //       <div style={styles.center}>
// // //         {isAdmin ? (
// // //           <>
// // //             <NavLink to="/admin/dashboard" label="Home" />
// // //             <NavLink to="/products" label="Products" />
// // //             <NavLink to="/admin/add-product" label="Add Product ➕" />
// // //             <NavLink to="/admin/orders" label="Orders" />
// // //           </>
// // //         ) : (
// // //           <>
// // //             <NavLink to="/home" label="Home" />
// // //             <NavLink to="/products" label="Products" />
// // //             <NavLink
// // //               to="/wishlist"
// // //               label="Wishlist ❤️"
// // //               count={wishlistCount}
// // //             />
// // //             <NavLink
// // //               to="/cart"
// // //               label="Cart 🛒"
// // //               count={cartItems.length}
// // //             />
// // //           </>
// // //         )}
// // //       </div>

// // //       {/* USER */}
// // //       <div style={styles.right}>
// // //         {currentUser && (
// // //           <span style={styles.userText}>
// // //             Hi, <b>{currentUser.name || "User"}</b>
// // //           </span>
// // //         )}
// // //         <button onClick={handleLogout} style={styles.logout}>
// // //           Logout
// // //         </button>
// // //       </div>
// // //     </nav>
// // //   );
// // // }

// // // /* -------- SUB COMPONENT -------- */
// // // function NavLink({ to, label, count }) {
// // //   return (
// // //     <Link to={to} style={styles.link}>
// // //       {label}
// // //       {count > 0 && <span style={styles.badge}>{count}</span>}
// // //     </Link>
// // //   );
// // // }

// // // /* -------- STYLES -------- */
// // // const styles = {
// // //   nav: {
// // //     height: 64,
// // //     display: "flex",
// // //     alignItems: "center",
// // //     justifyContent: "space-between",
// // //     padding: "0 24px",
// // //     background: "#1d3557",
// // //     color: "white",
// // //     position: "sticky",
// // //     top: 0,
// // //     zIndex: 100,
// // //   },
// // //   logo: {
// // //     fontSize: 22,
// // //     fontWeight: 900,
// // //     cursor: "pointer",
// // //   },
// // //   center: {
// // //     display: "flex",
// // //     gap: 22,
// // //     alignItems: "center",
// // //   },
// // //   right: {
// // //     display: "flex",
// // //     gap: 12,
// // //     alignItems: "center",
// // //   },
// // //   link: {
// // //     color: "white",
// // //     textDecoration: "none",
// // //     fontWeight: 500,
// // //     position: "relative",
// // //   },
// // //   badge: {
// // //     marginLeft: 6,
// // //     padding: "2px 8px",
// // //     borderRadius: 999,
// // //     background: "#fbbf24",
// // //     color: "#1f2937",
// // //     fontSize: 11,
// // //     fontWeight: 800,
// // //   },
// // //   userText: {
// // //     fontSize: 13,
// // //   },
// // //   logout: {
// // //     padding: "6px 14px",
// // //     borderRadius: 999,
// // //     border: "1px solid rgba(255,255,255,0.4)",
// // //     background: "transparent",
// // //     color: "white",
// // //     cursor: "pointer",
// // //     fontSize: 13,
// // //     fontWeight: 600,
// // //   },
// // // };
// // import React, { useContext, useEffect, useState } from "react";
// // import { Link, useNavigate } from "react-router-dom";
// // import { AuthContext } from "../AuthContext";
// // import { useCart } from "../hooks/CartContext";

// // export default function Navbar() {
// //   const { user, logout } = useContext(AuthContext);
// //   const { cartItems } = useCart();
// //   const navigate = useNavigate();

// //   // 🔒 refresh-safe user
// //   const currentUser =
// //     user || JSON.parse(localStorage.getItem("user") || "null");

// //   const isAdmin = currentUser?.role === "admin";
// //   const [wishlistCount, setWishlistCount] = useState(0);

// //   useEffect(() => {
// //     if (!isAdmin) {
// //       const raw = localStorage.getItem("wishlist");
// //       const list = raw ? JSON.parse(raw) : [];
// //       setWishlistCount(list.length);
// //     }
// //   }, [cartItems, isAdmin]);

// //   const handleLogout = () => {
// //     logout();
// //     localStorage.clear();
// //     navigate("/login");
// //   };

// //   return (
// //     <nav style={styles.nav}>
// //       {/* LOGO */}
// //       <div
// //         style={styles.logo}
// //         onClick={() =>
// //           navigate(isAdmin ? "/admin/dashboard" : "/home")
// //         }
// //       >
// //         GEETA<span style={{ color: "#fbbf24" }}>SHOP</span>
// //       </div>

// //       {/* LINKS */}
// //       <div style={styles.center}>
// //         {isAdmin ? (
// //           <>
// //             <NavLink to="/admin/dashboard" label="Home" />
// //             <NavLink to="/admin/products" label="Products" />
// //             <NavLink to="/admin/add-product" label="Add Product ➕" />
// //             <NavLink to="/admin/orders" label="Orders" />
// //           </>
// //         ) : (
// //           <>
// //             <NavLink to="/home" label="Home" />
// //             <NavLink to="/products" label="Products" />
// //             <NavLink
// //               to="/wishlist"
// //               label="Wishlist ❤️"
// //               count={wishlistCount}
// //             />
// //             <NavLink
// //               to="/cart"
// //               label="Cart 🛒"
// //               count={cartItems.length}
// //             />
// //           </>
// //         )}
// //       </div>

// //       {/* USER */}
// //       <div style={styles.right}>
// //         {currentUser && (
// //           <span style={styles.userText}>
// //             Hi, <b>{currentUser.name || "User"}</b>
// //           </span>
// //         )}
// //         <button onClick={handleLogout} style={styles.logout}>
// //           Logout
// //         </button>
// //       </div>
// //     </nav>
// //   );
// // }

// // /* ---------- SUB COMPONENT ---------- */
// // function NavLink({ to, label, count }) {
// //   return (
// //     <Link to={to} style={styles.link}>
// //       {label}
// //       {count > 0 && <span style={styles.badge}>{count}</span>}
// //     </Link>
// //   );
// // }

// // /* ---------- STYLES ---------- */
// // const styles = {
// //   nav: {
// //     height: 64,
// //     display: "flex",
// //     alignItems: "center",
// //     justifyContent: "space-between",
// //     padding: "0 24px",
// //     background: "#1d3557",
// //     color: "white",
// //     position: "sticky",
// //     top: 0,
// //     zIndex: 100,
// //     boxShadow: "0 4px 12px rgba(0,0,0,0.25)",
// //   },
// //   logo: {
// //     fontSize: 22,
// //     fontWeight: 900,
// //     cursor: "pointer",
// //   },
// //   center: {
// //     display: "flex",
// //     gap: 22,
// //     alignItems: "center",
// //   },
// //   right: {
// //     display: "flex",
// //     gap: 12,
// //     alignItems: "center",
// //   },
// //   link: {
// //     color: "white",
// //     textDecoration: "none",
// //     fontWeight: 500,
// //     position: "relative",
// //   },
// //   badge: {
// //     marginLeft: 6,
// //     padding: "2px 8px",
// //     borderRadius: 999,
// //     background: "#fbbf24",
// //     color: "#1f2937",
// //     fontSize: 11,
// //     fontWeight: 800,
// //   },
// //   userText: {
// //     fontSize: 13,
// //   },
// //   logout: {
// //     padding: "6px 14px",
// //     borderRadius: 999,
// //     border: "1px solid rgba(255,255,255,0.4)",
// //     background: "transparent",
// //     color: "white",
// //     cursor: "pointer",
// //     fontSize: 13,
// //     fontWeight: 600,
// //   },
// // };
// import React, { useContext, useEffect, useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { AuthContext } from "../AuthContext";
// import { useCart } from "../hooks/CartContext";

// export default function Navbar() {
//   const { user, logout } = useContext(AuthContext);
//   const { cartItems } = useCart();
//   const navigate = useNavigate();

//   // 🔐 refresh safe user
//   const currentUser =
//     user || JSON.parse(localStorage.getItem("user") || "null");

//   const isAdmin = currentUser?.role === "admin";
//   const [wishlistCount, setWishlistCount] = useState(0);

//   useEffect(() => {
//     if (!isAdmin) {
//       const raw = localStorage.getItem("wishlist");
//       const list = raw ? JSON.parse(raw) : [];
//       setWishlistCount(list.length);
//     }
//   }, [cartItems, isAdmin]);

//   const handleLogout = () => {
//     logout();
//     localStorage.clear();
//     navigate("/login");
//   };

//   return (
//     <nav style={styles.nav}>
//       {/* LOGO */}
//       <div
//         style={styles.logo}
//         onClick={() =>
//           navigate(isAdmin ? "/admin/dashboard" : "/home")
//         }
//       >
//         GEETA<span style={{ color: "#fbbf24" }}>SHOP</span>
//       </div>

//       {/* NAV LINKS */}
//       <div style={styles.center}>
//         {isAdmin ? (
//           <>
//             {/* ===== ADMIN ===== */}
//             <NavLink to="/admin/dashboard" label="Dashboard" />
//             <NavLink to="/admin/products" label="Products" />
//             <NavLink to="/admin/add-product" label="Add Product ➕" />
//             <NavLink to="/admin/orders" label="Orders" />
//           </>
//         ) : (
//           <>
//             {/* ===== USER ===== */}
//             <NavLink to="/home" label="Home" />
//             <NavLink to="/products" label="Products" />
//             <NavLink to="/orders" label="My Orders 📦" /> {/* 🔥 NEW */}
//             <NavLink
//               to="/wishlist"
//               label="Wishlist ❤️"
//               count={wishlistCount}
//             />
//             <NavLink
//               to="/cart"
//               label="Cart 🛒"
//               count={cartItems.length}
//             />
//           </>
//         )}
//       </div>

//       {/* USER INFO */}
//       <div style={styles.right}>
//         {currentUser && (
//           <span style={styles.userText}>
//             Hi, <b>{currentUser.name || "User"}</b>
//           </span>
//         )}
//         <button onClick={handleLogout} style={styles.logout}>
//           Logout
//         </button>
//       </div>
//     </nav>
//   );
// }

// /* ===== SUB COMPONENT ===== */
// function NavLink({ to, label, count }) {
//   return (
//     <Link to={to} style={styles.link}>
//       {label}
//       {count > 0 && <span style={styles.badge}>{count}</span>}
//     </Link>
//   );
// }

// /* ===== STYLES ===== */
// const styles = {
//   nav: {
//     height: 64,
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "space-between",
//     padding: "0 24px",
//     background: "#1d3557",
//     color: "white",
//     position: "sticky",
//     top: 0,
//     zIndex: 100,
//     boxShadow: "0 4px 12px rgba(0,0,0,0.25)",
//   },
//   logo: {
//     fontSize: 22,
//     fontWeight: 900,
//     cursor: "pointer",
//   },
//   center: {
//     display: "flex",
//     gap: 22,
//     alignItems: "center",
//   },
//   right: {
//     display: "flex",
//     gap: 12,
//     alignItems: "center",
//   },
//   link: {
//     color: "white",
//     textDecoration: "none",
//     fontWeight: 500,
//     position: "relative",
//   },
//   badge: {
//     marginLeft: 6,
//     padding: "2px 8px",
//     borderRadius: 999,
//     background: "#fbbf24",
//     color: "#1f2937",
//     fontSize: 11,
//     fontWeight: 800,
//   },
//   userText: {
//     fontSize: 13,
//   },
//   logout: {
//     padding: "6px 14px",
//     borderRadius: 999,
//     border: "1px solid rgba(255,255,255,0.4)",
//     background: "transparent",
//     color: "white",
//     cursor: "pointer",
//     fontSize: 13,
//     fontWeight: 600,
//   },
// };
import React, { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../AuthContext";
import { useCart } from "../hooks/CartContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const { cartItems } = useCart();
  const navigate = useNavigate();

  // 🔐 refresh-safe user
  const currentUser =
    user || JSON.parse(localStorage.getItem("user") || "null");

  // ✅ STRICT admin check
  const isAdmin = currentUser?.role === "admin";

  const [wishlistCount, setWishlistCount] = useState(0);

  useEffect(() => {
    const raw = localStorage.getItem("wishlist");
    const list = raw ? JSON.parse(raw) : [];
    setWishlistCount(list.length);
  }, [cartItems]);

  const handleLogout = () => {
    logout();
    localStorage.clear();
    navigate("/login");
  };

  return (
    <nav style={styles.nav}>
      {/* LOGO */}
      <div
        style={styles.logo}
        onClick={() =>
          navigate(isAdmin ? "/admin/dashboard" : "/home")
        }
      >
        GEETA<span style={{ color: "#fbbf24" }}>SHOP</span>
      </div>

      {/* LINKS */}
      <div style={styles.center}>
        {isAdmin ? (
          <>
            {/* ===== ADMIN ===== */}
            <NavLink to="/admin/dashboard" label="Dashboard" />
            <NavLink to="/admin/products" label="Products" />
            <NavLink to="/admin/add-product" label="Add Product ➕" />
            <NavLink to="/admin/orders" label="Orders" />
          </>
        ) : (
          <>
            {/* ===== USER ===== */}
            <NavLink to="/home" label="Home" />
            <NavLink to="/products" label="Products" />

            {/* 🔥 THIS WAS MISSING */}
            <NavLink to="/orders" label="My Orders 📦" />

            <NavLink
              to="/wishlist"
              label="Wishlist ❤️"
              count={wishlistCount}
            />
            <NavLink
              to="/cart"
              label="Cart 🛒"
              count={cartItems.length}
            />
          </>
        )}
      </div>

      {/* USER */}
      <div style={styles.right}>
        {currentUser && (
          <span style={styles.userText}>
            Hi, <b>{currentUser.name || "User"}</b>
          </span>
        )}
        <button onClick={handleLogout} style={styles.logout}>
          Logout
        </button>
      </div>
    </nav>
  );
}

/* ===== SUB COMPONENT ===== */
function NavLink({ to, label, count }) {
  return (
    <Link to={to} style={styles.link}>
      {label}
      {count > 0 && <span style={styles.badge}>{count}</span>}
    </Link>
  );
}

/* ===== STYLES ===== */
const styles = {
  nav: {
    height: 64,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 24px",
    background: "#1d3557",
    color: "white",
    position: "sticky",
    top: 0,
    zIndex: 100,
    boxShadow: "0 4px 12px rgba(0,0,0,0.25)",
  },
  logo: {
    fontSize: 22,
    fontWeight: 900,
    cursor: "pointer",
  },
  center: {
    display: "flex",
    gap: 22,
    alignItems: "center",
  },
  right: {
    display: "flex",
    gap: 12,
    alignItems: "center",
  },
  link: {
    color: "white",
    textDecoration: "none",
    fontWeight: 500,
    position: "relative",
  },
  badge: {
    marginLeft: 6,
    padding: "2px 8px",
    borderRadius: 999,
    background: "#fbbf24",
    color: "#1f2937",
    fontSize: 11,
    fontWeight: 800,
  },
  userText: {
    fontSize: 13,
  },
  logout: {
    padding: "6px 14px",
    borderRadius: 999,
    border: "1px solid rgba(255,255,255,0.4)",
    background: "transparent",
    color: "white",
    cursor: "pointer",
    fontSize: 13,
    fontWeight: 600,
  },
};
