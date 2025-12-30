// // // // frontend/src/components/AdminDashboard.js
// // // import React, { useEffect, useState } from "react";
// // // import { apiFetch } from "../utils/api";

// // // /**
// // //  * AdminDashboard
// // //  * - Add product (file upload OR imageUrl)
// // //  * - List products (inventory)
// // //  * - Update stock, delete product
// // //  *
// // //  * Backend expectations:
// // //  * - POST /api/admin/add-product  (multipart FormData with field "image" OR JSON body)
// // //  * - GET  /api/admin/products
// // //  * - PUT  /api/admin/product/:id  (JSON { stock })
// // //  * - DELETE /api/admin/product/:id
// // //  *
// // //  * Images saved by backend may return `imageUrl` like "/uploads/xxx.jpg".
// // //  * We convert to absolute URL: http://localhost:5000/uploads/xxx.jpg
// // //  */

// // // export default function AdminDashboard() {
// // //   const [form, setForm] = useState({
// // //     name: "",
// // //     price: "",
// // //     category: "",
// // //     ageGroup: "",
// // //     imageUrl: "",
// // //     description: "",
// // //     stock: "",
// // //   });
// // //   const [file, setFile] = useState(null);
// // //   const [products, setProducts] = useState([]);
// // //   const [msg, setMsg] = useState("");
// // //   const [err, setErr] = useState("");
// // //   const [loading, setLoading] = useState(false);
// // //   const [submitting, setSubmitting] = useState(false);

// // //   const token = localStorage.getItem("adminToken");

// // //   // --- load products
// // //   const loadProducts = async () => {
// // //     setLoading(true);
// // //     setErr("");
// // //     try {
// // //       const data = await apiFetch("/admin/products", { method: "GET" }, token);
// // //       setProducts(data || []);
// // //     } catch (e) {
// // //       console.error("Load products failed", e);
// // //       setErr("Failed to load products");
// // //       setProducts([]);
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   useEffect(() => {
// // //     loadProducts();
// // //     // eslint-disable-next-line react-hooks/exhaustive-deps
// // //   }, []);

// // //   // --- handlers
// // //   const handle = (e) =>
// // //     setForm({
// // //       ...form,
// // //       [e.target.name]: e.target.value,
// // //     });

// // //   const handleFile = (e) => {
// // //     const f = e.target.files && e.target.files[0];
// // //     setFile(f || null);
// // //   };

// // //   const removeFile = () => setFile(null);

// // //   const resetForm = () => {
// // //     setForm({
// // //       name: "",
// // //       price: "",
// // //       category: "",
// // //       ageGroup: "",
// // //       imageUrl: "",
// // //       description: "",
// // //       stock: "",
// // //     });
// // //     setFile(null);
// // //     setMsg("");
// // //     setErr("");
// // //   };

// // //   // compute absolute image URL if backend returned relative path
// // //   const resolveImg = (p) => {
// // //     if (!p) return "";
// // //     if (p.imageUrl) return p.imageUrl.startsWith("http") ? p.imageUrl : `http://localhost:5000${p.imageUrl}`;
// // //     if (p.image) return p.image;
// // //     return "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=300&q=60";
// // //   };

// // //   // --- submit product (file => FormData; else JSON)
// // //   const submit = async (e) => {
// // //     e.preventDefault();
// // //     setMsg("");
// // //     setErr("");
// // //     setSubmitting(true);

// // //     try {
// // //       // require name & price
// // //       if (!form.name || form.price === "") {
// // //         setErr("Name and price are required");
// // //         setSubmitting(false);
// // //         return;
// // //       }

// // //       if (file) {
// // //         // multipart upload
// // //         const fd = new FormData();
// // //         fd.append("name", form.name);
// // //         fd.append("price", Number(form.price) || 0);
// // //         fd.append("category", form.category || "");
// // //         fd.append("ageGroup", form.ageGroup || "");
// // //         fd.append("description", form.description || "");
// // //         fd.append("stock", Number(form.stock) || 0);
// // //         fd.append("image", file);

// // //         const res = await fetch("http://localhost:5000/api/admin/add-product", {
// // //           method: "POST",
// // //           headers: {
// // //             Authorization: token ? `Bearer ${token}` : "",
// // //             // DO NOT set Content-Type
// // //           },
// // //           body: fd,
// // //         });

// // //         if (!res.ok) {
// // //           const body = await res.json().catch(() => ({}));
// // //           throw new Error(body.error || `Upload failed (${res.status})`);
// // //         }

// // //         const data = await res.json();
// // //         setMsg(data.message || "Product added");
// // //         resetForm();
// // //         loadProducts();
// // //         setSubmitting(false);
// // //         return;
// // //       }

// // //       // fallback: send JSON (imageUrl used if provided)
// // //       const body = {
// // //         ...form,
// // //         price: Number(form.price) || 0,
// // //         stock: Number(form.stock) || 0,
// // //       };

// // //       const res = await apiFetch("/admin/add-product", { method: "POST", body: JSON.stringify(body) }, token);
// // //       setMsg(res.message || "Product added");
// // //       resetForm();
// // //       loadProducts();
// // //     } catch (error) {
// // //       console.error("Submit product error", error);
// // //       setErr(error.message || "Failed to add product");
// // //     } finally {
// // //       setSubmitting(false);
// // //     }
// // //   };

// // //   // delete
// // //   const deleteProduct = async (id) => {
// // //     if (!window.confirm("Delete this product?")) return;
// // //     try {
// // //       await apiFetch(`/admin/product/${id}`, { method: "DELETE" }, token);
// // //       setProducts((prev) => prev.filter((p) => p._id !== id));
// // //     } catch (error) {
// // //       console.error("Delete failed", error);
// // //       alert("Failed to delete");
// // //     }
// // //   };

// // //   // update stock
// // //   const updateStock = async (id, newStock) => {
// // //     try {
// // //       const res = await apiFetch(`/admin/product/${id}`, { method: "PUT", body: JSON.stringify({ stock: Number(newStock) || 0 }) }, token);
// // //       setProducts((prev) => prev.map((p) => (p._id === id ? res.product : p)));
// // //     } catch (error) {
// // //       console.error("Update stock failed", error);
// // //       alert("Failed to update stock");
// // //     }
// // //   };

// // //   const logout = () => {
// // //     localStorage.removeItem("adminToken");
// // //     window.location.href = "/admin";
// // //   };

// // //   return (
// // //     <div style={styles.page}>
// // //       <header style={styles.header}>
// // //         <div>
// // //           <div style={styles.title}>Admin Dashboard</div>
// // //           <div style={styles.subtitle}>Manage products & inventory — GEETA E-COMMERCE</div>
// // //         </div>

// // //         <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
// // //           <button onClick={() => (window.location.href = "/admin/orders")} style={styles.ghostBtn}>
// // //             View Orders
// // //           </button>
// // //           <button onClick={logout} style={styles.ghostBtn}>
// // //             Logout
// // //           </button>
// // //         </div>
// // //       </header>

// // //       <main style={styles.main}>
// // //         {/* Left: Add product */}
// // //         <section style={styles.card}>
// // //           <h3 style={styles.cardTitle}>Add New Product</h3>

// // //           {msg && <div style={styles.success}>{msg}</div>}
// // //           {err && <div style={styles.error}>{err}</div>}

// // //           <form onSubmit={submit} style={styles.form}>
// // //             <div style={styles.row}>
// // //               <div style={styles.col}>
// // //                 <label style={styles.label}>Product name</label>
// // //                 <input name="name" placeholder="Floral frock" value={form.name} onChange={handle} required style={styles.input} />
// // //               </div>

// // //               <div style={styles.col}>
// // //                 <label style={styles.label}>Price (₹)</label>
// // //                 <input name="price" placeholder="300" value={form.price} onChange={handle} required style={styles.input} />
// // //               </div>
// // //             </div>

// // //             <div style={styles.row}>
// // //               <div style={styles.col}>
// // //                 <label style={styles.label}>Category</label>
// // //                 <input name="category" placeholder="saree / kids / menswear" value={form.category} onChange={handle} style={styles.input} />
// // //               </div>

// // //               <div style={styles.col}>
// // //                 <label style={styles.label}>Age group</label>
// // //                 <input name="ageGroup" placeholder="3-4, 4-5 ..." value={form.ageGroup} onChange={handle} style={styles.input} />
// // //               </div>
// // //             </div>

// // //             <div style={{ marginBottom: 10 }}>
// // //               <label style={styles.label}>Image URL (optional)</label>
// // //               <input name="imageUrl" placeholder="Paste image URL or upload below" value={form.imageUrl} onChange={handle} style={styles.input} />
// // //               <div style={styles.hint}>You can paste external image URL, or upload from your PC below.</div>
// // //             </div>

// // //             {/* Upload area (under imageUrl, before description) */}
// // //             <div style={{ marginBottom: 12 }}>
// // //               <label style={styles.label}>Upload image from your computer</label>

// // //               <div style={{ display: "flex", gap: 12, alignItems: "flex-start", marginTop: 8 }}>
// // //                 <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
// // //                   <label style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
// // //                     <input id="file-input-admin" type="file" accept="image/*" onChange={handleFile} style={{ display: "none" }} />
// // //                     <button type="button" onClick={() => document.getElementById("file-input-admin").click()} style={styles.chooseBtn}>
// // //                       {file ? "Change Image" : "Choose Image"}
// // //                     </button>
// // //                   </label>

// // //                   <div style={styles.hint}>JPG/PNG recommended · max ~2MB (demo)</div>

// // //                   {file && (
// // //                     <button type="button" onClick={removeFile} style={styles.removeBtn}>
// // //                       Remove
// // //                     </button>
// // //                   )}
// // //                 </div>

// // //                 <div style={styles.previewWrap}>
// // //                   {file ? (
// // //                     <img src={URL.createObjectURL(file)} alt="preview" style={styles.previewImg} />
// // //                   ) : form.imageUrl ? (
// // //                     <img
// // //                       src={form.imageUrl.startsWith("http") ? form.imageUrl : `http://localhost:5000${form.imageUrl}`}
// // //                       alt="preview"
// // //                       style={styles.previewImg}
// // //                       onError={(e) => {
// // //                         e.currentTarget.src = "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=300&q=60";
// // //                       }}
// // //                     />
// // //                   ) : (
// // //                     <div style={styles.previewEmpty}>No image selected</div>
// // //                   )}
// // //                 </div>
// // //               </div>
// // //             </div>

// // //             <div>
// // //               <label style={styles.label}>Description</label>
// // //               <textarea name="description" placeholder="Short product description" value={form.description} onChange={handle} rows={4} style={styles.textarea} />
// // //             </div>

// // //             <div style={{ display: "flex", gap: 10, alignItems: "center", marginTop: 8 }}>
// // //               <input name="stock" placeholder="Initial stock (qty)" value={form.stock} onChange={handle} style={{ ...styles.input, width: 160 }} />
// // //               <button type="submit" disabled={submitting} style={styles.primaryBtn}>
// // //                 {submitting ? "Saving..." : "Save Product"}
// // //               </button>
// // //               <button type="button" onClick={resetForm} style={styles.ghostBtn}>
// // //                 Reset
// // //               </button>
// // //             </div>
// // //           </form>
// // //         </section>

// // //         {/* Right: Inventory */}
// // //         <section style={styles.card}>
// // //           <h3 style={styles.cardTitle}>Inventory</h3>

// // //           <div style={{ maxHeight: "70vh", overflowY: "auto", marginTop: 8 }}>
// // //             {loading && <div style={{ padding: 20, textAlign: "center", color: "#6b7280" }}>Loading products...</div>}
// // //             {!loading && products.length === 0 && <div style={{ textAlign: "center", padding: 20, color: "#6b7280" }}>No products yet.</div>}

// // //             {products.map((p) => {
// // //               const lowStock = (p.stock || 0) > 0 && p.stock <= 5;
// // //               const outOfStock = (p.stock || 0) === 0;
// // //               const img = resolveImg(p);

// // //               return (
// // //                 <div key={p._id} style={styles.productRow}>
// // //                   <div style={{ ...styles.thumb, backgroundImage: `url(${img})`, backgroundSize: "cover", backgroundPosition: "center" }} />
// // //                   <div style={{ flex: 1, minWidth: 0 }}>
// // //                     <div style={{ fontWeight: 700 }}>{p.name}</div>
// // //                     <div style={{ color: "#6b7280", fontSize: 13, marginTop: 4 }}>{p.category || "Uncategorized"} · ₹{p.price ?? "—"}</div>
// // //                   </div>

// // //                   <div style={{ textAlign: "right", marginLeft: 12 }}>
// // //                     <div style={{ fontWeight: 700 }}>₹{p.price}</div>
// // //                     <div style={{ fontSize: 12, color: "#6b7280", marginTop: 6 }}>{outOfStock ? "Out" : lowStock ? "Low" : "In"} stock</div>
// // //                   </div>

// // //                   <div style={{ marginLeft: 12 }}>
// // //                     <StockEditor product={p} onUpdate={updateStock} />
// // //                   </div>

// // //                   <button onClick={() => deleteProduct(p._id)} style={styles.deleteBtn}>
// // //                     Delete
// // //                   </button>
// // //                 </div>
// // //               );
// // //             })}
// // //           </div>
// // //         </section>
// // //       </main>
// // //     </div>
// // //   );
// // // }

// // // /* StockEditor component */
// // // function StockEditor({ product, onUpdate }) {
// // //   const [value, setValue] = useState(product.stock ?? 0);
// // //   const [saving, setSaving] = useState(false);

// // //   const save = async () => {
// // //     setSaving(true);
// // //     await onUpdate(product._id, value);
// // //     setSaving(false);
// // //   };

// // //   return (
// // //     <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
// // //       <input type="number" min={0} value={value} onChange={(e) => setValue(Number(e.target.value) || 0)} style={{ width: 66, padding: 6, borderRadius: 6, border: "1px solid #d1d5db", fontSize: 13 }} />
// // //       <button onClick={save} disabled={saving} style={{ padding: "6px 10px", borderRadius: 8, border: "none", cursor: saving ? "not-allowed" : "pointer", background: "#1d3557", color: "white", fontWeight: 700, fontSize: 13 }}>
// // //         {saving ? "Saving" : "Set"}
// // //       </button>
// // //     </div>
// // //   );
// // // }

// // // /* styles object */
// // // const styles = {
// // //   page: { minHeight: "100vh", background: "#f8fafc", padding: 20, fontFamily: "Inter, Roboto, system-ui, sans-serif" },
// // //   header: { maxWidth: 1200, margin: "0 auto 20px", display: "flex", justifyContent: "space-between", alignItems: "center" },
// // //   title: { fontSize: 22, fontWeight: 800, color: "#0f172a" },
// // //   subtitle: { fontSize: 13, color: "#64748b" },
// // //   main: { maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "minmax(300px, 420px) 1fr", gap: 20 },
// // //   card: { background: "white", borderRadius: 12, padding: 18, boxShadow: "0 8px 30px rgba(2,6,23,0.06)" },
// // //   cardTitle: { margin: 0, marginBottom: 8, fontSize: 18, fontWeight: 700 },
// // //   form: { display: "flex", flexDirection: "column", gap: 12 },
// // //   row: { display: "flex", gap: 12 },
// // //   col: { flex: 1, display: "flex", flexDirection: "column" },
// // //   label: { fontSize: 13, fontWeight: 600, marginBottom: 6, display: "block", color: "#0f172a" },
// // //   input: { padding: 10, borderRadius: 8, border: "1px solid #e6eef6", fontSize: 14, width: "100%" },
// // //   textarea: { padding: 10, borderRadius: 8, border: "1px solid #e6eef6", fontSize: 14, width: "100%", resize: "vertical" },
// // //   hint: { fontSize: 12, color: "#6b7280", marginTop: 6 },
// // //   chooseBtn: { padding: "8px 12px", borderRadius: 10, border: "1px solid #e6eef6", background: "white", cursor: "pointer", fontWeight: 700 },
// // //   removeBtn: { padding: "6px 10px", borderRadius: 8, border: "1px solid #fecaca", background: "#fee2e2", color: "#b91c1c", cursor: "pointer", fontWeight: 700 },
// // //   previewWrap: { width: 140, minHeight: 140, borderRadius: 10, overflow: "hidden", border: "1px solid #e6eef6", background: "#fbfbfc", display: "flex", alignItems: "center", justifyContent: "center" },
// // //   previewImg: { width: "100%", height: "100%", objectFit: "cover" },
// // //   previewEmpty: { color: "#94a3b8", fontSize: 13 },
// // //   primaryBtn: { padding: "10px 14px", borderRadius: 10, border: "none", background: "#0f172a", color: "white", fontWeight: 800, cursor: "pointer" },
// // //   ghostBtn: { padding: "8px 12px", borderRadius: 999, border: "1px solid #e6eef6", background: "white", cursor: "pointer", fontWeight: 700 },
// // //   success: { background: "#ecfdf5", border: "1px solid #bbf7d0", padding: 8, borderRadius: 8, color: "#065f46" },
// // //   error: { background: "#fff1f2", border: "1px solid #fecaca", padding: 8, borderRadius: 8, color: "#b91c1c" },
// // //   productRow: { display: "flex", alignItems: "center", gap: 12, padding: "10px 6px", borderBottom: "1px solid #f1f5f9" },
// // //   thumb: { width: 64, height: 64, borderRadius: 8, flexShrink: 0, backgroundColor: "#f8fafc" },
// // //   deleteBtn: { padding: "6px 10px", borderRadius: 8, border: "1px solid #fecaca", background: "#fee2e2", color: "#b91c1c", cursor: "pointer", fontWeight: 700 },
// // // };


// // import React from "react";
// // import { useNavigate } from "react-router-dom";

// // export default function AdminDashboard() {
// //   const nav = useNavigate();

// //   return (
// //     <div style={{ padding: 32 }}>
// //       <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 24 }}>
// //         Admin Dashboard
// //       </h1>

// //       {/* ACTION CARDS */}
// //       <div
// //         style={{
// //           display: "grid",
// //           gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
// //           gap: 20,
// //         }}
// //       >
// //         {/* ADD PRODUCT */}
// //         <div style={card} onClick={() => nav("/admin/products")}>
// //           <h2>➕ Add Product</h2>
// //           <p>Add new products to your store</p>
// //         </div>

// //         {/* VIEW PRODUCTS */}
// //         <div style={card} onClick={() => nav("/admin/products")}>
// //           <h2>📦 Products</h2>
// //           <p>View / manage all products</p>
// //         </div>

// //         {/* ORDERS */}
// //         <div style={card} onClick={() => nav("/admin/orders")}>
// //           <h2>🧾 Orders</h2>
// //           <p>Check customer orders</p>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // const card = {
// //   padding: 20,
// //   borderRadius: 16,
// //   background: "white",
// //   boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
// //   cursor: "pointer",
// //   transition: "0.2s",
// // };
// import React from "react";
// import { useNavigate } from "react-router-dom";

// export default function AdminDashboard({ page = "home" }) {
//   const nav = useNavigate();

//   const logout = () => {
//     localStorage.clear();
//     nav("/admin");
//   };

//   return (
//     <div>
//       {/* ADMIN NAVBAR */}
//       <div style={navBar}>
//         <b style={{ cursor: "pointer" }} onClick={() => nav("/admin/dashboard")}>
//           Admin Dashboard
//         </b>

//         <div style={{ display: "flex", gap: 16 }}>
//           <button onClick={() => nav("/admin/products")}>Products</button>
//           <button onClick={() => nav("/admin/add-product")}>Add Product</button>
//           <button onClick={logout}>Logout</button>
//         </div>
//       </div>

//       {/* CONTENT */}
//       <div style={{ padding: 24 }}>
//         {page === "home" && <h2>Welcome Admin 👋</h2>}
//         {page === "products" && <h2>All Products (Admin)</h2>}
//         {page === "add-product" && <h2>Add New Product</h2>}
//       </div>
//     </div>
//   );
// }

// const navBar = {
//   height: 60,
//   background: "#111827",
//   color: "white",
//   padding: "0 24px",
//   display: "flex",
//   alignItems: "center",
//   justifyContent: "space-between",
// };

export default function AdminDashboard() {
  return (
    <div style={{ padding: 24 }}>
      <h1>Admin Dashboard</h1>

      <div style={{ display: "flex", gap: 20, marginTop: 20 }}>
        <Card title="Manage Products" link="/admin/products" />
        <Card title="Add Product" link="/admin/add-product" />
        <Card title="View Orders" link="/admin/orders" />
      </div>
    </div>
  );
}

function Card({ title, link }) {
  return (
    <div
      onClick={() => (window.location.href = link)}
      style={{
        padding: 20,
        width: 200,
        borderRadius: 12,
        cursor: "pointer",
        boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
      }}
    >
      <h3>{title}</h3>
    </div>
  );
}
