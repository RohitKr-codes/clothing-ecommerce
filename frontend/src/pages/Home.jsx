import React, { useEffect, useState } from 'react';
import API from '../services/api';
import ProductCard from '../components/ProductCard';
import { Link } from 'react-router-dom';

export default function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const res = await API.get('/products?limit=8');
        setProducts(res.data.products || []);
      } catch (e) {
        setProducts([]);
      }
    })();
  }, []);

  return (
    <main className="container">
      <section className="hero" style={{ padding: 36 }}>
        <div style={{ maxWidth: 640 }}>
          <h1 style={{ fontSize: '2.2rem', marginBottom: 8 }}>Pasovit — Wear Confidence</h1>
          <p className="muted" style={{ fontSize: '1rem', marginBottom: 18 }}>
            Handpicked styles, quality fabrics, designed for every body. Shop curated collections and feel great every day.
          </p>

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <Link to="/products" className="btn" style={{ padding: '10px 16px' }}>Shop New Arrivals</Link>
            <a href="#featured" className="btn alt" style={{ padding: '10px 16px' }}>Explore Collections</a>
          </div>

          <div style={{ marginTop: 18, color: 'var(--muted)', fontSize: 14 }}>
            <strong>Free shipping</strong> on orders over ₹1999 • Easy returns • Secure checkout
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <img
            src="/hero-illus.png"
            alt="hero"
            style={{ width: 380, maxWidth: '100%', borderRadius: 16, boxShadow: '0 10px 30px rgba(16,24,40,0.06)' }}
          />
        </div>
      </section>

      <h2 id="featured" className="section-title" style={{ marginTop: 28 }}>Featured Picks</h2>
      <div className="grid" style={{ marginBottom: 28 }}>
        {products.map(p => <ProductCard key={p.id} product={p} />)}
      </div>

      <section style={{ display: 'flex', gap: 18, alignItems: 'center', justifyContent: 'space-between', marginBottom: 40 }}>
        <div style={{ flex: 1 }}>
          <h3 style={{ margin: 0 }}>Sustainable quality</h3>
          <p className="muted" style={{ margin: '6px 0 0' }}>We select responsibly sourced materials and follow fair production standards.</p>
        </div>

        <div style={{ flex: 1 }}>
          <h3 style={{ margin: 0 }}>Hassle-free returns</h3>
          <p className="muted" style={{ margin: '6px 0 0' }}>14-day returns and quick refunds — no questions asked.</p>
        </div>

        <div style={{ flex: 1 }}>
          <h3 style={{ margin: 0 }}>Secure checkout</h3>
          <p className="muted" style={{ margin: '6px 0 0' }}>Encrypted payments and transparent order updates.</p>
        </div>
      </section>
    </main>
  );
}
