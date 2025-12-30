import React, { useEffect, useState } from "react";
import { apiFetch } from "../../utils/api";
import { useCart } from "../../hooks/CartContext";
import "./ProductsPage.css"; // 🔥 CSS IMPORT ONLY

export default function ProductsPage() {
  const { addToCart } = useCart();

  const [products, setProducts] = useState([]);
  const [filters, setFilters] = useState({
    q: "",
    category: "",
    ageGroup: "",
    colour: "",
  });

  useEffect(() => {
    loadProducts();
  }, [filters]);

  const loadProducts = async () => {
    try {
      const params = new URLSearchParams(filters).toString();
      const data = await apiFetch(`/products?${params}`);
      setProducts(data?.products || data || []);
    } catch (err) {
      console.error("Failed to load products", err);
      setProducts([]);
    }
  };

  const buyNow = (product) => {
    addToCart(product);
    window.location.href = "/checkout";
  };

  const addWishlist = (product) => {
    const raw = localStorage.getItem("wishlist");
    const list = raw ? JSON.parse(raw) : [];

    if (!list.find((p) => p._id === product._id)) {
      list.push(product);
      localStorage.setItem("wishlist", JSON.stringify(list));
      alert("❤️ Added to wishlist");
    }
  };

  return (
    <div className="shop-layout">
      <main className="products">
        {products.length === 0 && <p>No products found</p>}

        {products.map((p) => (
          <div className="product-card" key={p._id}>
            <img
              src={
                p.imageUrl?.startsWith("http")
                  ? p.imageUrl
                  : `http://localhost:5000${p.imageUrl}`
              }
              alt={p.name}
            />

            <h4>{p.name}</h4>
            <p className="price">₹{p.price}</p>

            {/* 🔥 ALL 3 BUTTONS IN ONE LINE */}
            <div className="actions">
              <button
                className="cart-btn"
                disabled={p.stock <= 0}
                onClick={() => addToCart(p)}
              >
                {p.stock <= 0 ? "Out" : "Add"}
              </button>

              <button
                className="buy-btn"
                disabled={p.stock <= 0}
                onClick={() => buyNow(p)}
              >
                Buy
              </button>

              <button
                className="wish-btn"
                onClick={() => addWishlist(p)}
              >
                ❤️
              </button>
            </div>
          </div>
        ))}
      </main>
    </div>
  );
}
