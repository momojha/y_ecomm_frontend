// // frontend/src/components/ProductCard.jsx
// import React, { useState } from 'react';

// function formatCurrency(n, cur = 'INR') {
//   if (typeof n !== 'number') return n;
//   try {
//     return new Intl.NumberFormat('en-IN', { style: 'currency', currency: cur }).format(n);
//   } catch {
//     return `${cur} ${n}`;
//   }
// }

// export default function ProductCard({ p, onClick, onQuickAdd }) {
//   const [imgError, setImgError] = useState(false);
//   const thumb = p.thumbnail || (p.images && p.images[0]) || '';
//   const imageSrc = imgError || !thumb ? `https://via.placeholder.com/400x400?text=No+Image` : thumb;

//   return (
//     <div style={styles.card} onClick={() => onClick && onClick(p)} role="button" tabIndex={0}>
//       <div style={styles.thumbWrap}>
//         <img
//           src={imageSrc}
//           alt={p.name}
//           loading="lazy"
//           onError={() => setImgError(true)}
//           style={styles.image}
//         />
//         {p.stock === 0 && <div style={styles.outBadge}>Out of stock</div>}
//         {p.featured && <div style={styles.featuredBadge}>Featured</div>}
//       </div>

//       <div style={styles.cardBody}>
//         <div style={styles.title} title={p.name}>{p.name}</div>

//         <div style={styles.meta}>
//           <div style={{ fontWeight: 700 }}>{formatCurrency(p.price, p.currency)}</div>
//           <div style={styles.cat}>{p.category || '-'}</div>
//         </div>

//         <div style={styles.bottomRow}>
//           <div style={styles.smallMeta}>
//             {p.ageGroups && p.ageGroups.length ? <span style={styles.tag}>{p.ageGroups[0]}</span> : null}
//             {p.colors && p.colors.length ? <span style={styles.tag}>{p.colors[0]}</span> : null}
//           </div>

//           <div>
//             <button
//               onClick={(e) => { e.stopPropagation(); onQuickAdd && onQuickAdd(p); }}
//               disabled={p.stock === 0}
//               style={styles.addBtn}
//             >
//               + Add
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// const styles = {
//   card: {
//     background: '#fff',
//     border: '1px solid #eee',
//     borderRadius: 10,
//     overflow: 'hidden',
//     cursor: 'pointer',
//     display: 'flex',
//     flexDirection: 'column',
//     transition: 'transform .15s ease, box-shadow .15s ease',
//     minHeight: 320,
//     boxShadow: '0 0 0 rgba(0,0,0,0)',
//   },
//   thumbWrap: {
//     position: 'relative',
//     width: '100%',
//     paddingTop: '100%',
//     overflow: 'hidden',
//     background: '#fafafa'
//   },
//   image: {
//     position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover',
//     transition: 'transform .25s ease'
//   },
//   outBadge: {
//     position: 'absolute', left: 8, top: 8,
//     background: 'rgba(255,0,0,0.9)', color: '#fff', padding: '4px 8px', borderRadius: 4, fontSize: 12
//   },
//   featuredBadge: {
//     position: 'absolute', right: 8, top: 8,
//     background: '#111', color: '#fff', padding: '4px 8px', borderRadius: 4, fontSize: 12
//   },
//   cardBody: {
//     padding: 12, display: 'flex', flexDirection: 'column', gap: 8, flex: 1
//   },
//   title: { fontSize: 15, fontWeight: 600, color: '#222', height: 44, overflow: 'hidden' },
//   meta: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#444' },
//   cat: { fontSize: 12, color: '#888' },
//   bottomRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
//   smallMeta: { display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' },
//   tag: { background: '#f2f2f2', padding: '4px 8px', borderRadius: 12, fontSize: 12, color: '#444' },
//   addBtn: { padding: '8px 10px', borderRadius: 6, border: 'none', background: '#111', color: '#fff', cursor: 'pointer' }
// };


import React, { useState } from "react";
import { useCart } from "../hooks/CartContext";

function formatCurrency(n, cur = "INR") {
  if (typeof n !== "number") return n;
  try {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: cur,
    }).format(n);
  } catch {
    return `${cur} ${n}`;
  }
}

export default function ProductCard({ p, onClick }) {
  const { addToCart } = useCart();
  const [imgError, setImgError] = useState(false);

  const thumb = p.thumbnail || (p.images && p.images[0]) || "";
  const imageSrc =
    imgError || !thumb
      ? "https://via.placeholder.com/400x400?text=No+Image"
      : thumb;

  return (
    <div
      style={styles.card}
      onClick={() => onClick && onClick(p)}
      role="button"
      tabIndex={0}
    >
      <div style={styles.thumbWrap}>
        <img
          src={imageSrc}
          alt={p.name}
          loading="lazy"
          onError={() => setImgError(true)}
          style={styles.image}
        />
        {p.stock === 0 && <div style={styles.outBadge}>Out of stock</div>}
        {p.featured && <div style={styles.featuredBadge}>Featured</div>}
      </div>

      <div style={styles.cardBody}>
        <div style={styles.title} title={p.name}>
          {p.name}
        </div>

        <div style={styles.meta}>
          <div style={{ fontWeight: 700 }}>
            {formatCurrency(p.price, p.currency)}
          </div>
          <div style={styles.cat}>{p.category || "-"}</div>
        </div>

        <div style={styles.bottomRow}>
          <div style={styles.smallMeta}>
            {p.ageGroups && p.ageGroups.length ? (
              <span style={styles.tag}>{p.ageGroups[0]}</span>
            ) : null}
            {p.colors && p.colors.length ? (
              <span style={styles.tag}>{p.colors[0]}</span>
            ) : null}
          </div>

          <div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                addToCart(p);
              }}
              disabled={p.stock === 0}
              style={styles.addBtn}
            >
              + Add
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  card: {
    background: "#fff",
    border: "1px solid #eee",
    borderRadius: 10,
    overflow: "hidden",
    cursor: "pointer",
    display: "flex",
    flexDirection: "column",
    transition: "transform .15s ease, box-shadow .15s ease",
    minHeight: 320,
    boxShadow: "0 0 0 rgba(0,0,0,0)",
  },
  thumbWrap: {
    position: "relative",
    width: "100%",
    paddingTop: "100%",
    overflow: "hidden",
    background: "#fafafa",
  },
  image: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    objectFit: "cover",
    transition: "transform .25s ease",
  },
  outBadge: {
    position: "absolute",
    left: 8,
    top: 8,
    background: "rgba(255,0,0,0.9)",
    color: "#fff",
    padding: "4px 8px",
    borderRadius: 4,
    fontSize: 12,
  },
  featuredBadge: {
    position: "absolute",
    right: 8,
    top: 8,
    background: "#111",
    color: "#fff",
    padding: "4px 8px",
    borderRadius: 4,
    fontSize: 12,
  },
  cardBody: {
    padding: 12,
    display: "flex",
    flexDirection: "column",
    gap: 8,
    flex: 1,
  },
  title: {
    fontSize: 15,
    fontWeight: 600,
    color: "#222",
    height: 44,
    overflow: "hidden",
  },
  meta: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    color: "#444",
  },
  cat: { fontSize: 12, color: "#888" },
  bottomRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  smallMeta: {
    display: "flex",
    gap: 6,
    alignItems: "center",
    flexWrap: "wrap",
  },
  tag: {
    background: "#f2f2f2",
    padding: "4px 8px",
    borderRadius: 12,
    fontSize: 12,
    color: "#444",
  },
  addBtn: {
    padding: "8px 10px",
    borderRadius: 6,
    border: "none",
    background: "#111",
    color: "#fff",
    cursor: "pointer",
  },
};
