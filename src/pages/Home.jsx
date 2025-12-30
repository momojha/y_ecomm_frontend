// (Insert / replace Home function in frontend/src/App.js or create a separate Home.jsx)
import React, { useEffect, useState } from 'react';
import Filters from './components/Filters';
import ProductList from './components/ProductList';

function buildQuery(params) {
  const qs = new URLSearchParams();
  Object.entries(params || {}).forEach(([k, v]) => {
    if (v === undefined || v === null || v === '') return;
    if (Array.isArray(v)) v.forEach(x => qs.append(k, x));
    else qs.set(k, v);
  });
  return qs.toString();
}

export function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({ page: 1, limit: 12 });

  const categories = ['leggings', 'jeggings'];
  const ageGroups = ['3-4','4-5','5-6','6-7','7-8','8-9','9-10','10-11','11-12','12-13','13-14','14-15','15-16'];
  const colors = ['pink','blue','black','white','yellow','green'];

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const q = buildQuery(filters);
      const url = q ? `/api/products?${q}` : `/api/products`;
      const res = await fetch(url);
      const data = await res.json().catch(() => null);
      if (!data || (!Array.isArray(data) && !data.products)) {
        // fallback if backend not ready: check local demo products
        const demo = JSON.parse(localStorage.getItem('products_demo') || '[]');
        setProducts(demo);
      } else {
        setProducts(data.products || data);
      }
    } catch (e) {
      console.error('fetchProducts err', e);
      const demo = JSON.parse(localStorage.getItem('products_demo') || '[]');
      setProducts(demo);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchProducts(); }, [filters]);

  const onProductClick = (p) => window.location.href = `/product/${p._id}`;
  const onQuickAdd = (p) => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existing = cart.find(i => i.id === p._id);
    if (existing) existing.qty = Math.min((existing.qty||0)+1, p.stock || 9999);
    else cart.push({ id: p._id, title: p.name, price: p.price, qty: 1, image: p.thumbnail || (p.images && p.images[0]), stock: p.stock });
    localStorage.setItem('cart', JSON.stringify(cart));
    window.dispatchEvent(new Event('cartUpdated'));
    window.alert('Added to cart');
  };

  return (
    <div className="app-wrapper" style={{ display: 'flex' }}>
      <Filters filters={filters} setFilters={setFilters} categories={categories} ageGroups={ageGroups} colors={colors} />
      <div style={{ padding: 12, flex: 1 }}>
        <h1>Products</h1>
        <ProductList products={products} loading={loading} onProductClick={onProductClick} onQuickAdd={onQuickAdd} />
      </div>
    </div>
  );
}
