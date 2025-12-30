// frontend/src/components/ProductDetail.jsx
import React, { useEffect, useMemo, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

/**
 * ProductDetail.jsx
 * - Fetches /api/products/:id, falls back to DEMO if needed
 * - Gallery with thumbnails + lightbox
 * - Age/color selectors, qty, add-to-cart with localStorage
 * - Related products (from backend or localStorage demo)
 */

function fmt(n, cur = 'INR') {
  if (typeof n !== 'number') return n;
  try {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: cur }).format(n);
  } catch {
    return `${cur} ${n}`;
  }
}

const DEMO = {
  _id: 'demo-1',
  name: 'Kids Rainbow Leggings (Demo)',
  description: 'Soft breathable leggings for kids. Demo product while backend is offline.',
  price: 299,
  currency: 'INR',
  images: [
    'https://via.placeholder.com/900x900?text=Legging+1',
    'https://via.placeholder.com/900x900?text=Legging+2',
    'https://via.placeholder.com/900x900?text=Legging+3'
  ],
  videoUrl: '',
  thumbnail: 'https://via.placeholder.com/900x900?text=Legging+1',
  ageGroups: ['3-4','4-5','5-6','6-7'],
  colors: ['Pink','Blue','Black'],
  category: 'leggings',
  stock: 12,
  sku: 'LG-DEMO-01',
  reviews: [
    { id: 1, user: 'Simran', rating: 5, text: 'Very comfy and soft!' },
    { id: 2, user: 'Aman', rating: 4, text: 'Good quality for price.' }
  ]
};

export default function ProductDetail() {
  const { id } = useParams();
  const nav = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState('');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedAge, setSelectedAge] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [qty, setQty] = useState(1);
  const [err, setErr] = useState('');
  const [related, setRelated] = useState([]);

  // load product
  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      setErr('');
      try {
        if (!id) {
          setProduct(DEMO);
          setSelectedImage(DEMO.images[0]);
          setSelectedAge(DEMO.ageGroups[0] || '');
          setSelectedColor(DEMO.colors[0] || '');
          setLoading(false);
          return;
        }
        const res = await fetch(`/api/products/${id}`);
        if (!res.ok) {
          // fallback to DEMO
          setProduct(DEMO);
          setSelectedImage(DEMO.images[0]);
          setSelectedAge(DEMO.ageGroups[0] || '');
          setSelectedColor(DEMO.colors[0] || '');
          setLoading(false);
          return;
        }
        const data = await res.json().catch(() => null);
        const p = (data && (data.product || data)) || DEMO;
        if (cancelled) return;
        setProduct(p);
        setSelectedImage((p.images && p.images[0]) || p.thumbnail || DEMO.images[0]);
        setSelectedAge((p.ageGroups && p.ageGroups[0]) || p.ageGroup || '');
        setSelectedColor((p.colors && p.colors[0]) || '');
      } catch (e) {
        console.error('product load err', e);
        setProduct(DEMO);
        setSelectedImage(DEMO.images[0]);
        setSelectedAge(DEMO.ageGroups[0] || '');
        setSelectedColor(DEMO.colors[0] || '');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => { cancelled = true; };
  }, [id]);

  // load related products (try backend, fallback to local demo)
  useEffect(() => {
    let cancelled = false;
    async function loadRelated() {
      try {
        const res = await fetch('/api/products?page=1&limit=6');
        if (!res.ok) throw new Error('no related');
        const data = await res.json().catch(() => null);
        const arr = (data && (data.products || data)) || [];
        if (!cancelled) setRelated(arr.filter(p => p._id !== (product && product._id)).slice(0,6));
      } catch {
        // try demo list from localStorage
        const demo = JSON.parse(localStorage.getItem('products_demo') || '[]');
        setRelated((demo || []).filter(p => p._id !== (product && product._id)).slice(0,6));
      }
    }
    loadRelated();
    return () => { cancelled = true; };
  }, [product]);

  useEffect(() => {
    // ensure qty within bounds
    if (!product) return;
    setQty(prev => {
      if (product.stock == null) return prev;
      if (prev < 1) return 1;
      if (prev > product.stock) return product.stock;
      return prev;
    });
  }, [product]);

  const openLightbox = (img) => {
    setSelectedImage(img);
    setLightboxOpen(true);
  };

  const addToCart = () => {
    setErr('');
    if (!product) { setErr('No product selected'); return; }
    if (product.stock !== undefined && product.stock <= 0) { setErr('Product out of stock'); return; }
    if (product.ageGroups && product.ageGroups.length && !selectedAge) { setErr('Please select an age'); return; }
    if (product.colors && product.colors.length && !selectedColor) { setErr('Please select a color'); return; }
    try {
      const cart = JSON.parse(localStorage.getItem('cart') || '[]');
      // grouping key: product id + age + color
      const existing = cart.find(i => i.id === product._id && i.age === selectedAge && i.color === selectedColor);
      if (existing) {
        existing.qty = Math.min((existing.qty || 0) + Number(qty), product.stock || 9999);
      } else {
        cart.push({
          id: product._id,
          title: product.name,
          price: product.price,
          currency: product.currency || 'INR',
          qty: Number(qty),
          image: selectedImage || product.thumbnail,
          age: selectedAge,
          color: selectedColor,
          stock: product.stock
        });
      }
      localStorage.setItem('cart', JSON.stringify(cart));
      window.dispatchEvent(new Event('cartUpdated'));
      // small success UX
      alert('Added to cart');
    } catch (e) {
      console.error('add cart err', e);
      setErr('Could not add to cart');
    }
  };

  const shareProduct = () => {
    const url = window.location.href;
    if (navigator.share) {
      navigator.share({ title: product.name, url }).catch(()=>{});
    } else {
      navigator.clipboard?.writeText(url);
      alert('Product link copied to clipboard');
    }
  };

  if (loading) return <div style={{ padding: 20 }}>Loading product...</div>;
  if (!product) return <div style={{ padding: 20 }}>Product not found</div>;

  return (
    <div style={{ maxWidth: 1100, margin: '20px auto', padding: 12 }}>
      <div style={{ marginBottom: 12 }}>
        <button onClick={() => nav(-1)} style={{ padding: '6px 10px' }}>← Back</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* LEFT: gallery */}
        <div>
          <div style={{ border: '1px solid #eee', padding: 8, borderRadius: 8 }}>
            {product.videoUrl ? (
              <video controls src={product.videoUrl} style={{ width: '100%', borderRadius: 6 }} />
            ) : (
              <img src={selectedImage || product.thumbnail} alt={product.name} style={{ width: '100%', borderRadius: 6 }} />
            )}
          </div>

          {/* thumbnails */}
          <div style={{ display: 'flex', gap: 8, marginTop: 8, overflowX: 'auto' }}>
            {(product.images || []).map((img, i) => (
              <img
                key={i}
                src={img}
                alt={`${product.name}-${i}`}
                onClick={() => setSelectedImage(img)}
                onDoubleClick={() => openLightbox(img)}
                style={{
                  width: 80, height: 80, objectFit: 'cover', cursor: 'pointer',
                  border: img === selectedImage ? '2px solid #111' : '1px solid #ddd', borderRadius: 6
                }}
              />
            ))}
          </div>

          {/* lightbox modal */}
          {lightboxOpen && (
            <div style={{
              position: 'fixed', left:0, top:0, right:0, bottom:0, background:'rgba(0,0,0,0.7)',
              display:'flex', alignItems:'center', justifyContent:'center', zIndex:9999
            }}>
              <div style={{ maxWidth: '95%', maxHeight: '95%' }}>
                <img src={selectedImage} alt="lightbox" style={{ width:'100%', height:'auto', borderRadius:8 }} />
                <div style={{ textAlign:'right', marginTop:8 }}>
                  <button onClick={() => setLightboxOpen(false)} style={{ padding:'6px 10px' }}>Close</button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* RIGHT: details */}
        <div>
          <h2 style={{ marginTop: 0 }}>{product.name}</h2>
          <div style={{ color: '#444', marginBottom: 8 }}>{fmt(product.price, product.currency)}</div>
          <div style={{ color: '#666', marginBottom: 12 }}>{product.description}</div>

          <div style={{ marginBottom: 8 }}><strong>Stock:</strong> {product.stock > 0 ? product.stock : <span style={{ color: 'red' }}>Out of stock</span>}</div>

          {/* age selector */}
          {product.ageGroups && product.ageGroups.length > 0 && (
            <div style={{ marginBottom: 8 }}>
              <label style={{ display:'block', fontSize:13 }}>Age</label>
              <select value={selectedAge} onChange={e => setSelectedAge(e.target.value)} style={{ padding:8, width:'100%' }}>
                <option value="">Select age</option>
                {product.ageGroups.map(a => <option key={a} value={a}>{a}</option>)}
              </select>
            </div>
          )}

          {/* color selector */}
          {product.colors && product.colors.length > 0 && (
            <div style={{ marginBottom: 8 }}>
              <label style={{ display:'block', fontSize:13 }}>Color</label>
              <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
                {product.colors.map(c => (
                  <button key={c}
                    onClick={() => setSelectedColor(c)}
                    style={{
                      padding:'6px 10px', borderRadius:16, border: selectedColor===c ? '2px solid #111':'1px solid #ddd',
                      background: selectedColor===c ? '#111' : '#fff', color: selectedColor===c ? '#fff' : '#111'
                    }}>
                    {c}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* qty + add to cart */}
          <div style={{ display:'flex', gap:12, alignItems:'center', marginTop:12 }}>
            <div>
              <label style={{ display:'block', fontSize:13, marginBottom:6 }}>Quantity</label>
              <input type="number" min={1} value={qty} onChange={e => setQty(Math.max(1, Number(e.target.value || 1)))} style={{ width:100, padding:8 }} />
            </div>
            <div style={{ alignSelf:'flex-end' }}>
              <button onClick={addToCart} disabled={product.stock <= 0} style={{ padding:'10px 14px', background:'#111', color:'#fff', border:'none', borderRadius:6 }}>
                Add to cart
              </button>
            </div>
            <div style={{ marginLeft: 'auto' }}>
              <button onClick={shareProduct} style={{ padding:'8px 10px', borderRadius:6 }}>Share</button>
            </div>
          </div>

          {err && <div style={{ color:'red', marginTop:10 }}>{err}</div>}

          {/* meta */}
          <div style={{ marginTop:16, color:'#666', fontSize:13 }}>
            <div>Category: {product.category || '-'}</div>
            <div>SKU: {product.sku || '-'}</div>
          </div>
        </div>
      </div>

      {/* Reviews + related */}
      <div style={{ marginTop: 28, display: 'grid', gridTemplateColumns: '1fr 320px', gap: 20 }}>
        <div>
          <h3>Reviews</h3>
          {(product.reviews && product.reviews.length) ? (
            product.reviews.map(r => (
              <div key={r.id} style={{ borderBottom: '1px solid #eee', padding: 8 }}>
                <div style={{ fontWeight: 700 }}>{r.user} • {Array(r.rating).fill('★').join('')}</div>
                <div style={{ color:'#555' }}>{r.text}</div>
              </div>
            ))
          ) : (
            <div style={{ color:'#666' }}>No reviews yet.</div>
          )}

          {/* Add review stub */}
          <div style={{ marginTop: 12 }}>
            <h4>Add a review (demo)</h4>
            <p style={{ fontSize: 13, color: '#666' }}>This is a UI stub. Wire to backend to save reviews.</p>
            <button onClick={() => alert('Demo: review saved (not persisted)')} style={{ padding:'8px 10px' }}>Submit review (demo)</button>
          </div>
        </div>

        <div>
          <h3>Related products</h3>
          {related.length === 0 ? <div style={{ color:'#666' }}>No related products</div> : (
            related.map(r => (
              <div key={r._id || r.slug} style={{ display:'flex', gap:10, marginBottom:10, alignItems:'center', cursor:'pointer' }} onClick={() => window.location.href = `/product/${r._id}`}>
                <img src={(r.thumbnail || (r.images && r.images[0]) || 'https://via.placeholder.com/80')} alt={r.name} style={{ width:80, height:80, objectFit:'cover', borderRadius:6 }} />
                <div>
                  <div style={{ fontWeight:700 }}>{r.name}</div>
                  <div style={{ color:'#555' }}>{fmt(r.price, r.currency)}</div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
