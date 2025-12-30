import React, { useState } from "react";
import apiFetch from "../../utils/api";

function AdminAddProduct() {
  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "",
    ageGroup: "",
    color: "",
    sizes: "",
    stock: "",
    description: "",
  });

  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function submit(e) {
    e.preventDefault();

    if (!form.name || !form.price || !form.stock) {
      alert("Name, Price and Stock are required");
      return;
    }

    if (!image) {
      alert("Please select a product image");
      return;
    }

    // 🔒 Image size check (5MB)
    if (image.size > 5 * 1024 * 1024) {
      alert("Image size must be less than 5MB");
      return;
    }

    try {
      setLoading(true);

      const data = new FormData();
      Object.keys(form).forEach((key) => data.append(key, form[key]));
      data.append("image", image);

      await apiFetch(
        "/admin/add-product",   // ✅ DO NOT CHANGE
        {
          method: "POST",
          body: data,
        },
        localStorage.getItem("token")
      );

      alert("✅ Product Added Successfully");

      setForm({
        name: "",
        price: "",
        category: "",
        ageGroup: "",
        color: "",
        sizes: "",
        stock: "",
        description: "",
      });
      setImage(null);
    } catch (err) {
      console.error(err);
      alert(err.message || "❌ Failed to add product");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={styles.page}>
      <form style={styles.card} onSubmit={submit}>
        <h2 style={styles.title}>➕ Add Product</h2>
        <p style={styles.subtitle}>Admin Panel</p>

        <div style={styles.grid}>
          <Input label="Product Name" name="name" value={form.name} onChange={handleChange} />
          <Input label="Price (₹)" name="price" type="number" value={form.price} onChange={handleChange} />
          <Input label="Category" name="category" value={form.category} onChange={handleChange} />
          <Input label="Age Group" name="ageGroup" value={form.ageGroup} onChange={handleChange} />
          <Input label="Color" name="color" value={form.color} onChange={handleChange} />
          <Input label="Sizes (S,M,L,XL)" name="sizes" value={form.sizes} onChange={handleChange} />
          <Input label="Stock" name="stock" type="number" value={form.stock} onChange={handleChange} />
        </div>

        <div style={styles.field}>
          <label>Description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            style={styles.textarea}
            placeholder="Write product description..."
          />
        </div>

        <div style={styles.field}>
          <label>Product Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
          />
          {image && (
            <small style={{ color: "#555" }}>Selected: {image.name}</small>
          )}
        </div>

        <button style={styles.button} disabled={loading}>
          {loading ? "Adding..." : "Add Product"}
        </button>
      </form>
    </div>
  );
}

/* REUSABLE INPUT */
function Input({ label, ...props }) {
  return (
    <div style={styles.field}>
      <label>{label}</label>
      <input {...props} style={styles.input} />
    </div>
  );
}

/* STYLES */
const styles = {
  page: {
    minHeight: "100vh",
    background: "#f4f6f8",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  card: {
    background: "#fff",
    padding: "30px",
    borderRadius: "12px",
    width: "100%",
    maxWidth: "700px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
  },
  title: {
    margin: 0,
    fontSize: "24px",
    textAlign: "center",
  },
  subtitle: {
    textAlign: "center",
    color: "#777",
    marginBottom: "20px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "15px",
  },
  field: {
    display: "flex",
    flexDirection: "column",
    gap: "5px",
  },
  input: {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "14px",
  },
  textarea: {
    minHeight: "80px",
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },
  button: {
    marginTop: "20px",
    padding: "12px",
    borderRadius: "8px",
    border: "none",
    background: "#111",
    color: "#fff",
    fontSize: "16px",
    cursor: "pointer",
  },
};

export default AdminAddProduct;
