// import React, { useEffect, useState } from "react";

// export default function ProductsPage() {
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetch("http://localhost:5000/api/products")
//       .then((res) => res.json())
//       .then((data) => {
//         setProducts(data);
//         setLoading(false);
//       })
//       .catch((err) => {
//         console.error("Products fetch error:", err);
//         setLoading(false);
//       });
//   }, []);

//   if (loading) {
//     return <p style={{ padding: 24 }}>Loading products...</p>;
//   }

//   return (
//     <div style={{ padding: 24 }}>
//       <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 16 }}>
//         Products
//       </h1>

//       {products.length === 0 ? (
//         <p>No products found</p>
//       ) : (
//         <div
//           style={{
//             display: "grid",
//             gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
//             gap: 16,
//           }}
//         >
//           {products.map((p) => (
//             <div
//               key={p._id}
//               style={{
//                 border: "1px solid #e5e7eb",
//                 borderRadius: 12,
//                 padding: 12,
//               }}
//             >
//               <img
//                 src={p.imageUrl}
//                 alt={p.name}
//                 style={{
//                   width: "100%",
//                   height: 180,
//                   objectFit: "cover",
//                   borderRadius: 8,
//                 }}
//               />
//               <h3 style={{ marginTop: 8 }}>{p.name}</h3>
//               <p>₹{p.price}</p>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }
import React, { useEffect, useState } from "react";
import apiFetch from "../../utils/api";

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const data = await apiFetch("/products");
      setProducts(data);
    } catch (err) {
      console.error("Failed to load products");
    }
  };

  const deleteProduct = async (id) => {
    if (!window.confirm("Delete this product?")) return;

    try {
      await apiFetch(
        `/admin/products/${id}`,
        { method: "DELETE" },
        token
      );
      loadProducts();
    } catch (err) {
      alert("Delete failed");
    }
  };

  const editProduct = (product) => {
    alert(
      `EDIT PRODUCT (NEXT STEP)\n\nName: ${product.name}\nPrice: ${product.price}`
    );
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ marginBottom: "20px" }}>🛠 Admin Products</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: "20px",
        }}
      >
        {products.map((p) => (
          <div
            key={p._id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "8px",
              padding: "10px",
              background: "#fff",
            }}
          >
            <img
              src={p.imageUrl}
              alt={p.name}
              style={{
                width: "100%",
                height: "180px",
                objectFit: "cover",
                borderRadius: "6px",
              }}
            />

            <h4 style={{ margin: "10px 0 5px" }}>{p.name}</h4>
            <p style={{ margin: "0 0 10px" }}>₹{p.price}</p>

            <div style={{ display: "flex", gap: "10px" }}>
              <button
                onClick={() => editProduct(p)}
                style={{
                  flex: 1,
                  background: "#2563eb",
                  color: "#fff",
                  border: "none",
                  padding: "6px",
                  cursor: "pointer",
                }}
              >
                ✏️ Edit
              </button>

              <button
                onClick={() => deleteProduct(p._id)}
                style={{
                  flex: 1,
                  background: "#dc2626",
                  color: "#fff",
                  border: "none",
                  padding: "6px",
                  cursor: "pointer",
                }}
              >
                🗑 Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminProducts;
