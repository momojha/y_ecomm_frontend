// // // // // // // import React, { useEffect, useState } from "react";
// // // // // // // import { useParams, useNavigate } from "react-router-dom";
// // // // // // // import { apiFetch } from "../../utils/api";

// // // // // // // export default function AdminEditProduct() {
// // // // // // //   const { id } = useParams();
// // // // // // //   const navigate = useNavigate();

// // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // //   const [form, setForm] = useState({
// // // // // // //     name: "",
// // // // // // //     price: "",
// // // // // // //     stock: "",
// // // // // // //     imageUrl: "",
// // // // // // //     description: "",
// // // // // // //   });

// // // // // // //   useEffect(() => {
// // // // // // //     fetchProduct();
// // // // // // //   }, []);

// // // // // // //   const fetchProduct = async () => {
// // // // // // //     try {
// // // // // // //       const data = await apiFetch(`/products/${id}`);
// // // // // // //       setForm({
// // // // // // //         name: data.name || "",
// // // // // // //         price: data.price || "",
// // // // // // //         stock: data.stock || "",
// // // // // // //         imageUrl: data.imageUrl || "",
// // // // // // //         description: data.description || "",
// // // // // // //       });
// // // // // // //       setLoading(false);
// // // // // // //     } catch (err) {
// // // // // // //       alert("Failed to load product");
// // // // // // //       navigate("/admin/products");
// // // // // // //     }
// // // // // // //   };

// // // // // // //   const handleChange = (e) => {
// // // // // // //     setForm({ ...form, [e.target.name]: e.target.value });
// // // // // // //   };

// // // // // // //   const handleSubmit = async (e) => {
// // // // // // //     e.preventDefault();

// // // // // // //     try {
// // // // // // //       await apiFetch(`/products/${id}`, {
// // // // // // //         method: "PUT",
// // // // // // //         body: JSON.stringify(form),
// // // // // // //       });

// // // // // // //       alert("✅ Product updated successfully");
// // // // // // //       navigate("/admin/products");
// // // // // // //     } catch (err) {
// // // // // // //       alert("Update failed");
// // // // // // //     }
// // // // // // //   };

// // // // // // //   if (loading) return <p style={{ padding: 20 }}>Loading...</p>;

// // // // // // //   return (
// // // // // // //     <div style={styles.page}>
// // // // // // //       <h2>Edit Product</h2>

// // // // // // //       <form onSubmit={handleSubmit} style={styles.form}>
// // // // // // //         <input
// // // // // // //           name="name"
// // // // // // //           placeholder="Product Name"
// // // // // // //           value={form.name}
// // // // // // //           onChange={handleChange}
// // // // // // //           required
// // // // // // //         />

// // // // // // //         <input
// // // // // // //           name="price"
// // // // // // //           type="number"
// // // // // // //           placeholder="Price"
// // // // // // //           value={form.price}
// // // // // // //           onChange={handleChange}
// // // // // // //           required
// // // // // // //         />

// // // // // // //         <input
// // // // // // //           name="stock"
// // // // // // //           type="number"
// // // // // // //           placeholder="Stock"
// // // // // // //           value={form.stock}
// // // // // // //           onChange={handleChange}
// // // // // // //           required
// // // // // // //         />

// // // // // // //         <input
// // // // // // //           name="imageUrl"
// // // // // // //           placeholder="Image URL"
// // // // // // //           value={form.imageUrl}
// // // // // // //           onChange={handleChange}
// // // // // // //         />

// // // // // // //         <textarea
// // // // // // //           name="description"
// // // // // // //           placeholder="Description"
// // // // // // //           value={form.description}
// // // // // // //           onChange={handleChange}
// // // // // // //           rows={4}
// // // // // // //         />

// // // // // // //         {form.imageUrl && (
// // // // // // //           <img
// // // // // // //             src={form.imageUrl}
// // // // // // //             alt="preview"
// // // // // // //             style={styles.preview}
// // // // // // //           />
// // // // // // //         )}

// // // // // // //         <button type="submit" style={styles.save}>
// // // // // // //           💾 Save Changes
// // // // // // //         </button>
// // // // // // //       </form>
// // // // // // //     </div>
// // // // // // //   );
// // // // // // // }

// // // // // // // /* ---------- STYLES ---------- */
// // // // // // // const styles = {
// // // // // // //   page: {
// // // // // // //     padding: 20,
// // // // // // //     maxWidth: 500,
// // // // // // //     margin: "auto",
// // // // // // //   },
// // // // // // //   form: {
// // // // // // //     display: "flex",
// // // // // // //     flexDirection: "column",
// // // // // // //     gap: 12,
// // // // // // //   },
// // // // // // //   preview: {
// // // // // // //     width: "100%",
// // // // // // //     height: 200,
// // // // // // //     objectFit: "cover",
// // // // // // //     borderRadius: 8,
// // // // // // //     marginTop: 10,
// // // // // // //   },
// // // // // // //   save: {
// // // // // // //     padding: 12,
// // // // // // //     borderRadius: 8,
// // // // // // //     border: "none",
// // // // // // //     background: "#16a34a",
// // // // // // //     color: "white",
// // // // // // //     fontWeight: 700,
// // // // // // //     cursor: "pointer",
// // // // // // //   },
// // // // // // // };
// // // // // // import React, { useEffect, useState } from "react";
// // // // // // import { useParams, useNavigate } from "react-router-dom";
// // // // // // import apiFetch from "../../utils/api";

// // // // // // export default function AdminEditProduct() {
// // // // // //   const { id } = useParams();
// // // // // //   const navigate = useNavigate();
// // // // // //   const token = localStorage.getItem("token");

// // // // // //   const [form, setForm] = useState({
// // // // // //     name: "",
// // // // // //     price: "",
// // // // // //     stock: "",
// // // // // //     category: "",
// // // // // //     description: "",
// // // // // //   });

// // // // // //   useEffect(() => {
// // // // // //     const fetchProduct = async () => {
// // // // // //       try {
// // // // // //         const data = await apiFetch(`/products/${id}`);
// // // // // //         setForm({
// // // // // //           name: data.name,
// // // // // //           price: data.price,
// // // // // //           stock: data.stock,
// // // // // //           category: data.category,
// // // // // //           description: data.description,
// // // // // //         });
// // // // // //       } catch (err) {
// // // // // //         alert("❌ Failed to load product");
// // // // // //       }
// // // // // //     };

// // // // // //     fetchProduct();
// // // // // //   }, [id]); // ✅ warning gone

// // // // // //   const handleChange = (e) =>
// // // // // //     setForm({ ...form, [e.target.name]: e.target.value });

// // // // // //   const handleSubmit = async (e) => {
// // // // // //     e.preventDefault();

// // // // // //     try {
// // // // // //       await apiFetch(
// // // // // //         `/admin/products/${id}`,
// // // // // //         {
// // // // // //           method: "PUT",
// // // // // //           body: JSON.stringify(form),
// // // // // //         },
// // // // // //         token
// // // // // //       );

// // // // // //       alert("✅ Product updated");
// // // // // //       navigate("/admin/products");
// // // // // //     } catch {
// // // // // //       alert("❌ Update failed");
// // // // // //     }
// // // // // //   };

// // // // // //   return (
// // // // // //     <div style={{ padding: 24, maxWidth: 500 }}>
// // // // // //       <h2>Edit Product</h2>

// // // // // //       <form onSubmit={handleSubmit} style={{ display: "grid", gap: 12 }}>
// // // // // //         <input
// // // // // //           name="name"
// // // // // //           value={form.name}
// // // // // //           onChange={handleChange}
// // // // // //           placeholder="Product Name"
// // // // // //           required
// // // // // //         />

// // // // // //         <input
// // // // // //           name="price"
// // // // // //           type="number"
// // // // // //           value={form.price}
// // // // // //           onChange={handleChange}
// // // // // //           placeholder="Price"
// // // // // //           required
// // // // // //         />

// // // // // //         <input
// // // // // //           name="stock"
// // // // // //           type="number"
// // // // // //           value={form.stock}
// // // // // //           onChange={handleChange}
// // // // // //           placeholder="Stock"
// // // // // //           required
// // // // // //         />

// // // // // //         <input
// // // // // //           name="category"
// // // // // //           value={form.category}
// // // // // //           onChange={handleChange}
// // // // // //           placeholder="Category"
// // // // // //         />

// // // // // //         <textarea
// // // // // //           name="description"
// // // // // //           value={form.description}
// // // // // //           onChange={handleChange}
// // // // // //           placeholder="Description"
// // // // // //         />

// // // // // //         <div style={{ display: "flex", gap: 10 }}>
// // // // // //           <button type="submit">💾 Save</button>
// // // // // //           <button
// // // // // //             type="button"
// // // // // //             onClick={() => navigate("/admin/products")}
// // // // // //           >
// // // // // //             ❌ Cancel
// // // // // //           </button>
// // // // // //         </div>
// // // // // //       </form>
// // // // // //     </div>
// // // // // //   );
// // // // // // }

// // // // // import React, { useEffect, useState } from "react";
// // // // // import { useParams, useNavigate } from "react-router-dom";
// // // // // import apiFetch from "../../utils/api";

// // // // // export default function AdminEditProduct() {
// // // // //   const { id } = useParams();
// // // // //   const navigate = useNavigate();
// // // // //   const token = localStorage.getItem("token");

// // // // //   const [form, setForm] = useState({
// // // // //     name: "",
// // // // //     price: "",
// // // // //     stock: "",
// // // // //     category: "",
// // // // //     description: "",
// // // // //   });

// // // // //   useEffect(() => {
// // // // //     const fetchProduct = async () => {
// // // // //       try {
// // // // //         const data = await apiFetch(
// // // // //           `/admin/products/${id}`,   // ✅ CORRECT
// // // // //           {},
// // // // //           token                      // ✅ AUTH
// // // // //         );

// // // // //         setForm({
// // // // //           name: data.name,
// // // // //           price: data.price,
// // // // //           stock: data.stock,
// // // // //           category: data.category,
// // // // //           description: data.description,
// // // // //         });
// // // // //       } catch (err) {
// // // // //         console.error(err);
// // // // //         alert("❌ Failed to load product");
// // // // //       }
// // // // //     };

// // // // //     fetchProduct();
// // // // //   }, [id, token]);

// // // // //   const handleChange = (e) =>
// // // // //     setForm({ ...form, [e.target.name]: e.target.value });

// // // // //   const handleSubmit = async (e) => {
// // // // //     e.preventDefault();

// // // // //     try {
// // // // //       await apiFetch(
// // // // //         `/admin/products/${id}`,
// // // // //         {
// // // // //           method: "PUT",
// // // // //           body: JSON.stringify(form),
// // // // //         },
// // // // //         token
// // // // //       );

// // // // //       alert("✅ Product updated successfully");
// // // // //       navigate("/admin/products");
// // // // //     } catch {
// // // // //       alert("❌ Update failed");
// // // // //     }
// // // // //   };

// // // // //   return (
// // // // //     <div style={{ padding: 24, maxWidth: 500 }}>
// // // // //       <h2>Edit Product</h2>

// // // // //       <form onSubmit={handleSubmit} style={{ display: "grid", gap: 12 }}>
// // // // //         <input name="name" value={form.name} onChange={handleChange} required />
// // // // //         <input name="price" type="number" value={form.price} onChange={handleChange} required />
// // // // //         <input name="stock" type="number" value={form.stock} onChange={handleChange} required />
// // // // //         <input name="category" value={form.category} onChange={handleChange} />
// // // // //         <textarea name="description" value={form.description} onChange={handleChange} />

// // // // //         <div style={{ display: "flex", gap: 10 }}>
// // // // //           <button type="submit">💾 Save</button>
// // // // //           <button type="button" onClick={() => navigate("/admin/products")}>
// // // // //             ❌ Cancel
// // // // //           </button>
// // // // //         </div>
// // // // //       </form>
// // // // //     </div>
// // // // //   );
// // // // // }
// // // // import React, { useEffect, useState } from "react";
// // // // import { useParams, useNavigate } from "react-router-dom";
// // // // import apiFetch from "../../utils/api";

// // // // export default function AdminEditProduct() {
// // // //   const { id } = useParams();
// // // //   const navigate = useNavigate();
// // // //   const token = localStorage.getItem("token");

// // // //   const [loading, setLoading] = useState(true);
// // // //   const [image, setImage] = useState(null);

// // // //   const [form, setForm] = useState({
// // // //     name: "",
// // // //     price: "",
// // // //     stock: "",
// // // //     category: "",
// // // //     description: "",
// // // //     status: "active",
// // // //     imageUrl: "",
// // // //   });

// // // //   /* ---------- LOAD PRODUCT ---------- */
// // // //   useEffect(() => {
// // // //     const fetchProduct = async () => {
// // // //       try {
// // // //         const data = await apiFetch(
// // // //           `/admin/products/${id}`,
// // // //           {},
// // // //           token
// // // //         );

// // // //         setForm({
// // // //           name: data.name,
// // // //           price: data.price,
// // // //           stock: data.stock,
// // // //           category: data.category || "",
// // // //           description: data.description || "",
// // // //           status: data.status || "active",
// // // //           imageUrl: data.imageUrl,
// // // //         });

// // // //         setLoading(false);
// // // //       } catch {
// // // //         alert("❌ Failed to load product");
// // // //         navigate("/admin/products");
// // // //       }
// // // //     };

// // // //     fetchProduct();
// // // //   }, [id, token, navigate]);

// // // //   const handleChange = (e) =>
// // // //     setForm({ ...form, [e.target.name]: e.target.value });

// // // //   /* ---------- SAVE ---------- */
// // // //   const handleSubmit = async (e) => {
// // // //     e.preventDefault();

// // // //     const data = new FormData();
// // // //     Object.keys(form).forEach((k) => data.append(k, form[k]));
// // // //     if (image) data.append("image", image);

// // // //     try {
// // // //       await apiFetch(
// // // //         `/admin/products/${id}`,
// // // //         { method: "PUT", body: data },
// // // //         token
// // // //       );

// // // //       alert("✅ Product updated successfully");
// // // //       navigate("/admin/products");
// // // //     } catch {
// // // //       alert("❌ Update failed");
// // // //     }
// // // //   };

// // // //   if (loading) return <p style={{ padding: 24 }}>Loading...</p>;

// // // //   return (
// // // //     <div style={container}>
// // // //       <h2>Edit Product</h2>

// // // //       <form onSubmit={handleSubmit} style={formStyle}>
// // // //         <input
// // // //           name="name"
// // // //           value={form.name}
// // // //           onChange={handleChange}
// // // //           placeholder="Product Name"
// // // //           required
// // // //         />

// // // //         <input
// // // //           name="price"
// // // //           type="number"
// // // //           value={form.price}
// // // //           onChange={handleChange}
// // // //           placeholder="Price"
// // // //           required
// // // //         />

// // // //         <input
// // // //           name="stock"
// // // //           type="number"
// // // //           value={form.stock}
// // // //           onChange={handleChange}
// // // //           placeholder="Stock Quantity"
// // // //           required
// // // //         />

// // // //         <select name="category" value={form.category} onChange={handleChange}>
// // // //           <option value="">Select Category</option>
// // // //           <option value="leggings">Leggings</option>
// // // //           <option value="jeggings">Jeggings</option>
// // // //           <option value="kids">Kids Wear</option>
// // // //         </select>

// // // //         <select name="status" value={form.status} onChange={handleChange}>
// // // //           <option value="active">Active</option>
// // // //           <option value="inactive">Inactive</option>
// // // //         </select>

// // // //         <textarea
// // // //           name="description"
// // // //           value={form.description}
// // // //           onChange={handleChange}
// // // //           placeholder="Product Description"
// // // //         />

// // // //         {/* IMAGE PREVIEW */}
// // // //         {form.imageUrl && (
// // // //           <div>
// // // //             <p>Current Image:</p>
// // // //             <img src={form.imageUrl} alt="" style={imagePreview} />
// // // //           </div>
// // // //         )}

// // // //         <input type="file" onChange={(e) => setImage(e.target.files[0])} />

// // // //         <div style={btnRow}>
// // // //           <button type="submit" style={saveBtn}>💾 Save</button>
// // // //           <button type="button" onClick={() => navigate("/admin/products")}>
// // // //             Cancel
// // // //           </button>
// // // //         </div>
// // // //       </form>
// // // //     </div>
// // // //   );
// // // // }

// // // // /* ---------- STYLES ---------- */
// // // // const container = {
// // // //   padding: 24,
// // // //   maxWidth: 500,
// // // // };

// // // // const formStyle = {
// // // //   display: "grid",
// // // //   gap: 12,
// // // // };

// // // // const imagePreview = {
// // // //   width: "100%",
// // // //   height: 180,
// // // //   objectFit: "cover",
// // // //   borderRadius: 8,
// // // // };

// // // // const btnRow = {
// // // //   display: "flex",
// // // //   gap: 10,
// // // // };

// // // // const saveBtn = {
// // // //   background: "#2563eb",
// // // //   color: "white",
// // // //   border: "none",
// // // //   padding: "8px 16px",
// // // //   cursor: "pointer",
// // // //   borderRadius: 6,
// // // // };

// // // import React, { useEffect, useState } from "react";
// // // import { useParams, useNavigate } from "react-router-dom";
// // // import apiFetch from "../../utils/api";

// // // export default function AdminEditProduct() {
// // //   const { id } = useParams();
// // //   const navigate = useNavigate();
// // //   const token = localStorage.getItem("token");

// // //   const [loading, setLoading] = useState(true);
// // //   const [image, setImage] = useState(null);

// // //   const [form, setForm] = useState({
// // //     name: "",
// // //     price: "",
// // //     stock: "",
// // //     category: "",
// // //     description: "",
// // //     imageUrl: "",
// // //   });

// // //   /* ================= LOAD PRODUCT ================= */
// // //   useEffect(() => {
// // //     async function loadProduct() {
// // //       try {
// // //         // ✅ PUBLIC PRODUCT API (WORKING)
// // //         const data = await apiFetch(`/products/${id}`);

// // //         setForm({
// // //           name: data.name,
// // //           price: data.price,
// // //           stock: data.stock,
// // //           category: data.category || "",
// // //           description: data.description || "",
// // //           imageUrl: data.imageUrl || "",
// // //         });

// // //         setLoading(false);
// // //       } catch (err) {
// // //         alert("❌ Failed to load product");
// // //         navigate("/admin/products");
// // //       }
// // //     }

// // //     loadProduct();
// // //   }, [id, navigate]);

// // //   const handleChange = (e) =>
// // //     setForm({ ...form, [e.target.name]: e.target.value });

// // //   /* ================= UPDATE PRODUCT ================= */
// // //   const handleSubmit = async (e) => {
// // //     e.preventDefault();

// // //     const data = new FormData();
// // //     Object.keys(form).forEach((k) => data.append(k, form[k]));
// // //     if (image) data.append("image", image);

// // //     try {
// // //       await apiFetch(
// // //         `/admin/products/${id}`,
// // //         { method: "PUT", body: data },
// // //         token
// // //       );

// // //       alert("✅ Product updated");
// // //       navigate("/admin/products");
// // //     } catch {
// // //       alert("❌ Update failed");
// // //     }
// // //   };

// // //   if (loading) return <p style={{ padding: 24 }}>Loading...</p>;

// // //   return (
// // //     <div style={wrap}>
// // //       <h2>Edit Product</h2>

// // //       <form onSubmit={handleSubmit} style={formStyle}>
// // //         <input
// // //           name="name"
// // //           value={form.name}
// // //           onChange={handleChange}
// // //           placeholder="Product Name"
// // //           required
// // //         />

// // //         <input
// // //           name="price"
// // //           type="number"
// // //           value={form.price}
// // //           onChange={handleChange}
// // //           placeholder="Price"
// // //           required
// // //         />

// // //         <input
// // //           name="stock"
// // //           type="number"
// // //           value={form.stock}
// // //           onChange={handleChange}
// // //           placeholder="Stock"
// // //           required
// // //         />

// // //         <input
// // //           name="category"
// // //           value={form.category}
// // //           onChange={handleChange}
// // //           placeholder="Category"
// // //         />

// // //         <textarea
// // //           name="description"
// // //           value={form.description}
// // //           onChange={handleChange}
// // //           placeholder="Description"
// // //         />

// // //         {form.imageUrl && (
// // //           <>
// // //             <p>Current Image</p>
// // //             <img src={form.imageUrl} alt="" style={img} />
// // //           </>
// // //         )}

// // //         <input type="file" onChange={(e) => setImage(e.target.files[0])} />

// // //         <div style={{ display: "flex", gap: 10 }}>
// // //           <button type="submit" style={saveBtn}>Save</button>
// // //           <button type="button" onClick={() => navigate("/admin/products")}>
// // //             Cancel
// // //           </button>
// // //         </div>
// // //       </form>
// // //     </div>
// // //   );
// // // }

// // // /* ================= STYLES ================= */
// // // const wrap = { padding: 24, maxWidth: 480 };
// // // const formStyle = { display: "grid", gap: 12 };
// // // const img = { width: "100%", height: 180, objectFit: "cover", borderRadius: 8 };
// // // const saveBtn = {
// // //   background: "#2563eb",
// // //   color: "#fff",
// // //   border: "none",
// // //   padding: "8px 14px",
// // //   borderRadius: 6,
// // //   cursor: "pointer",
// // // };

// // import React, { useEffect, useState } from "react";
// // import { useParams, useNavigate } from "react-router-dom";
// // import apiFetch from "../../utils/api";

// // export default function AdminEditProduct() {
// //   const { id } = useParams();
// //   const navigate = useNavigate();
// //   const token = localStorage.getItem("token");

// //   const [loading, setLoading] = useState(true);
// //   const [image, setImage] = useState(null);

// //   const [form, setForm] = useState({
// //     name: "",
// //     price: "",
// //     stock: "",
// //     category: "",
// //     description: "",
// //     imageUrl: "",
// //   });

// //   /* ================= LOAD PRODUCT ================= */
// //   useEffect(() => {
// //     async function fetchProduct() {
// //       try {
// //         // ✅ PUBLIC PRODUCT API (this exists)
// //         const product = await apiFetch(`/products/${id}`);

// //         setForm({
// //           name: product.name || "",
// //           price: product.price || "",
// //           stock: product.stock || "",
// //           category: product.category || "",
// //           description: product.description || "",
// //           imageUrl: product.imageUrl || "",
// //         });

// //         setLoading(false);
// //       } catch (err) {
// //         console.error(err);
// //         alert("❌ Failed to load product");
// //         navigate("/admin/products", { state: { updated: true } });
// // ;
// //       }
// //     }

// //     fetchProduct();
// //   }, [id, navigate]);

// //   const handleChange = (e) =>
// //     setForm({ ...form, [e.target.name]: e.target.value });

// //   /* ================= UPDATE PRODUCT ================= */
// //   const handleSubmit = async (e) => {
// //     e.preventDefault();

// //     try {
// //       const data = new FormData();
// //       Object.keys(form).forEach((key) => data.append(key, form[key]));
// //       if (image) data.append("image", image);

// //       await apiFetch(
// //         `/admin/products/${id}`,
// //         {
// //           method: "PUT",
// //           body: data,
// //         },
// //         token
// //       );

// //       alert("✅ Product updated successfully");
// //       navigate("/admin/products"); // 🔥 IMPORTANT
// //     } catch (err) {
// //       console.error(err);
// //       alert("❌ Update failed");
// //     }
// //   };

// //   if (loading) {
// //     return <p style={{ padding: 24 }}>Loading product...</p>;
// //   }

// //   return (
// //     <div style={container}>
// //       <h2>Edit Product</h2>

// //       <form onSubmit={handleSubmit} style={formStyle}>
// //         <input
// //           name="name"
// //           value={form.name}
// //           onChange={handleChange}
// //           placeholder="Product Name"
// //           required
// //         />

// //         <input
// //           name="price"
// //           type="number"
// //           value={form.price}
// //           onChange={handleChange}
// //           placeholder="Price"
// //           required
// //         />

// //         <input
// //           name="stock"
// //           type="number"
// //           value={form.stock}
// //           onChange={handleChange}
// //           placeholder="Stock Quantity"
// //           required
// //         />

// //         <input
// //           name="category"
// //           value={form.category}
// //           onChange={handleChange}
// //           placeholder="Category"
// //         />

// //         <textarea
// //           name="description"
// //           value={form.description}
// //           onChange={handleChange}
// //           placeholder="Product Description"
// //           rows={4}
// //         />

// //         {/* IMAGE PREVIEW */}
// //         {form.imageUrl && (
// //           <>
// //             <p>Current Image</p>
// //             <img src={form.imageUrl} alt="preview" style={preview} />
// //           </>
// //         )}

// //         <input type="file" onChange={(e) => setImage(e.target.files[0])} />

// //         <div style={{ display: "flex", gap: 10 }}>
// //           <button type="submit" style={saveBtn}>💾 Save</button>
// //           <button type="button" onClick={() => navigate("/admin/products")}>
// //             Cancel
// //           </button>
// //         </div>
// //       </form>
// //     </div>
// //   );
// // }

// // /* ================= STYLES ================= */
// // const container = {
// //   padding: 24,
// //   maxWidth: 500,
// // };

// // const formStyle = {
// //   display: "grid",
// //   gap: 12,
// // };

// // const preview = {
// //   width: "100%",
// //   height: 180,
// //   objectFit: "cover",
// //   borderRadius: 8,
// // };

// // const saveBtn = {
// //   background: "#2563eb",
// //   color: "#fff",
// //   border: "none",
// //   padding: "8px 16px",
// //   borderRadius: 6,
// //   cursor: "pointer",
// // };
// import React, { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { apiFetch } from "../../utils/api";

// export default function AdminEditProduct() {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   const [loading, setLoading] = useState(true);
//   const [form, setForm] = useState({
//     name: "",
//     price: "",
//     stock: "",
//     category: "",
//     description: "",
//     imageUrl: "",
//   });

//   /* ---------- LOAD PRODUCT ---------- */
//   useEffect(() => {
//     async function load() {
//       try {
//         const data = await apiFetch(`/products/${id}`);
//         setForm({
//           name: data.name,
//           price: data.price,
//           stock: data.stock,
//           category: data.category || "",
//           description: data.description || "",
//           imageUrl: data.imageUrl || "",
//         });
//         setLoading(false);
//       } catch {
//         alert("❌ Failed to load product");
//         navigate("/admin/products");
//       }
//     }
//     load();
//   }, [id, navigate]);

//   const handleChange = (e) =>
//     setForm({ ...form, [e.target.name]: e.target.value });

//   /* ---------- SAVE ---------- */
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       await apiFetch(`/admin/products/${id}`, {
//         method: "PUT",
//         body: JSON.stringify(form),
//       });

//       alert("✅ Product updated");

//       // 🔥 IMPORTANT LINE (THIS FIXES YOUR ISSUE)
//       navigate("/admin/products", { replace: true });
//     } catch {
//       alert("❌ Update failed");
//     }
//   };

//   if (loading) return <p style={{ padding: 20 }}>Loading...</p>;

//   return (
//     <div style={{ padding: 24, maxWidth: 500 }}>
//       <h2>Edit Product</h2>

//       <form onSubmit={handleSubmit} style={{ display: "grid", gap: 12 }}>
//         <input name="name" value={form.name} onChange={handleChange} required />
//         <input
//           name="price"
//           type="number"
//           value={form.price}
//           onChange={handleChange}
//           required
//         />
//         <input
//           name="stock"
//           type="number"
//           value={form.stock}
//           onChange={handleChange}
//           required
//         />
//         <input
//           name="category"
//           value={form.category}
//           onChange={handleChange}
//         />
//         <textarea
//           name="description"
//           value={form.description}
//           onChange={handleChange}
//         />

//         <button type="submit">💾 Save</button>
//       </form>
//     </div>
//   );
// }

import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { apiFetch } from "../../utils/api";

export default function AdminEditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [image, setImage] = useState(null);

  const [form, setForm] = useState({
    name: "",
    price: "",
    stock: "",
    category: "",
    description: "",
    imageUrl: "",
  });

  /* ---------- LOAD PRODUCT ---------- */
  useEffect(() => {
    async function load() {
      try {
        const data = await apiFetch(`/products/${id}`);
        setForm({
          name: data.name,
          price: data.price,
          stock: data.stock,
          category: data.category || "",
          description: data.description || "",
          imageUrl: data.imageUrl || "",
        });
        setLoading(false);
      } catch {
        alert("❌ Failed to load product");
        navigate("/admin/products");
      }
    }
    load();
  }, [id, navigate]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  /* ---------- SAVE ---------- */
  const handleSubmit = async (e) => {
    e.preventDefault();

    const fd = new FormData();
    Object.keys(form).forEach((k) => fd.append(k, form[k]));
    if (image) fd.append("image", image);

    try {
      await apiFetch(`/admin/products/${id}`, {
        method: "PUT",
        body: fd,
      });

      alert("✅ Product updated successfully");
      navigate("/admin/products", { replace: true });
    } catch {
      alert("❌ Update failed");
    }
  };

  if (loading) return <p style={{ padding: 24 }}>Loading...</p>;

  return (
    <div style={{ padding: 24, maxWidth: 520 }}>
      <h2>Edit Product</h2>

      <form onSubmit={handleSubmit} style={{ display: "grid", gap: 12 }}>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Product Name"
          required
        />

        <input
          name="price"
          type="number"
          value={form.price}
          onChange={handleChange}
          placeholder="Price"
          required
        />

        <input
          name="stock"
          type="number"
          value={form.stock}
          onChange={handleChange}
          placeholder="Stock"
          required
        />

        <input
          name="category"
          value={form.category}
          onChange={handleChange}
          placeholder="Category"
        />

        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Description"
          rows={4}
        />

        {/* IMAGE PREVIEW */}
        {form.imageUrl && (
          <>
            <p>Current Image</p>
            <img
              src={`http://localhost:5000${form.imageUrl}`}
              alt=""
              style={{
                width: "100%",
                height: 180,
                objectFit: "cover",
                borderRadius: 8,
              }}
            />
          </>
        )}

        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
        />

        <div style={{ display: "flex", gap: 10 }}>
          <button type="submit">💾 Save</button>
          <button type="button" onClick={() => navigate("/admin/products")}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
