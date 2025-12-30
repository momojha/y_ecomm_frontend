// import React, { useEffect, useState } from "react";
// import { apiFetch } from "../utils/api";
// import { useNavigate } from "react-router-dom";

// export default function Home() {
//   const [products, setProducts] = useState([]);   // always array
//   const [loading, setLoading] = useState(true);
//   const [categoryFilter, setCategoryFilter] = useState("");
//   const nav = useNavigate();

//   useEffect(() => {
//     let cancelled = false;

//     async function load() {
//       try {
//         setLoading(true);
//         const data = await apiFetch("/products");

//         // 🔥 Fix for "products.map is not a function"
//         const safeProducts = Array.isArray(data) ? data : [];

//         if (!cancelled) setProducts(safeProducts);
//       } catch (err) {
//         console.error("Products fetch failed:", err);
//         if (!cancelled) setProducts([]);
//       } finally {
//         if (!cancelled) setLoading(false);
//       }
//     }

//     load();
//     return () => (cancelled = true);
//   }, []);

//   const categories = Array.from(
//     new Set(products.map((p) => p.category).filter(Boolean))
//   ).slice(0, 10);

//   const filteredProducts = categoryFilter
//     ? products.filter((p) => p.category === categoryFilter)
//     : products;

//   return (
//     <div style={{ fontFamily: "Inter, sans-serif", paddingBottom: 40 }}>
//       {/* HERO SECTION */}
//       <section
//         style={{
//           background: "linear-gradient(135deg,#1d3557,#457b9d)",
//           color: "white",
//           padding: "60px 20px",
//           textAlign: "center"
//         }}
//       >
//         <h1 style={{ fontSize: 42, fontWeight: 800 }}>GEETA E-COMMERCE</h1>
//         <p style={{ fontSize: 18, opacity: 0.9 }}>
//           Premium fashion. Fast delivery. Trusted quality.
//         </p>

//         <div style={{ marginTop: 20 }}>
//           <button
//             onClick={() => nav("/products")}
//             style={{
//               padding: "12px 20px",
//               borderRadius: 8,
//               border: "none",
//               background: "#f1faee",
//               color: "#1d3557",
//               fontWeight: 700,
//               cursor: "pointer",
//               marginRight: 10
//             }}
//           >
//             Shop Now
//           </button>

//           <button
//             onClick={() => nav("/signup")}
//             style={{
//               padding: "12px 20px",
//               borderRadius: 8,
//               background: "transparent",
//               border: "2px solid white",
//               color: "white",
//               fontWeight: 600,
//               cursor: "pointer"
//             }}
//           >
//             Create Account
//           </button>
//         </div>
//       </section>

//       {/* PRODUCTS SECTION */}
//       <main style={{ maxWidth: 1100, margin: "20px auto", padding: "0 16px" }}>
//         {/* Categories */}
//         <div
//           style={{
//             display: "flex",
//             gap: 10,
//             overflowX: "auto",
//             paddingBottom: 10,
//             marginBottom: 18
//           }}
//         >
//           <button
//             onClick={() => setCategoryFilter("")}
//             style={{
//               padding: "8px 14px",
//               borderRadius: 20,
//               fontWeight: 600,
//               border: categoryFilter === "" ? "2px solid #1d3557" : "1px solid #ddd",
//               background: categoryFilter === "" ? "#e0ecff" : "white",
//               cursor: "pointer"
//             }}
//           >
//             All
//           </button>

//           {categories.map((cat) => (
//             <button
//               key={cat}
//               onClick={() => setCategoryFilter(cat)}
//               style={{
//                 padding: "8px 14px",
//                 borderRadius: 20,
//                 fontWeight: 600,
//                 border:
//                   categoryFilter === cat ? "2px solid #1d3557" : "1px solid #ddd",
//                 background: categoryFilter === cat ? "#e0ecff" : "white",
//                 cursor: "pointer"
//               }}
//             >
//               {cat}
//             </button>
//           ))}
//         </div>

//         {/* Products Grid */}
//         {loading ? (
//           <div style={{ textAlign: "center", padding: 40 }}>Loading products...</div>
//         ) : filteredProducts.length === 0 ? (
//           <div style={{ textAlign: "center", padding: 40, color: "#777" }}>
//             No products found.
//           </div>
//         ) : (
//           <div
//             style={{
//               display: "grid",
//               gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
//               gap: 20
//             }}
//           >
//             {filteredProducts.map((product) => (
//               <div
//                 key={product._id}
//                 style={{
//                   background: "white",
//                   borderRadius: 12,
//                   overflow: "hidden",
//                   boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
//                 }}
//               >
//                 <div
//                   style={{
//                     height: 180,
//                     backgroundImage: `url(${
//                       product.imageUrl ||
//                       "https://images.unsplash.com/photo-1520975918040-00f4d9b3d9a5"
//                     })`,
//                     backgroundSize: "cover",
//                     backgroundPosition: "center"
//                   }}
//                 ></div>

//                 <div style={{ padding: 12 }}>
//                   <h3 style={{ margin: 0, fontSize: 16 }}>{product.name}</h3>
//                   <div style={{ color: "#059669", fontWeight: 700, marginTop: 4 }}>
//                     ₹{product.price}
//                   </div>

//                   <p style={{ fontSize: 13, color: "#666", minHeight: 40 }}>
//                     {(product.description || "").slice(0, 60)}...
//                   </p>

//                   <button
//                     onClick={() => nav("/products")}
//                     style={{
//                       width: "100%",
//                       padding: "10px 0",
//                       borderRadius: 8,
//                       border: "none",
//                       background: "#1d3557",
//                       color: "white",
//                       cursor: "pointer",
//                       fontWeight: 700
//                     }}
//                   >
//                     View Product
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </main>
//     </div>
//   );
// }

import React, { useEffect, useState } from "react";

export default function Home() {
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((res) => res.json())
      .then((data) => {
        // sirf 1–2 products dikhao
        setFeatured(data.slice(0, 2));
      });
  }, []);

  return (
    <div style={{ padding: 24 }}>
      <h1>Featured Products</h1>

      <div style={grid}>
        {featured.map((p) => (
          <div key={p._id} style={card}>
            <img src={p.imageUrl} alt={p.name} style={img} />
            <h3>{p.name}</h3>
            <p>₹{p.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
  gap: 16,
};

const card = {
  border: "1px solid #e5e7eb",
  padding: 12,
  borderRadius: 12,
};

const img = {
  width: "100%",
  height: 180,
  objectFit: "cover",
  borderRadius: 8,
};
