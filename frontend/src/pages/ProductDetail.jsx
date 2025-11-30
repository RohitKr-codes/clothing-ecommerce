import React, { useContext, useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../services/api';
import { CartContext } from '../context/CartContext';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [size, setSize] = useState('');
  const [qty, setQty] = useState(1);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      try {
        const res = await API.get(`/products/${id}`);
        setProduct(res.data);
        setSize(res.data.sizes?.[0] || '');
      } catch (e) {
        setProduct(null);
      }
    })();
  }, [id]);

  if (!product) return <div className="container">Loading product...</div>;

  // simple gallery: duplicate main image to avoid missing assets
  const images = [product.image];

  return (
    <main className="container detail" style={{ gap: 32 }}>
      <div style={{ flex: 1 }}>
        <div style={{ borderRadius: 12, overflow: 'hidden', background: 'var(--card)', boxShadow: '0 10px 30px rgba(16,24,40,0.06)' }}>
          <img src={images[galleryIndex]} alt={product.name} style={{ width: '100%', height: 520, objectFit: 'cover' }} />
        </div>

        <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
          {images.map((src, i) => (
            <button
              key={i}
              onClick={() => setGalleryIndex(i)}
              style={{
                border: galleryIndex === i ? '2px solid var(--primary)' : '1px solid #eee',
                padding: 0,
                background: '#fff',
                borderRadius: 8,
                overflow: 'hidden',
                width: 72,
                height: 72,
                cursor: 'pointer'
              }}
            >
              <img src={src} alt={`thumb-${i}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </button>
          ))}
        </div>
      </div>

      <aside style={{ width: 380, maxWidth: '100%' }}>
        <h2 style={{ marginTop: 0 }}>{product.name}</h2>
        <p className="muted" style={{ marginTop: 4 }}>{product.category}</p>
        <p style={{ marginTop: 12 }}>{product.description}</p>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 12 }}>
          <div style={{ fontSize: 22, fontWeight: 700 }}>₹{product.price}</div>
          <div className="muted">Stock: {product.stock}</div>
        </div>

        <div style={{ marginTop: 18 }}>
          <label className="muted">Size</label>
          <select value={size} onChange={e => setSize(e.target.value)} style={{ width: '100%', marginTop: 8, padding: 10, borderRadius: 8 }}>
            {product.sizes.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        <div style={{ display: 'flex', gap: 12, marginTop: 12, alignItems: 'center' }}>
          <div>
            <label className="muted">Qty</label>
            <input type="number" min="1" max={product.stock || 99} value={qty} onChange={e => setQty(Math.max(1, Number(e.target.value)))} style={{ width: 96, padding: 8, borderRadius: 8, marginTop: 8 }} />
          </div>
          <div style={{ flex: 1 }}>
            <button
              className="btn"
              style={{ width: '100%', padding: '12px 14px' }}
              onClick={async () => {
                await addToCart({ productId: product.id, size, qty, name: product.name, price: product.price });
                navigate('/cart');
              }}
            >
              Add to Cart
            </button>
          </div>
        </div>

        <div style={{ marginTop: 18, color: 'var(--muted)', fontSize: 13 }}>
          <p><strong>Returns:</strong> 14 days after delivery</p>
          <p><strong>Dispatch:</strong> Usually within 24 hours</p>
        </div>
      </aside>
    </main>
  );
}
