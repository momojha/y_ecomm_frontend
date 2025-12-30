// frontend/src/components/ProductList.jsx
import React, { useMemo, useState } from 'react';
import ProductCard from './ProductCard';

/**
 * ProductList enhanced:
 * Props:
 *  - products: array
 *  - loading: boolean
 *  - onProductClick(product)
 *  - onQuickAdd(product)
 */

function SkeletonCard() {
  return (
    <div style={{
      border: '1px solid #eee', borderRadius: 10, padding: 12,
      minHeight: 320, background: '#f6f6f6', animation: 'pulse 1.2s infinite'
    }}>
      <div style={{ width: '100%', paddingTop: '100%', background: '#eee', borderRadius: 8 }} />
      <div style={{ height: 12, background: '#eee', marginTop: 12, width: '70%', borderRadius: 6 }} />
      <div style={{ height: 10, background: '#eee', marginTop: 8, width: '40%', borderRadius: 6 }} />
    </div>
  );
}

export default function ProductList({ products = [], loading = false, onProductClick = null, onQuickAdd = null }) {
  const [sort, setSort] = useState(''); // '', 'price_asc', 'price_desc', 'newest'

  const sorted = useMemo(() => {
    if (!Array.isArray(products)) return [];
    const arr = products.slice();
    if (sort === 'price_asc') return arr.sort((a,b) => (a.price||0) - (b.price||0));
    if (sort === 'price_desc') return arr.sort((a,b) => (b.price||0) - (a.price||0));
    if (sort === 'newest') return arr.sort((a,b) => new Date(b.createdAt || b._id).getTime() - new Date(a.createdAt || a._id).getTime());
    return arr;
  }, [products, sort]);

  const grid = (
    <div style={styles.grid}>
      {(loading ? new Array(8).fill(0) : sorted).map((p, i) => (
        loading ? <SkeletonCard key={'s'+i} /> : (
          <ProductCard key={p._id || p.slug || i} p={p} onClick={onProductClick} onQuickAdd={onQuickAdd} />
        )
      ))}
    </div>
  );

  return (
    <div>
      <div style={styles.controls}>
        <div>
          <label style={{ marginRight: 8 }}>Sort</label>
          <select value={sort} onChange={e => setSort(e.target.value)} style={styles.select}>
            <option value="">Default</option>
            <option value="price_asc">Price: Low → High</option>
            <option value="price_desc">Price: High → Low</option>
            <option value="newest">Newest</option>
          </select>
        </div>
        <div style={{ color: '#666', fontSize: 13 }}>{loading ? 'Loading products...' : `${sorted.length} products`}</div>
      </div>

      {grid}

      <style>{`
        @keyframes pulse {
          0% { opacity: 1; }
          50% { opacity: 0.6; }
          100% { opacity: 1; }
        }
        /* hover lift effect for cards */
        .product-card-hover:hover {
          transform: translateY(-6px);
          box-shadow: 0 8px 20px rgba(0,0,0,0.08);
        }
      `}</style>
    </div>
  );
}

const styles = {
  controls: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  select: { padding: '6px 8px', borderRadius: 6, border: '1px solid #ddd' },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
    gap: 16,
    padding: '8px 0'
  }
};
