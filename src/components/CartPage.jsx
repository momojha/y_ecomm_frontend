// frontend/src/components/CartPage.jsx
import React, { useEffect, useState } from 'react';

/**
 * CartPage
 * - Reads cart from localStorage (key: 'cart')
 * - Item shape: { id, title, price, currency, qty, image, age, color, stock }
 */

function currencyFormat(n, cur = 'INR') {
  if (typeof n !== 'number') return n;
  try {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: cur }).format(n);
  } catch {
    return `${cur} ${n}`;
  }
}

export default function CartPage() {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadCart();
    const onUpdate = () => loadCart();
    window.addEventListener('cartUpdated', onUpdate);
    return () => window.removeEventListener('cartUpdated', onUpdate);
  }, []);

  const loadCart = () => {
    try {
      const data = JSON.parse(localStorage.getItem('cart') || '[]');
      setCart(Array.isArray(data) ? data : []);
    } catch {
      setCart([]);
    } finally {
      setLoading(false);
    }
  };

  const persistCart = (next) => {
    setCart(next);
    localStorage.setItem('cart', JSON.stringify(next));
    window.dispatchEvent(new Event('cartUpdated'));
  };

  const updateQty = (index, newQty) => {
    const nxt = cart.slice();
    const item = nxt[index];
    const q = Math.max(1, Number(newQty || 1));
    if (item.stock !== undefined && item.stock !== null) {
      if (q > item.stock) {
        alert(`Only ${item.stock} items in stock`);
        return;
      }
    }
    item.qty = q;
    persistCart(nxt);
  };

  const removeItem = (index) => {
    if (window.confirm('Remove this item from cart?')) return;
    const nxt = cart.slice();
    nxt.splice(index, 1);
    persistCart(nxt);
    setMessage('Item removed');
    setTimeout(() => setMessage(''), 1800);
  };

  const clearCart = () => {
    if (window.confirm('Clear cart?')) return;
    persistCart([]);
  };

  const itemsTotal = cart.reduce((s, it) => s + (Number(it.price || 0) * Number(it.qty || 0)), 0);
  const tax = +(itemsTotal * 0.05).toFixed(2); // 5% GST example
  const shipping = itemsTotal > 0 ? 50 : 0; // flat shipping
  const orderTotal = +(itemsTotal + tax + shipping).toFixed(2);

  const handleProceed = () => {
    if (cart.length === 0) {
      alert('Cart is empty');
      return;
    }
    setCheckoutOpen(true);
  };

  const confirmCheckout = async () => {
    setProcessing(true);
    // simulate API call
    await new Promise(r => setTimeout(r, 1000));
    setProcessing(false);
    // clear cart as demo checkout
    persistCart([]);
    setCheckoutOpen(false);
    alert('Order placed (demo). Thank you!');
  };

  if (loading) return <div style={{ padding: 20 }}>Loading cart...</div>;

  return (
    <div style={{ maxWidth: 1100, margin: '18px auto', padding: 12 }}>
      <h2>Shopping Cart</h2>

      {message && <div style={{ marginBottom: 8, color: '#007700' }}>{message}</div>}

      {cart.length === 0 ? (
        <div style={{ padding: 24, border: '1px dashed #ddd', borderRadius: 8 }}>
          <div style={{ fontSize: 16, color: '#555' }}>Your cart is empty.</div>
          <div style={{ marginTop: 12 }}>
            <button onClick={() => window.location.href = '/'} style={{ padding: '8px 12px' }}>Continue shopping</button>
          </div>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 20 }}>
          {/* left: items */}
          <div>
            {cart.map((it, idx) => (
              <div key={it.id + '_' + idx} style={{ display: 'flex', gap: 12, padding: 12, borderBottom: '1px solid #eee', alignItems: 'center' }}>
                <div style={{ width: 100, height: 100, flexShrink: 0 }}>
                  <img src={it.image || `https://via.placeholder.com/200x200?text=No+Image`} alt={it.title} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 6 }} />
                </div>

                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 16, fontWeight: 700 }}>{it.title}</div>
                  <div style={{ color: '#666', fontSize: 13, marginTop: 4 }}>
                    {it.age ? <>Age: {it.age} &nbsp; </> : null}
                    {it.color ? <>Color: {it.color} &nbsp; </> : null}
                    {it.sku ? <>SKU: {it.sku} &nbsp; </> : null}
                  </div>

                  <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div>
                      <label style={{ display: 'block', fontSize: 12, marginBottom: 4 }}>Quantity</label>
                      <input
                        type="number"
                        min={1}
                        value={it.qty}
                        onChange={(e) => updateQty(idx, e.target.value)}
                        style={{ width: 80, padding: 6 }}
                      />
                    </div>

                    <div style={{ marginLeft: 12 }}>
                      <div style={{ fontWeight: 700 }}>{currencyFormat(Number(it.price || 0), it.currency || 'INR')}</div>
                      <div style={{ fontSize: 13, color: '#777' }}>Subtotal: {currencyFormat(Number(it.price || 0) * Number(it.qty || 0), it.currency || 'INR')}</div>
                    </div>
                  </div>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <button onClick={() => removeItem(idx)} style={{ background: 'transparent', border: 'none', color: '#c00', cursor: 'pointer' }}>Remove</button>
                </div>
              </div>
            ))}

            <div style={{ marginTop: 12 }}>
              <button onClick={clearCart} style={{ padding: '8px 10px', background: '#fff', border: '1px solid #ddd' }}>Clear cart</button>
            </div>
          </div>

          {/* right: summary */}
          <div style={{ border: '1px solid #eee', borderRadius: 8, padding: 16, height: 'fit-content' }}>
            <h3 style={{ marginTop: 0 }}>Order Summary</h3>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <div>Items total</div>
              <div>{currencyFormat(itemsTotal)}</div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <div>Tax (5%)</div>
              <div>{currencyFormat(tax)}</div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
              <div>Shipping</div>
              <div>{currencyFormat(shipping)}</div>
            </div>

            <div style={{ borderTop: '1px solid #f0f0f0', paddingTop: 12, marginTop: 12, fontSize: 18, fontWeight: 700, display: 'flex', justifyContent: 'space-between' }}>
              <div>Total</div>
              <div>{currencyFormat(orderTotal)}</div>
            </div>

            <div style={{ marginTop: 16 }}>
              <button onClick={handleProceed} style={{ width: '100%', padding: '10px 12px', background: '#111', color: '#fff', border: 'none', borderRadius: 6 }}>
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      )}

      {/* checkout modal */}
      {checkoutOpen && (
        <div style={{
          position: 'fixed', left: 0, top: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999
        }}>
          <div style={{ background: '#fff', padding: 20, borderRadius: 8, width: 480, maxWidth: '95%' }}>
            <h3 style={{ marginTop: 0 }}>Checkout (demo)</h3>
            <p>Click confirm to place a demo order. This will clear the cart.</p>

            <div style={{ marginTop: 12, display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
              <button onClick={() => setCheckoutOpen(false)} style={{ padding: '8px 10px' }} disabled={processing}>Cancel</button>
              <button onClick={confirmCheckout} style={{ padding: '8px 12px', background: '#111', color: '#fff', border: 'none', borderRadius: 6 }} disabled={processing}>
                {processing ? 'Processing...' : 'Confirm Order'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
