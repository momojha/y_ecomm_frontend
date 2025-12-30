// // // // // // // // // // import React from "react";

// // // // // // // // // // export default function AdminProducts() {
// // // // // // // // // //   return (
// // // // // // // // // //     <div style={{ padding: 24 }}>
// // // // // // // // // //       <h1 style={{ fontSize: 28, fontWeight: 700 }}>
// // // // // // // // // //         Admin Products
// // // // // // // // // //       </h1>
// // // // // // // // // //       <p>Yahan admin products add / manage karega</p>
// // // // // // // // // //     </div>
// // // // // // // // // //   );
// // // // // // // // // // }

// // // // // // // // // import React, { useState } from "react";

// // // // // // // // // export default function AdminProducts() {
// // // // // // // // //   const [form, setForm] = useState({
// // // // // // // // //     name: "",
// // // // // // // // //     price: "",
// // // // // // // // //     category: "",
// // // // // // // // //     description: "",
// // // // // // // // //   });
// // // // // // // // //   const [image, setImage] = useState(null);
// // // // // // // // //   const [loading, setLoading] = useState(false);

// // // // // // // // //   const handleChange = (e) => {
// // // // // // // // //     setForm({ ...form, [e.target.name]: e.target.value });
// // // // // // // // //   };

// // // // // // // // //   const handleSubmit = async (e) => {
// // // // // // // // //     e.preventDefault();

// // // // // // // // //     if (!image) {
// // // // // // // // //       alert("Please select an image");
// // // // // // // // //       return;
// // // // // // // // //     }

// // // // // // // // //     setLoading(true);

// // // // // // // // //     const data = new FormData();
// // // // // // // // //     data.append("name", form.name);
// // // // // // // // //     data.append("price", form.price);
// // // // // // // // //     data.append("category", form.category);
// // // // // // // // //     data.append("description", form.description);
// // // // // // // // //     data.append("image", image);

// // // // // // // // //     try {
// // // // // // // // //       const res = await fetch(
// // // // // // // // //         "http://localhost:5000/api/admin/products",
// // // // // // // // //         {
// // // // // // // // //           method: "POST",
// // // // // // // // //           body: data,
// // // // // // // // //         }
// // // // // // // // //       );

// // // // // // // // //       if (!res.ok) throw new Error("Upload failed");

// // // // // // // // //       alert("✅ Product added successfully");
// // // // // // // // //       setForm({ name: "", price: "", category: "", description: "" });
// // // // // // // // //       setImage(null);
// // // // // // // // //     } catch (err) {
// // // // // // // // //       alert("❌ Error uploading product");
// // // // // // // // //     } finally {
// // // // // // // // //       setLoading(false);
// // // // // // // // //     }
// // // // // // // // //   };

// // // // // // // // //   return (
// // // // // // // // //     <div style={{ padding: 24, maxWidth: 600 }}>
// // // // // // // // //       <h1 style={{ fontSize: 26, fontWeight: 700, marginBottom: 16 }}>
// // // // // // // // //         Add Product
// // // // // // // // //       </h1>

// // // // // // // // //       <form onSubmit={handleSubmit} style={{ display: "grid", gap: 12 }}>
// // // // // // // // //         <input
// // // // // // // // //           name="name"
// // // // // // // // //           placeholder="Product name"
// // // // // // // // //           value={form.name}
// // // // // // // // //           onChange={handleChange}
// // // // // // // // //           required
// // // // // // // // //         />

// // // // // // // // //         <input
// // // // // // // // //           name="price"
// // // // // // // // //           placeholder="Price"
// // // // // // // // //           type="number"
// // // // // // // // //           value={form.price}
// // // // // // // // //           onChange={handleChange}
// // // // // // // // //           required
// // // // // // // // //         />

// // // // // // // // //         <input
// // // // // // // // //           name="category"
// // // // // // // // //           placeholder="Category"
// // // // // // // // //           value={form.category}
// // // // // // // // //           onChange={handleChange}
// // // // // // // // //         />

// // // // // // // // //         <textarea
// // // // // // // // //           name="description"
// // // // // // // // //           placeholder="Description"
// // // // // // // // //           value={form.description}
// // // // // // // // //           onChange={handleChange}
// // // // // // // // //         />

// // // // // // // // //         <input
// // // // // // // // //           type="file"
// // // // // // // // //           accept="image/*"
// // // // // // // // //           onChange={(e) => setImage(e.target.files[0])}
// // // // // // // // //         />

// // // // // // // // //         <button disabled={loading}>
// // // // // // // // //           {loading ? "Uploading..." : "Add Product"}
// // // // // // // // //         </button>
// // // // // // // // //       </form>
// // // // // // // // //     </div>
// // // // // // // // //   );
// // // // // // // // // }

// // // // // // // // import React, { useState } from "react";

// // // // // // // // export default function AdminProducts() {
// // // // // // // //   const [showForm, setShowForm] = useState(false);
// // // // // // // //   const [form, setForm] = useState({
// // // // // // // //     name: "",
// // // // // // // //     price: "",
// // // // // // // //     category: "",
// // // // // // // //     description: "",
// // // // // // // //   });
// // // // // // // //   const [image, setImage] = useState(null);

// // // // // // // //   const handleChange = (e) => {
// // // // // // // //     setForm({ ...form, [e.target.name]: e.target.value });
// // // // // // // //   };

// // // // // // // //   const handleSubmit = async (e) => {
// // // // // // // //     e.preventDefault();

// // // // // // // //     if (!image) {
// // // // // // // //       alert("Please upload image");
// // // // // // // //       return;
// // // // // // // //     }

// // // // // // // //     const data = new FormData();
// // // // // // // //     Object.keys(form).forEach((key) => data.append(key, form[key]));
// // // // // // // //     data.append("image", image);

// // // // // // // //     try {
// // // // // // // //       const res = await fetch(
// // // // // // // //         "http://localhost:5000/api/admin/products",
// // // // // // // //         {
// // // // // // // //           method: "POST",
// // // // // // // //           body: data,
// // // // // // // //         }
// // // // // // // //       );

// // // // // // // //       if (!res.ok) throw new Error("Failed");

// // // // // // // //       alert("✅ Product uploaded successfully");
// // // // // // // //       setShowForm(false);
// // // // // // // //       setForm({ name: "", price: "", category: "", description: "" });
// // // // // // // //       setImage(null);
// // // // // // // //     } catch {
// // // // // // // //       alert("❌ Upload failed");
// // // // // // // //     }
// // // // // // // //   };

// // // // // // // //   return (
// // // // // // // //     <div style={{ padding: 24 }}>
// // // // // // // //       {/* HEADER */}
// // // // // // // //       <div style={{ display: "flex", justifyContent: "space-between" }}>
// // // // // // // //         <h1 style={{ fontSize: 26, fontWeight: 700 }}>Products</h1>
// // // // // // // //         <button
// // // // // // // //           onClick={() => setShowForm(true)}
// // // // // // // //           style={addBtn}
// // // // // // // //         >
// // // // // // // //           + Add Product
// // // // // // // //         </button>
// // // // // // // //       </div>

// // // // // // // //       {/* ADD PRODUCT MODAL */}
// // // // // // // //       {showForm && (
// // // // // // // //         <div style={overlay}>
// // // // // // // //           <div style={modal}>
// // // // // // // //             <h2>Add New Product</h2>

// // // // // // // //             <form onSubmit={handleSubmit} style={{ display: "grid", gap: 10 }}>
// // // // // // // //               <input
// // // // // // // //                 name="name"
// // // // // // // //                 placeholder="Product Name"
// // // // // // // //                 value={form.name}
// // // // // // // //                 onChange={handleChange}
// // // // // // // //                 required
// // // // // // // //               />

// // // // // // // //               <input
// // // // // // // //                 name="price"
// // // // // // // //                 type="number"
// // // // // // // //                 placeholder="Price"
// // // // // // // //                 value={form.price}
// // // // // // // //                 onChange={handleChange}
// // // // // // // //                 required
// // // // // // // //               />

// // // // // // // //               <input
// // // // // // // //                 name="category"
// // // // // // // //                 placeholder="Category"
// // // // // // // //                 value={form.category}
// // // // // // // //                 onChange={handleChange}
// // // // // // // //               />

// // // // // // // //               <textarea
// // // // // // // //                 name="description"
// // // // // // // //                 placeholder="Description"
// // // // // // // //                 value={form.description}
// // // // // // // //                 onChange={handleChange}
// // // // // // // //               />

// // // // // // // //               <input
// // // // // // // //                 type="file"
// // // // // // // //                 accept="image/*"
// // // // // // // //                 onChange={(e) => setImage(e.target.files[0])}
// // // // // // // //               />

// // // // // // // //               <div style={{ display: "flex", gap: 10 }}>
// // // // // // // //                 <button type="submit">Upload</button>
// // // // // // // //                 <button type="button" onClick={() => setShowForm(false)}>
// // // // // // // //                   Cancel
// // // // // // // //                 </button>
// // // // // // // //               </div>
// // // // // // // //             </form>
// // // // // // // //           </div>
// // // // // // // //         </div>
// // // // // // // //       )}
// // // // // // // //     </div>
// // // // // // // //   );
// // // // // // // // }

// // // // // // // // /* ---------- STYLES ---------- */
// // // // // // // // const addBtn = {
// // // // // // // //   padding: "8px 16px",
// // // // // // // //   borderRadius: 8,
// // // // // // // //   border: "none",
// // // // // // // //   background: "#1d4ed8",
// // // // // // // //   color: "white",
// // // // // // // //   cursor: "pointer",
// // // // // // // //   fontWeight: 600,
// // // // // // // // };

// // // // // // // // const overlay = {
// // // // // // // //   position: "fixed",
// // // // // // // //   inset: 0,
// // // // // // // //   background: "rgba(0,0,0,0.5)",
// // // // // // // //   display: "flex",
// // // // // // // //   alignItems: "center",
// // // // // // // //   justifyContent: "center",
// // // // // // // //   zIndex: 200,
// // // // // // // // };

// // // // // // // // const modal = {
// // // // // // // //   background: "white",
// // // // // // // //   padding: 20,
// // // // // // // //   borderRadius: 12,
// // // // // // // //   width: 400,
// // // // // // // // };

// // // // // // // import React, { useState } from "react";

// // // // // // // export default function AdminProducts() {
// // // // // // //   const [form, setForm] = useState({
// // // // // // //     name: "",
// // // // // // //     price: "",
// // // // // // //     category: "leggings",
// // // // // // //     ageGroup: "3-4",
// // // // // // //     color: "black",
// // // // // // //     stock: 1, // 🔥 DEFAULT > 0
// // // // // // //     description: "",
// // // // // // //   });
// // // // // // //   const [image, setImage] = useState(null);

// // // // // // //   const handleChange = (e) =>
// // // // // // //     setForm({ ...form, [e.target.name]: e.target.value });

// // // // // // //   const submit = async (e) => {
// // // // // // //     e.preventDefault();

// // // // // // //     const data = new FormData();
// // // // // // //     Object.keys(form).forEach((k) => data.append(k, form[k]));
// // // // // // //     data.append("image", image);

// // // // // // //     await fetch("http://localhost:5000/api/admin/products", {
// // // // // // //       method: "POST",
// // // // // // //       body: data,
// // // // // // //     });

// // // // // // //     alert("✅ Product Added");
// // // // // // //   };

// // // // // // //   return (
// // // // // // //     <form onSubmit={submit} style={{ padding: 24, maxWidth: 400 }}>
// // // // // // //       <h2>Add Product</h2>

// // // // // // //       <input name="name" placeholder="Name" onChange={handleChange} required />
// // // // // // //       <input name="price" type="number" placeholder="Price" onChange={handleChange} required />
// // // // // // //       <input name="stock" type="number" placeholder="Stock" onChange={handleChange} required />

// // // // // // //       <select name="category" onChange={handleChange}>
// // // // // // //         <option value="leggings">Leggings</option>
// // // // // // //         <option value="jeggings">Jeggings</option>
// // // // // // //       </select>

// // // // // // //       <select name="ageGroup" onChange={handleChange}>
// // // // // // //         <option>3-4</option><option>4-5</option><option>5-6</option>
// // // // // // //         <option>6-7</option><option>7-8</option><option>8-9</option>
// // // // // // //       </select>

// // // // // // //       <select name="color" onChange={handleChange}>
// // // // // // //         <option>black</option><option>red</option><option>blue</option>
// // // // // // //       </select>

// // // // // // //       <textarea name="description" placeholder="Description" onChange={handleChange} />
// // // // // // //       <input type="file" onChange={(e) => setImage(e.target.files[0])} required />

// // // // // // //       <button>Add Product</button>
// // // // // // //     </form>
// // // // // // //   );
// // // // // // // }
// // // // // // import React, { useEffect, useState } from "react";

// // // // // // export default function AdminProducts() {
// // // // // //   const [products, setProducts] = useState([]);
// // // // // //   const [loading, setLoading] = useState(true);

// // // // // //   // 🔹 Fetch all products
// // // // // //   const fetchProducts = async () => {
// // // // // //     try {
// // // // // //       const res = await fetch("http://localhost:5000/api/products");
// // // // // //       const data = await res.json();
// // // // // //       setProducts(data);
// // // // // //     } catch (err) {
// // // // // //       alert("❌ Failed to load products");
// // // // // //     } finally {
// // // // // //       setLoading(false);
// // // // // //     }
// // // // // //   };

// // // // // //   useEffect(() => {
// // // // // //     fetchProducts();
// // // // // //   }, []);

// // // // // //   // 🔹 Delete product
// // // // // //   const deleteProduct = async (id) => {
// // // // // //     if (!window.confirm("Delete this product?")) return;

// // // // // //     await fetch(`http://localhost:5000/api/admin/products/${id}`, {
// // // // // //       method: "DELETE",
// // // // // //     });

// // // // // //     setProducts(products.filter((p) => p._id !== id));
// // // // // //   };

// // // // // //   if (loading) return <p style={{ padding: 24 }}>Loading...</p>;

// // // // // //   return (
// // // // // //     <div style={{ padding: 24 }}>
// // // // // //       <h1 style={{ fontSize: 26, fontWeight: 700, marginBottom: 20 }}>
// // // // // //         Admin Products
// // // // // //       </h1>

// // // // // //       <div style={grid}>
// // // // // //         {products.map((p) => (
// // // // // //           <div key={p._id} style={card}>
// // // // // //             <img
// // // // // //               src={p.imageUrl}
// // // // // //               alt={p.name}
// // // // // //               style={{ width: "100%", height: 180, objectFit: "cover" }}
// // // // // //             />

// // // // // //             <h3>{p.name}</h3>
// // // // // //             <p>₹{p.price}</p>
// // // // // //             <p>Stock: {p.stock}</p>

// // // // // //             <div style={{ display: "flex", gap: 10 }}>
// // // // // //               <button style={editBtn}>✏️ Edit</button>
// // // // // //               <button
// // // // // //                 style={deleteBtn}
// // // // // //                 onClick={() => deleteProduct(p._id)}
// // // // // //               >
// // // // // //                 🗑 Delete
// // // // // //               </button>
// // // // // //             </div>
// // // // // //           </div>
// // // // // //         ))}
// // // // // //       </div>
// // // // // //     </div>
// // // // // //   );
// // // // // // }

// // // // // // /* ---------------- STYLES ---------------- */
// // // // // // const grid = {
// // // // // //   display: "grid",
// // // // // //   gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
// // // // // //   gap: 20,
// // // // // // };

// // // // // // const card = {
// // // // // //   border: "1px solid #e5e7eb",
// // // // // //   borderRadius: 10,
// // // // // //   padding: 12,
// // // // // // };

// // // // // // const editBtn = {
// // // // // //   flex: 1,
// // // // // //   padding: 6,
// // // // // //   background: "#2563eb",
// // // // // //   color: "white",
// // // // // //   border: "none",
// // // // // //   borderRadius: 6,
// // // // // //   cursor: "pointer",
// // // // // // };

// // // // // // const deleteBtn = {
// // // // // //   flex: 1,
// // // // // //   padding: 6,
// // // // // //   background: "#dc2626",
// // // // // //   color: "white",
// // // // // //   border: "none",
// // // // // //   borderRadius: 6,
// // // // // //   cursor: "pointer",
// // // // // // };
// // // // // import React, { useEffect, useState } from "react";
// // // // // import apiFetch from "../../utils/api";

// // // // // const AdminProducts = () => {
// // // // //   const [products, setProducts] = useState([]);
// // // // //   const token = localStorage.getItem("token");

// // // // //   useEffect(() => {
// // // // //     loadProducts();
// // // // //   }, []);

// // // // //   const loadProducts = async () => {
// // // // //     try {
// // // // //       const data = await apiFetch("/products");
// // // // //       setProducts(data);
// // // // //     } catch (err) {
// // // // //       console.error("Failed to load products");
// // // // //     }
// // // // //   };

// // // // //   const deleteProduct = async (id) => {
// // // // //     if (!window.confirm("Delete this product?")) return;

// // // // //     try {
// // // // //       await apiFetch(
// // // // //         `/admin/products/${id}`,
// // // // //         { method: "DELETE" },
// // // // //         token
// // // // //       );
// // // // //       loadProducts();
// // // // //     } catch (err) {
// // // // //       alert("Delete failed");
// // // // //     }
// // // // //   };

// // // // //   const editProduct = (product) => {
// // // // //     alert(
// // // // //       `EDIT PRODUCT (NEXT STEP)\n\nName: ${product.name}\nPrice: ${product.price}`
// // // // //     );
// // // // //   };

// // // // //   return (
// // // // //     <div style={{ padding: "20px" }}>
// // // // //       <h2 style={{ marginBottom: "20px" }}>🛠 Admin Products</h2>

// // // // //       <div
// // // // //         style={{
// // // // //           display: "grid",
// // // // //           gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
// // // // //           gap: "20px",
// // // // //         }}
// // // // //       >
// // // // //         {products.map((p) => (
// // // // //           <div
// // // // //             key={p._id}
// // // // //             style={{
// // // // //               border: "1px solid #ddd",
// // // // //               borderRadius: "8px",
// // // // //               padding: "10px",
// // // // //               background: "#fff",
// // // // //             }}
// // // // //           >
// // // // //             <img
// // // // //               src={p.imageUrl}
// // // // //               alt={p.name}
// // // // //               style={{
// // // // //                 width: "100%",
// // // // //                 height: "180px",
// // // // //                 objectFit: "cover",
// // // // //                 borderRadius: "6px",
// // // // //               }}
// // // // //             />

// // // // //             <h4 style={{ margin: "10px 0 5px" }}>{p.name}</h4>
// // // // //             <p style={{ margin: "0 0 10px" }}>₹{p.price}</p>

// // // // //             <div style={{ display: "flex", gap: "10px" }}>
// // // // //               <button
// // // // //                 onClick={() => editProduct(p)}
// // // // //                 style={{
// // // // //                   flex: 1,
// // // // //                   background: "#2563eb",
// // // // //                   color: "#fff",
// // // // //                   border: "none",
// // // // //                   padding: "6px",
// // // // //                   cursor: "pointer",
// // // // //                 }}
// // // // //               >
// // // // //                 ✏️ Edit
// // // // //               </button>

// // // // //               <button
// // // // //                 onClick={() => deleteProduct(p._id)}
// // // // //                 style={{
// // // // //                   flex: 1,
// // // // //                   background: "#dc2626",
// // // // //                   color: "#fff",
// // // // //                   border: "none",
// // // // //                   padding: "6px",
// // // // //                   cursor: "pointer",
// // // // //                 }}
// // // // //               >
// // // // //                 🗑 Delete
// // // // //               </button>
// // // // //             </div>
// // // // //           </div>
// // // // //         ))}
// // // // //       </div>
// // // // //     </div>
// // // // //   );
// // // // // };

// // // // // export default AdminProducts;
// // // // import React, { useEffect, useState } from "react";
// // // // import { useNavigate } from "react-router-dom";
// // // // import { apiFetch } from "../../utils/api";

// // // // export default function AdminProducts() {
// // // //   const [products, setProducts] = useState([]);
// // // //   const navigate = useNavigate();

// // // //   useEffect(() => {
// // // //     loadProducts();
// // // //   }, []);

// // // //   const loadProducts = async () => {
// // // //     try {
// // // //       const data = await apiFetch("/products");
// // // //       setProducts(data);
// // // //     } catch (err) {
// // // //       alert("❌ Failed to load products");
// // // //     }
// // // //   };

// // // //   const deleteProduct = async (id) => {
// // // //     if (!window.confirm("Delete this product?")) return;

// // // //     try {
// // // //       await apiFetch(`/admin/products/${id}`, {
// // // //         method: "DELETE",
// // // //       });
// // // //       loadProducts();
// // // //     } catch {
// // // //       alert("❌ Delete failed");
// // // //     }
// // // //   };

// // // //   return (
// // // //     <div style={{ padding: 20 }}>
// // // //       <h2 style={{ marginBottom: 20 }}>🛠 Admin Products</h2>

// // // //       <div style={styles.grid}>
// // // //         {products.map((p) => (
// // // //           <div key={p._id} style={styles.card}>
// // // //             <img
// // // //               src={p.imageUrl}
// // // //               alt={p.name}
// // // //               style={styles.image}
// // // //             />

// // // //             <h4>{p.name}</h4>
// // // //             <p>₹{p.price}</p>
// // // //             <p>Stock: {p.stock}</p>

// // // //             <div style={styles.actions}>
// // // //               <button
// // // //                 style={styles.edit}
// // // //                 onClick={() =>
// // // //                   navigate(`/admin/products/edit/${p._id}`)
// // // //                 }
// // // //               >
// // // //                 ✏️ Edit
// // // //               </button>

// // // //               <button
// // // //                 style={styles.delete}
// // // //                 onClick={() => deleteProduct(p._id)}
// // // //               >
// // // //                 🗑 Delete
// // // //               </button>
// // // //             </div>
// // // //           </div>
// // // //         ))}
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // }

// // // // /* ---------- STYLES ---------- */
// // // // const styles = {
// // // //   grid: {
// // // //     display: "grid",
// // // //     gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
// // // //     gap: 20,
// // // //   },
// // // //   card: {
// // // //     border: "1px solid #e5e7eb",
// // // //     borderRadius: 10,
// // // //     padding: 12,
// // // //     background: "#fff",
// // // //   },
// // // //   image: {
// // // //     width: "100%",
// // // //     height: 180,
// // // //     objectFit: "cover",
// // // //     borderRadius: 8,
// // // //     marginBottom: 10,
// // // //   },
// // // //   actions: {
// // // //     display: "flex",
// // // //     gap: 10,
// // // //   },
// // // //   edit: {
// // // //     flex: 1,
// // // //     background: "#2563eb",
// // // //     color: "white",
// // // //     border: "none",
// // // //     padding: 6,
// // // //     borderRadius: 6,
// // // //     cursor: "pointer",
// // // //   },
// // // //   delete: {
// // // //     flex: 1,
// // // //     background: "#dc2626",
// // // //     color: "white",
// // // //     border: "none",
// // // //     padding: 6,
// // // //     borderRadius: 6,
// // // //     cursor: "pointer",
// // // //   },
// // // // };
// // // import React, { useEffect, useState } from "react";
// // // import { useNavigate, useLocation } from "react-router-dom";
// // // import { apiFetch } from "../../utils/api";

// // // export default function AdminProducts() {
// // //   const [products, setProducts] = useState([]);
// // //   const navigate = useNavigate();
// // //   const location = useLocation(); // ✅ IMPORTANT

// // //   /* ================= LOAD PRODUCTS ================= */
// // //   const loadProducts = async () => {
// // //     try {
// // //       const data = await apiFetch("/products");
// // //       setProducts(data);
// // //     } catch (err) {
// // //       alert("❌ Failed to load products");
// // //     }
// // //   };

// // //   /* 
// // //     🔥 THIS IS THE FIX
// // //     - Page load pe bhi chalega
// // //     - Edit page se wapas aane par bhi chalega
// // //   */
// // //   useEffect(() => {
// // //     loadProducts();
// // //   }, [location.state]);

// // //   /* ================= DELETE ================= */
// // //   const deleteProduct = async (id) => {
// // //     if (!window.confirm("Delete this product?")) return;

// // //     try {
// // //       await apiFetch(`/admin/products/${id}`, { method: "DELETE" });
// // //       loadProducts();
// // //     } catch {
// // //       alert("❌ Delete failed");
// // //     }
// // //   };

// // //   return (
// // //     <div style={{ padding: 20 }}>
// // //       <h2 style={{ marginBottom: 20 }}>🛠 Admin Products</h2>

// // //       <div style={styles.grid}>
// // //         {products.map((p) => (
// // //           <div key={p._id} style={styles.card}>
// // //             <img src={p.imageUrl} alt={p.name} style={styles.image} />

// // //             <h4>{p.name}</h4>
// // //             <p>₹{p.price}</p>
// // //             <p>Stock: {p.stock}</p>

// // //             <div style={styles.actions}>
// // //               <button
// // //                 style={styles.edit}
// // //                 onClick={() =>
// // //                   navigate(`/admin/products/edit/${p._id}`)
// // //                 }
// // //               >
// // //                 ✏️ Edit
// // //               </button>

// // //               <button
// // //                 style={styles.delete}
// // //                 onClick={() => deleteProduct(p._id)}
// // //               >
// // //                 🗑 Delete
// // //               </button>
// // //             </div>
// // //           </div>
// // //         ))}
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // // /* ---------- STYLES ---------- */
// // // const styles = {
// // //   grid: {
// // //     display: "grid",
// // //     gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
// // //     gap: 20,
// // //   },
// // //   card: {
// // //     border: "1px solid #e5e7eb",
// // //     borderRadius: 10,
// // //     padding: 12,
// // //     background: "#fff",
// // //   },
// // //   image: {
// // //     width: "100%",
// // //     height: 180,
// // //     objectFit: "cover",
// // //     borderRadius: 8,
// // //     marginBottom: 10,
// // //   },
// // //   actions: {
// // //     display: "flex",
// // //     gap: 10,
// // //   },
// // //   edit: {
// // //     flex: 1,
// // //     background: "#2563eb",
// // //     color: "white",
// // //     border: "none",
// // //     padding: 6,
// // //     borderRadius: 6,
// // //     cursor: "pointer",
// // //   },
// // //   delete: {
// // //     flex: 1,
// // //     background: "#dc2626",
// // //     color: "white",
// // //     border: "none",
// // //     padding: 6,
// // //     borderRadius: 6,
// // //     cursor: "pointer",
// // //   },
// // // };
// // import React, { useEffect, useState } from "react";
// // import { useNavigate } from "react-router-dom";
// // import { apiFetch } from "../../utils/api";

// // export default function AdminProducts() {
// //   const [products, setProducts] = useState([]);
// //   const navigate = useNavigate();

// //   useEffect(() => {
// //     loadProducts();
// //   }, []);

// //   const loadProducts = async () => {
// //     try {
// //       const data = await apiFetch("/products");
// //       setProducts(data);
// //     } catch {
// //       alert("❌ Failed to load products");
// //     }
// //   };

// //   return (
// //     <div style={{ padding: 20 }}>
// //       <h2>🛠 Admin Products</h2>

// //       <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,220px)", gap: 20 }}>
// //         {products.map((p) => (
// //           <div key={p._id} style={{ border: "1px solid #ddd", padding: 10 }}>
// //             <h4>{p.name}</h4>
// //             <p>₹{p.price}</p>
// //             <p>Stock: {p.stock}</p>

// //             <button onClick={() => navigate(`/admin/products/edit/${p._id}`)}>
// //               ✏️ Edit
// //             </button>
// //           </div>
// //         ))}
// //       </div>
// //     </div>
// //   );
// // }

// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { apiFetch } from "../../utils/api";

// export default function AdminProducts() {
//   const [products, setProducts] = useState([]);
//   const navigate = useNavigate();

//   /* ---------- LOAD PRODUCTS ---------- */
//   useEffect(() => {
//     loadProducts();
//   }, []);

//   const loadProducts = async () => {
//     try {
//       const data = await apiFetch("/products");
//       setProducts(data);
//     } catch {
//       alert("❌ Failed to load products");
//     }
//   };

//   /* ---------- DELETE PRODUCT ---------- */
//   const deleteProduct = async (id) => {
//     const ok = window.confirm("❗ Are you sure you want to delete this product?");
//     if (!ok) return;

//     try {
//       await apiFetch(`/admin/products/${id}`, {
//         method: "DELETE",
//       });

//       // 🔥 UI refresh without reload
//       setProducts((prev) => prev.filter((p) => p._id !== id));

//       alert("✅ Product deleted");
//     } catch {
//       alert("❌ Delete failed");
//     }
//   };

//   return (
//     <div style={{ padding: 20 }}>
//       <h2 style={{ marginBottom: 20 }}>🛠 Admin Products</h2>

//       <div style={styles.grid}>
//         {products.map((p) => (
//           <div key={p._id} style={styles.card}>
//             <img
//               src={
//                 p.imageUrl?.startsWith("http")
//                   ? p.imageUrl
//                   : `http://localhost:5000${p.imageUrl}`
//               }
//               alt={p.name}
//               style={styles.image}
//             />

//             <h4>{p.name}</h4>
//             <p>₹{p.price}</p>
//             <p>Stock: {p.stock}</p>

//             <div style={styles.actions}>
//               {/* EDIT */}
//               <button
//                 style={styles.edit}
//                 onClick={() =>
//                   navigate(`/admin/products/edit/${p._id}`)
//                 }
//               >
//                 ✏️ Edit
//               </button>

//               {/* DELETE */}
//               <button
//                 style={styles.delete}
//                 onClick={() => deleteProduct(p._id)}
//               >
//                 🗑 Delete
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// /* ---------- STYLES ---------- */
// const styles = {
//   grid: {
//     display: "grid",
//     gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
//     gap: 20,
//   },
//   card: {
//     border: "1px solid #e5e7eb",
//     borderRadius: 10,
//     padding: 12,
//     background: "#fff",
//   },
//   image: {
//     width: "100%",
//     height: 180,
//     objectFit: "cover",
//     borderRadius: 8,
//     marginBottom: 10,
//   },
//   actions: {
//     display: "flex",
//     gap: 10,
//   },
//   edit: {
//     flex: 1,
//     background: "#2563eb",
//     color: "white",
//     border: "none",
//     padding: 6,
//     borderRadius: 6,
//     cursor: "pointer",
//   },
//   delete: {
//     flex: 1,
//     background: "#dc2626",
//     color: "white",
//     border: "none",
//     padding: 6,
//     borderRadius: 6,
//     cursor: "pointer",
//   },
// };

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiFetch } from "../../utils/api";

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  /* ---------- LOAD PRODUCTS ---------- */
  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const data = await apiFetch("/products");
      setProducts(data);
    } catch {
      alert("❌ Failed to load products");
    }
  };

  /* ---------- DELETE PRODUCT ---------- */
  const deleteProduct = async (id) => {
    const ok = window.confirm("❗ Are you sure you want to delete this product?");
    if (!ok) return;

    try {
      await apiFetch(`/admin/products/${id}`, {
        method: "DELETE",
      });

      // 🔥 UI refresh without reload
      setProducts((prev) => prev.filter((p) => p._id !== id));

      alert("✅ Product deleted");
    } catch {
      alert("❌ Delete failed");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2 style={{ marginBottom: 20 }}>🛠 Admin Products</h2>

      <div style={styles.grid}>
        {products.map((p) => (
          <div key={p._id} style={styles.card}>
            <img
              src={
                p.imageUrl?.startsWith("http")
                  ? p.imageUrl
                  : `http://localhost:5000${p.imageUrl}`
              }
              alt={p.name}
              style={styles.image}
            />

            <h4>{p.name}</h4>
            <p>₹{p.price}</p>
            <p>Stock: {p.stock}</p>

            <div style={styles.actions}>
              {/* EDIT */}
              <button
                style={styles.edit}
                onClick={() =>
                  navigate(`/admin/products/edit/${p._id}`)
                }
              >
                ✏️ Edit
              </button>

              {/* DELETE */}
              <button
                style={styles.delete}
                onClick={() => deleteProduct(p._id)}
              >
                🗑 Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- STYLES ---------- */
const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
    gap: 20,
  },
  card: {
    border: "1px solid #e5e7eb",
    borderRadius: 10,
    padding: 12,
    background: "#fff",
  },
  image: {
    width: "100%",
    height: 180,
    objectFit: "cover",
    borderRadius: 8,
    marginBottom: 10,
  },
  actions: {
    display: "flex",
    gap: 10,
  },
  edit: {
    flex: 1,
    background: "#2563eb",
    color: "white",
    border: "none",
    padding: 6,
    borderRadius: 6,
    cursor: "pointer",
  },
  delete: {
    flex: 1,
    background: "#dc2626",
    color: "white",
    border: "none",
    padding: 6,
    borderRadius: 6,
    cursor: "pointer",
  },
};
