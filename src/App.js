// // // // // // import React from "react";
// // // // // // import {
// // // // // //   BrowserRouter,
// // // // // //   Routes,
// // // // // //   Route,
// // // // // //   useLocation,
// // // // // // } from "react-router-dom";

// // // // // // /* ---------- COMMON ---------- */
// // // // // // import Navbar from "./components/Navbar";
// // // // // // import Landing from "./components/Landing";
// // // // // // import Home from "./components/Home";
// // // // // // import Login from "./components/Login";
// // // // // // import Signup from "./components/Signup";
// // // // // // import ProductsPage from "./components/ProductsPage";
// // // // // // import CartPage from "./components/CartPage";

// // // // // // /* ---------- USER UI ---------- */
// // // // // // import CheckoutPage from "./components/UI/CheckoutPage";
// // // // // // import MyOrdersPage from "./components/UI/MyOrdersPage";
// // // // // // import WishlistPage from "./components/UI/WishlistPage";
// // // // // // import ReturnPolicy from "./components/UI/ReturnPolicy";

// // // // // // /* ---------- ADMIN ---------- */
// // // // // // import AdminLogin from "./components/AdminLogin";
// // // // // // import AdminDashboard from "./components/AdminDashboard";
// // // // // // import AdminOrdersPage from "./components/UI/AdminOrdersPage";

// // // // // // /* ---------- ROUTE GUARDS ---------- */
// // // // // // import PrivateRoute from "./components/PrivateRoute";
// // // // // // import AdminPrivateRoute from "./components/UI/AdminPrivateRoute";

// // // // // // /* ---------- CONTEXT ---------- */
// // // // // // import { AuthProvider } from "./AuthContext";
// // // // // // import { CartProvider } from "./hooks/CartContext";

// // // // // // /* ---------- LAYOUT ---------- */
// // // // // // function AppLayout() {
// // // // // //   const location = useLocation();

// // // // // //   const hideNavbarRoutes = ["/", "/login", "/signup", "/admin"];
// // // // // //   const hideNavbar = hideNavbarRoutes.includes(location.pathname);

// // // // // //   return (
// // // // // //     <>
// // // // // //       {!hideNavbar && <Navbar />}

// // // // // //       <Routes>
// // // // // //         {/* -------- PUBLIC -------- */}
// // // // // //         <Route path="/" element={<Landing />} />
// // // // // //         <Route path="/login" element={<Login />} />
// // // // // //         <Route path="/signup" element={<Signup />} />

// // // // // //         {/* -------- USER -------- */}
// // // // // //         <Route
// // // // // //           path="/home"
// // // // // //           element={
// // // // // //             <PrivateRoute>
// // // // // //               <Home />
// // // // // //             </PrivateRoute>
// // // // // //           }
// // // // // //         />

// // // // // //         <Route
// // // // // //           path="/products"
// // // // // //           element={
// // // // // //             <PrivateRoute>
// // // // // //               <ProductsPage />
// // // // // //             </PrivateRoute>
// // // // // //           }
// // // // // //         />

// // // // // //         <Route
// // // // // //           path="/cart"
// // // // // //           element={
// // // // // //             <PrivateRoute>
// // // // // //               <CartPage />
// // // // // //             </PrivateRoute>
// // // // // //           }
// // // // // //         />

// // // // // //         <Route
// // // // // //           path="/wishlist"
// // // // // //           element={
// // // // // //             <PrivateRoute>
// // // // // //               <WishlistPage />
// // // // // //             </PrivateRoute>
// // // // // //           }
// // // // // //         />

// // // // // //         <Route
// // // // // //           path="/checkout"
// // // // // //           element={
// // // // // //             <PrivateRoute>
// // // // // //               <CheckoutPage />
// // // // // //             </PrivateRoute>
// // // // // //           }
// // // // // //         />

// // // // // //         <Route
// // // // // //           path="/orders"
// // // // // //           element={
// // // // // //             <PrivateRoute>
// // // // // //               <MyOrdersPage />
// // // // // //             </PrivateRoute>
// // // // // //           }
// // // // // //         />

// // // // // //         <Route
// // // // // //           path="/return-policy"
// // // // // //           element={
// // // // // //             <PrivateRoute>
// // // // // //               <ReturnPolicy />
// // // // // //             </PrivateRoute>
// // // // // //           }
// // // // // //         />

// // // // // //         {/* -------- ADMIN -------- */}
// // // // // //         <Route path="/admin" element={<AdminLogin />} />
// // // // // //         <Route path="/admin/dashboard\" element={<AdminDashboard />} />


// // // // // //         <Route
// // // // // //           path="/admin/dashboard"
// // // // // //           element={
// // // // // //             <AdminPrivateRoute>
// // // // // //               <AdminDashboard />
// // // // // //             </AdminPrivateRoute>
// // // // // //           }
// // // // // //         />

// // // // // //         <Route
// // // // // //           path="/admin/orders"
// // // // // //           element={
// // // // // //             <AdminPrivateRoute>
// // // // // //               <AdminOrdersPage />
// // // // // //             </AdminPrivateRoute>
// // // // // //           }
// // // // // //         />
// // // // // //       </Routes>
// // // // // //     </>
// // // // // //   );
// // // // // // }

// // // // // // /* ---------- ROOT ---------- */
// // // // // // export default function App() {
// // // // // //   return (
// // // // // //     <BrowserRouter>
// // // // // //       <AuthProvider>
// // // // // //         <CartProvider>
// // // // // //           <AppLayout />
// // // // // //         </CartProvider>
// // // // // //       </AuthProvider>
// // // // // //     </BrowserRouter>
// // // // // //   );
// // // // // // }

// // // // // import React from "react";
// // // // // import {
// // // // //   BrowserRouter,
// // // // //   Routes,
// // // // //   Route,
// // // // //   useLocation,
// // // // // } from "react-router-dom";

// // // // // /* ---------- COMMON ---------- */
// // // // // import Navbar from "./components/Navbar";
// // // // // import Landing from "./components/Landing";
// // // // // import Home from "./components/Home";
// // // // // import Login from "./components/Login";
// // // // // import Signup from "./components/Signup";
// // // // // import ProductsPage from "./components/ProductsPage";
// // // // // import CartPage from "./components/CartPage";

// // // // // /* ---------- USER UI ---------- */
// // // // // import CheckoutPage from "./components/UI/CheckoutPage";
// // // // // import MyOrdersPage from "./components/UI/MyOrdersPage";
// // // // // import WishlistPage from "./components/UI/WishlistPage";
// // // // // import ReturnPolicy from "./components/UI/ReturnPolicy";

// // // // // /* ---------- ADMIN ---------- */
// // // // // import AdminLogin from "./components/AdminLogin";
// // // // // import AdminDashboard from "./components/AdminDashboard";
// // // // // import AdminOrdersPage from "./components/UI/AdminOrdersPage";
// // // // // import AdminProducts from "./components/UI/AdminProducts";

// // // // // /* ---------- ROUTE GUARDS ---------- */
// // // // // import PrivateRoute from "./components/PrivateRoute";
// // // // // import AdminPrivateRoute from "./components/UI/AdminPrivateRoute";

// // // // // /* ---------- CONTEXT ---------- */
// // // // // import { AuthProvider } from "./AuthContext";
// // // // // import { CartProvider } from "./hooks/CartContext";

// // // // // /* ---------- LAYOUT ---------- */
// // // // // function AppLayout() {
// // // // //   const location = useLocation();

// // // // //   const hideNavbarRoutes = ["/", "/login", "/signup", "/admin"];
// // // // //   const hideNavbar = hideNavbarRoutes.includes(location.pathname);

// // // // //   return (
// // // // //     <>
// // // // //       {!hideNavbar && <Navbar />}

// // // // //       <Routes>
// // // // //         {/* -------- PUBLIC -------- */}
// // // // //         <Route path="/" element={<Landing />} />
// // // // //         <Route path="/login" element={<Login />} />
// // // // //         <Route path="/signup" element={<Signup />} />

// // // // //         {/* -------- USER -------- */}
// // // // //         <Route
// // // // //           path="/home"
// // // // //           element={
// // // // //             <PrivateRoute>
// // // // //               <Home />
// // // // //             </PrivateRoute>
// // // // //           }
// // // // //         />

// // // // //         <Route
// // // // //           path="/products"
// // // // //           element={
// // // // //             <PrivateRoute>
// // // // //               <ProductsPage />
// // // // //             </PrivateRoute>
// // // // //           }
// // // // //         />

// // // // //         <Route
// // // // //           path="/cart"
// // // // //           element={
// // // // //             <PrivateRoute>
// // // // //               <CartPage />
// // // // //             </PrivateRoute>
// // // // //           }
// // // // //         />

// // // // //         <Route
// // // // //           path="/wishlist"
// // // // //           element={
// // // // //             <PrivateRoute>
// // // // //               <WishlistPage />
// // // // //             </PrivateRoute>
// // // // //           }
// // // // //         />

// // // // //         <Route
// // // // //           path="/checkout"
// // // // //           element={
// // // // //             <PrivateRoute>
// // // // //               <CheckoutPage />
// // // // //             </PrivateRoute>
// // // // //           }
// // // // //         />

// // // // //         <Route
// // // // //           path="/orders"
// // // // //           element={
// // // // //             <PrivateRoute>
// // // // //               <MyOrdersPage />
// // // // //             </PrivateRoute>
// // // // //           }
// // // // //         />

// // // // //         <Route
// // // // //           path="/return-policy"
// // // // //           element={
// // // // //             <PrivateRoute>
// // // // //               <ReturnPolicy />
// // // // //             </PrivateRoute>
// // // // //           }
// // // // //         />

// // // // //         {/* -------- ADMIN -------- */}
// // // // //         <Route path="/admin" element={<AdminLogin />} />

// // // // //         <Route
// // // // //           path="/admin/dashboard"
// // // // //           element={
// // // // //             <AdminPrivateRoute>
// // // // //               <AdminDashboard />
// // // // //             </AdminPrivateRoute>
// // // // //           }
// // // // //         />

// // // // //         <Route
// // // // //           path="/admin/products"
// // // // //           element={
// // // // //             <AdminPrivateRoute>
// // // // //               <AdminProducts />
// // // // //             </AdminPrivateRoute>
// // // // //           }
// // // // //         />

// // // // //         <Route
// // // // //           path="/admin/orders"
// // // // //           element={
// // // // //             <AdminPrivateRoute>
// // // // //               <AdminOrdersPage />
// // // // //             </AdminPrivateRoute>
// // // // //           }
// // // // //         />
// // // // //       </Routes>
// // // // //     </>
// // // // //   );
// // // // // }

// // // // // /* ---------- ROOT ---------- */
// // // // // export default function App() {
// // // // //   return (
// // // // //     <BrowserRouter>
// // // // //       <AuthProvider>
// // // // //         <CartProvider>
// // // // //           <AppLayout />
// // // // //         </CartProvider>
// // // // //       </AuthProvider>
// // // // //     </BrowserRouter>
// // // // //   );
// // // // // }
// // // // import React from "react";
// // // // import {
// // // //   BrowserRouter,
// // // //   Routes,
// // // //   Route,
// // // //   useLocation,
// // // // } from "react-router-dom";

// // // // /* ---------- COMMON ---------- */
// // // // import Navbar from "./components/Navbar";
// // // // import Landing from "./components/Landing";
// // // // import Home from "./components/Home";
// // // // import Login from "./components/Login";
// // // // import Signup from "./components/Signup";
// // // // import ProductsPage from "./components/ProductsPage";
// // // // import CartPage from "./components/CartPage";

// // // // /* ---------- USER UI ---------- */
// // // // import CheckoutPage from "./components/UI/CheckoutPage";
// // // // import MyOrdersPage from "./components/UI/MyOrdersPage";
// // // // import WishlistPage from "./components/UI/WishlistPage";
// // // // import ReturnPolicy from "./components/UI/ReturnPolicy";

// // // // /* ---------- ADMIN ---------- */
// // // // import AdminLogin from "./components/AdminLogin";
// // // // import AdminDashboard from "./components/AdminDashboard";
// // // // import AdminOrdersPage from "./components/UI/AdminOrdersPage";
// // // // import AdminProducts from "./components/UI/AdminProducts";

// // // // /* ---------- ROUTE GUARDS ---------- */
// // // // import PrivateRoute from "./components/PrivateRoute";
// // // // import AdminPrivateRoute from "./components/UI/AdminPrivateRoute";

// // // // /* ---------- CONTEXT ---------- */
// // // // import { AuthProvider } from "./AuthContext";
// // // // import { CartProvider } from "./hooks/CartContext";

// // // // /* ---------- LAYOUT ---------- */
// // // // function AppLayout() {
// // // //   const location = useLocation();

// // // //   // Navbar hide only on auth pages
// // // //   const hideNavbarRoutes = ["/", "/login", "/signup", "/admin"];
// // // //   const hideNavbar = hideNavbarRoutes.includes(location.pathname);

// // // //   return (
// // // //     <>
// // // //       {!hideNavbar && <Navbar />}

// // // //       <Routes>
// // // //         {/* ================= PUBLIC ================= */}
// // // //         <Route path="/" element={<Landing />} />
// // // //         <Route path="/login" element={<Login />} />
// // // //         <Route path="/signup" element={<Signup />} />

// // // //         {/* ================= USER ================= */}
// // // //         <Route
// // // //           path="/home"
// // // //           element={
// // // //             <PrivateRoute>
// // // //               <Home />
// // // //             </PrivateRoute>
// // // //           }
// // // //         />

// // // //         <Route
// // // //           path="/products"
// // // //           element={
// // // //             <PrivateRoute>
// // // //               <ProductsPage />
// // // //             </PrivateRoute>
// // // //           }
// // // //         />

// // // //         <Route
// // // //           path="/cart"
// // // //           element={
// // // //             <PrivateRoute>
// // // //               <CartPage />
// // // //             </PrivateRoute>
// // // //           }
// // // //         />

// // // //         <Route
// // // //           path="/wishlist"
// // // //           element={
// // // //             <PrivateRoute>
// // // //               <WishlistPage />
// // // //             </PrivateRoute>
// // // //           }
// // // //         />

// // // //         <Route
// // // //           path="/checkout"
// // // //           element={
// // // //             <PrivateRoute>
// // // //               <CheckoutPage />
// // // //             </PrivateRoute>
// // // //           }
// // // //         />

// // // //         <Route
// // // //           path="/orders"
// // // //           element={
// // // //             <PrivateRoute>
// // // //               <MyOrdersPage />
// // // //             </PrivateRoute>
// // // //           }
// // // //         />

// // // //         <Route
// // // //           path="/return-policy"
// // // //           element={
// // // //             <PrivateRoute>
// // // //               <ReturnPolicy />
// // // //             </PrivateRoute>
// // // //           }
// // // //         />

// // // //         {/* ================= ADMIN ================= */}
// // // //         {/* Admin Login */}
// // // //         <Route path="/admin" element={<AdminLogin />} />

// // // //         {/* Admin Dashboard */}
// // // //         <Route
// // // //           path="/admin/dashboard"
// // // //           element={
// // // //             <AdminPrivateRoute>
// // // //               <AdminDashboard />
// // // //             </AdminPrivateRoute>
// // // //           }
// // // //         />

// // // //         {/* Admin Add / Manage Products */}
// // // //         <Route
// // // //           path="/admin/products"
// // // //           element={
// // // //             <AdminPrivateRoute>
// // // //               <AdminProducts />
// // // //             </AdminPrivateRoute>
// // // //           }
// // // //         />

// // // //         {/* Admin Orders */}
// // // //         <Route
// // // //           path="/admin/orders"
// // // //           element={
// // // //             <AdminPrivateRoute>
// // // //               <AdminOrdersPage />
// // // //             </AdminPrivateRoute>
// // // //           }
// // // //         />
// // // //       </Routes>
// // // //     </>
// // // //   );
// // // // }

// // // // /* ---------- ROOT ---------- */
// // // // export default function App() {
// // // //   return (
// // // //     <BrowserRouter>
// // // //       <AuthProvider>
// // // //         <CartProvider>
// // // //           <AppLayout />
// // // //         </CartProvider>
// // // //       </AuthProvider>
// // // //     </BrowserRouter>
// // // //   );
// // // // }

// // // import React from "react";
// // // import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

// // // /* COMMON */
// // // import Navbar from "./components/Navbar";
// // // import Landing from "./components/Landing";
// // // import Home from "./components/Home";
// // // import Login from "./components/Login";
// // // import Signup from "./components/Signup";
// // // import ProductsPage from "./components/ProductsPage";
// // // import CartPage from "./components/CartPage";

// // // /* USER */
// // // import CheckoutPage from "./components/UI/CheckoutPage";
// // // import MyOrdersPage from "./components/UI/MyOrdersPage";
// // // import WishlistPage from "./components/UI/WishlistPage";

// // // /* ADMIN */
// // // import AdminLogin from "./components/AdminLogin";
// // // import AdminDashboard from "./components/AdminDashboard";
// // // import AdminProducts from "./components/UI/AdminProducts";
// // // import AdminAddProduct from "./components/UI/AdminAddProduct";


// // // /* GUARDS */
// // // import PrivateRoute from "./components/PrivateRoute";
// // // import AdminPrivateRoute from "./components/UI/AdminPrivateRoute";

// // // /* CONTEXT */
// // // import { AuthProvider } from "./AuthContext";
// // // import { CartProvider } from "./hooks/CartContext";

// // // function AppLayout() {
// // //   const location = useLocation();
// // //   const hideNavbarRoutes = ["/", "/login", "/signup", "/admin"];
// // //   const hideNavbar = hideNavbarRoutes.includes(location.pathname);

// // //   return (
// // //     <>
// // //       {!hideNavbar && <Navbar />}

// // //       <Routes>
// // //         {/* PUBLIC */}
// // //         <Route path="/" element={<Landing />} />
// // //         <Route path="/login" element={<Login />} />
// // //         <Route path="/signup" element={<Signup />} />

// // //         {/* USER */}
// // //         <Route path="/home" element={<PrivateRoute><Home /></PrivateRoute>} />
// // //         <Route path="/products" element={<PrivateRoute><ProductsPage /></PrivateRoute>} />
// // //         <Route path="/cart" element={<PrivateRoute><CartPage /></PrivateRoute>} />
// // //         <Route path="/wishlist" element={<PrivateRoute><WishlistPage /></PrivateRoute>} />
// // //         <Route path="/checkout" element={<PrivateRoute><CheckoutPage /></PrivateRoute>} />
// // //         <Route path="/orders" element={<PrivateRoute><MyOrdersPage /></PrivateRoute>} />

// // //         {/* ADMIN */}
// // //         <Route path="/admin" element={<AdminLogin />} />

// // //         <Route
// // //           path="/admin/dashboard"
// // //           element={
// // //             <AdminPrivateRoute>
// // //               <AdminDashboard />
// // //             </AdminPrivateRoute>
// // //           }
// // //         />
// // //         <Route
// // //   path="/admin/add-product"
// // //   element={
// // //     <AdminPrivateRoute>
// // //       <AdminAddProduct />
// // //     </AdminPrivateRoute>
// // //   }
// // // />


// // //         {/* 🔥 ADD PRODUCT ROUTE */}
// // //         <Route
// // //           path="/admin/products"
// // //           element={
// // //             <AdminPrivateRoute>
// // //               <AdminProducts />
// // //             </AdminPrivateRoute>
// // //           }
// // //         />
// // //       </Routes>
// // //     </>
// // //   );
// // // }

// // // export default function App() {
// // //   return (
// // //     <BrowserRouter>
// // //       <AuthProvider>
// // //         <CartProvider>
// // //           <AppLayout />
// // //         </CartProvider>
// // //       </AuthProvider>
// // //     </BrowserRouter>
// // //   );
// // // }

// // import React from "react";
// // import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

// // /* COMMON */
// // import Navbar from "./components/Navbar";
// // import Landing from "./components/Landing";
// // import Home from "./components/Home";
// // import Login from "./components/Login";
// // import Signup from "./components/Signup";
// // import ProductsPage from "./components/ProductsPage";
// // import CartPage from "./components/CartPage";

// // /* USER */
// // import CheckoutPage from "./components/UI/CheckoutPage";
// // import MyOrdersPage from "./components/UI/MyOrdersPage";
// // import WishlistPage from "./components/UI/WishlistPage";

// // /* ADMIN */
// // import AdminLogin from "./components/AdminLogin";
// // import AdminDashboard from "./components/AdminDashboard";
// // import AdminProducts from "./components/UI/AdminProducts";
// // import AdminAddProduct from "./components/UI/AdminAddProduct";

// // /* GUARDS */
// // import PrivateRoute from "./components/PrivateRoute";
// // import AdminPrivateRoute from "./components/UI/AdminPrivateRoute";

// // /* CONTEXT */
// // import { AuthProvider } from "./AuthContext";
// // import { CartProvider } from "./hooks/CartContext";

// // /* ---------- LAYOUT ---------- */
// // function AppLayout() {
// //   const location = useLocation();

// //   // Hide navbar on auth + admin pages
// //   const hideNavbarRoutes = ["/", "/login", "/signup", "/admin"];
// //   const hideNavbar =
// //     hideNavbarRoutes.includes(location.pathname) ||
// //     location.pathname.startsWith("/admin");

// //   return (
// //     <>
// //       {!hideNavbar && <Navbar />}

// //       <Routes>
// //         {/* ===== PUBLIC ===== */}
// //         <Route path="/" element={<Landing />} />
// //         <Route path="/login" element={<Login />} />
// //         <Route path="/signup" element={<Signup />} />

// //         {/* ===== USER ===== */}
// //         <Route
// //           path="/home"
// //           element={<PrivateRoute><Home /></PrivateRoute>}
// //         />
// //         <Route
// //           path="/products"
// //           element={<PrivateRoute><ProductsPage /></PrivateRoute>}
// //         />
// //         <Route
// //           path="/cart"
// //           element={<PrivateRoute><CartPage /></PrivateRoute>}
// //         />
// //         <Route
// //           path="/wishlist"
// //           element={<PrivateRoute><WishlistPage /></PrivateRoute>}
// //         />
// //         <Route
// //           path="/checkout"
// //           element={<PrivateRoute><CheckoutPage /></PrivateRoute>}
// //         />
// //         <Route
// //           path="/orders"
// //           element={<PrivateRoute><MyOrdersPage /></PrivateRoute>}
// //         />

// //         {/* ===== ADMIN ===== */}
// //         <Route path="/admin" element={<AdminLogin />} />

// //         <Route
// //           path="/admin/dashboard"
// //           element={
// //             <AdminPrivateRoute>
// //               <AdminDashboard />
// //             </AdminPrivateRoute>
// //           }
// //         />

// //         {/* Admin Product List */}
// //         <Route
// //           path="/admin/products"
// //           element={
// //             <AdminPrivateRoute>
// //               <AdminProducts />
// //             </AdminPrivateRoute>
// //           }
// //         />

// //         {/* Admin Add Product */}
// //         <Route
// //           path="/admin/add-product"
// //           element={
// //             <AdminPrivateRoute>
// //               <AdminAddProduct />
// //             </AdminPrivateRoute>
// //           }
// //         />
// //       </Routes>
// //     </>
// //   );
// // }

// // /* ---------- ROOT ---------- */
// // export default function App() {
// //   return (
// //     <BrowserRouter>
// //       <AuthProvider>
// //         <CartProvider>
// //           <AppLayout />
// //         </CartProvider>
// //       </AuthProvider>
// //     </BrowserRouter>
// //   );
// // }
// import React from "react";
// import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

// /* ================= COMMON ================= */
// import Navbar from "./components/Navbar";
// import Landing from "./components/Landing";
// import Home from "./components/Home";
// import Login from "./components/Login";
// import Signup from "./components/Signup";
// import ProductsPage from "./components/ProductsPage";
// import CartPage from "./components/CartPage";

// /* ================= USER ================= */
// import CheckoutPage from "./components/UI/CheckoutPage";
// import MyOrdersPage from "./components/UI/MyOrdersPage";
// import WishlistPage from "./components/UI/WishlistPage";

// /* ================= ADMIN ================= */
// import AdminLogin from "./components/AdminLogin";
// import AdminDashboard from "./components/AdminDashboard";
// import AdminProducts from "./components/UI/AdminProducts";
// import AdminAddProduct from "./components/UI/AdminAddProduct";
// import AdminEditProduct from "./components/UI/AdminEditProduct";


// /* ================= GUARDS ================= */
// import PrivateRoute from "./components/PrivateRoute";
// import AdminPrivateRoute from "./components/UI/AdminPrivateRoute";

// /* ================= CONTEXT ================= */
// import { AuthProvider } from "./AuthContext";
// import { CartProvider } from "./hooks/CartContext";

// /* ================= LAYOUT ================= */
// function AppLayout() {
//   const location = useLocation();

//   // 🔥 Navbar hide on auth + admin pages
//   const hideNavbarRoutes = ["/", "/login", "/signup", "/admin"];
//   const hideNavbar =
//     hideNavbarRoutes.includes(location.pathname) ||
//     location.pathname.startsWith("/admin");

//   return (
//     <>
//       {!hideNavbar && <Navbar />}

//       <Routes>
//         {/* ========= PUBLIC ========= */}
//         <Route path="/" element={<Landing />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/signup" element={<Signup />} />

//         {/* ========= USER ========= */}
//         <Route
//           path="/home"
//           element={
//             <PrivateRoute>
//               <Home />
//             </PrivateRoute>
//           }
//         />

//         <Route
//           path="/products"
//           element={
//             <PrivateRoute>
//               <ProductsPage />
//             </PrivateRoute>
//           }
//         />

//         <Route
//           path="/cart"
//           element={
//             <PrivateRoute>
//               <CartPage />
//             </PrivateRoute>
//           }
//         />

//         <Route
//           path="/wishlist"
//           element={
//             <PrivateRoute>
//               <WishlistPage />
//             </PrivateRoute>
//           }
//         />

//         <Route
//           path="/checkout"
//           element={
//             <PrivateRoute>
//               <CheckoutPage />
//             </PrivateRoute>
//           }
//         />

//         <Route
//           path="/orders"
//           element={
//             <PrivateRoute>
//               <MyOrdersPage />
//             </PrivateRoute>
//           }
//         />

//         {/* ========= ADMIN ========= */}
//         <Route path="/admin" element={<AdminLogin />} />

//         <Route
//           path="/admin/home"
//           element={
//             <AdminPrivateRoute>
//               <AdminDashboard />
//             </AdminPrivateRoute>
//           }
//         />

//         <Route
//           path="/admin/dashboard"
//           element={
//             <AdminPrivateRoute>
//               <AdminDashboard />
//             </AdminPrivateRoute>
//           }
//         />

//         <Route
//           path="/admin/products"
//           element={
//             <AdminPrivateRoute>
//               <AdminProducts />
//             </AdminPrivateRoute>
//           }
//         />  
//               <Route
//   path="/admin/products/edit/:id"
//   element={
//     <AdminPrivateRoute>
//       <AdminEditProduct />
//     </AdminPrivateRoute>
//   }
// />


//         <Route
//           path="/admin/add-product"
//           element={
//             <AdminPrivateRoute>
//               <AdminAddProduct />
//             </AdminPrivateRoute>
//           }
//         />
//       </Routes>
//     </>
//   );
// }

// /* ================= ROOT ================= */
// export default function App() {
//   return (
//     <BrowserRouter>
//       <AuthProvider>
//         <CartProvider>
//           <AppLayout />
//         </CartProvider>
//       </AuthProvider>
//     </BrowserRouter>
//   );
// }
import React from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

/* ================= COMMON ================= */
import Navbar from "./components/Navbar";
import Landing from "./components/Landing";
import Home from "./components/Home";
import Login from "./components/Login";
import Signup from "./components/Signup";
import ProductsPage from "./components/UI/ProductsPage";
import CartPage from "./components/CartPage";
import AdminOrders from "./components/UI/AdminOrders";
// import MyOrders from "./pages/MyOrders";
import MyOrders from "./components/UI/MyOrders";



/* ================= USER ================= */
import CheckoutPage from "./components/UI/CheckoutPage";
import MyOrdersPage from "./components/UI/MyOrdersPage";
import WishlistPage from "./components/UI/WishlistPage";

/* ================= ADMIN ================= */
import AdminLogin from "./components/AdminLogin";
import AdminDashboard from "./components/AdminDashboard";
import AdminProducts from "./components/UI/AdminProducts";
import AdminAddProduct from "./components/UI/AdminAddProduct";
import AdminEditProduct from "./components/UI/AdminEditProduct";

/* ================= GUARDS ================= */
import PrivateRoute from "./components/PrivateRoute";
import AdminPrivateRoute from "./components/UI/AdminPrivateRoute";

/* ================= CONTEXT ================= */
import { AuthProvider } from "./AuthContext";
import { CartProvider } from "./hooks/CartContext";

/* ================= LAYOUT ================= */
function AppLayout() {
  const location = useLocation();

  // 🔥 Navbar hide on auth + admin pages
  const hideNavbarRoutes = ["/", "/login", "/signup", "/admin"];
  const hideNavbar =
    hideNavbarRoutes.includes(location.pathname) ||
    location.pathname.startsWith("/admin");

  return (
    <>
      {!hideNavbar && <Navbar />}

      <Routes>
        {/* ========= PUBLIC ========= */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/admin/orders" element={<AdminOrders />} />
        {/* <Route path="/orders" element={<MyOrders />} /> */}
        <Route path="/my-orders" element={<MyOrders />} />

        


        {/* ========= USER ========= */}
        <Route
          path="/home"
          element={
            <PrivateRoute>
              <Home />
            </PrivateRoute>
          }
        />

        <Route
          path="/products"
          element={
            <PrivateRoute>
              <ProductsPage />
            </PrivateRoute>
          }
        />

        <Route
          path="/cart"
          element={
            <PrivateRoute>
              <CartPage />
            </PrivateRoute>
          }
        />

        <Route
          path="/wishlist"
          element={
            <PrivateRoute>
              <WishlistPage />
            </PrivateRoute>
          }
        />

        <Route
          path="/checkout"
          element={
            <PrivateRoute>
              <CheckoutPage />
            </PrivateRoute>
          }
        />

        <Route
          path="/orders"
          element={
            <PrivateRoute>
              <MyOrdersPage />
            </PrivateRoute>
          }
        />

        {/* ========= ADMIN ========= */}
        <Route path="/admin" element={<AdminLogin />} />

        <Route
          path="/admin/dashboard"
          element={
            <AdminPrivateRoute>
              <AdminDashboard />
            </AdminPrivateRoute>
          }
        />

        <Route
          path="/admin/products"
          element={
            <AdminPrivateRoute>
              <AdminProducts />
            </AdminPrivateRoute>
          }
        />

        <Route
          path="/admin/products/edit/:id"
          element={
            <AdminPrivateRoute>
              <AdminEditProduct />
            </AdminPrivateRoute>
          }
        />

        <Route
          path="/admin/add-product"
          element={
            <AdminPrivateRoute>
              <AdminAddProduct />
            </AdminPrivateRoute>
          }
        />
      </Routes>
    </>
  );
}

/* ================= ROOT ================= */
export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <AppLayout />
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
