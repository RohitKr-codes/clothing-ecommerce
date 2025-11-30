import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import CartItem from '../components/CartItem';
import { useNavigate, Link } from 'react-router-dom';

export default function Cart() {
  const { cart, updateItem, removeItem } = useContext(CartContext);
  const navigate = useNavigate();
  const items = (cart?.items || []).map(it => {
    if (it.Product || it.product) return it;
    return { ...it, productId: it.productId || it.id, id: it.id || it.productId };
  });

  const total = items.reduce((s, i) => s + (i.price || i.Product?.price || 0) * (i.qty || 0), 0);

  return (
    <main className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 24 }}>
      <section>
        <h2>Your Cart</h2>
        <div className="cart-list">
          {items.length === 0 && (
            <div style={{ padding: 24, background: 'var(--card)', borderRadius: 12 }}>
              <p>Your cart is empty.</p>
              <Link to="/products" className="btn">Browse Products</Link>
            </div>
          )}

          {items.map(it => (
            <CartItem
              key={it.id || it.productId}
              item={it}
              onQtyChange={({ itemId, qty }) => updateItem({ itemId, qty })}
              onRemove={(id) => removeItem(id)}
            />
          ))}
        </div>
      </section>

      <aside>
        <div className="card" style={{ padding: 18, borderRadius: 12 }}>
          <h3 style={{ marginTop: 0 }}>Order Summary</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {items.slice(0, 5).map((it) => (
              <div key={it.id || it.productId} className="row-between">
                <div style={{ fontSize: 14 }}>{it.name || it.Product?.name}</div>
                <div style={{ fontWeight: 600 }}>₹{(it.price || it.Product?.price) * it.qty}</div>
              </div>
            ))}
            {items.length > 5 && <div className="muted">+ {items.length - 5} more items</div>}
            <hr />
            <div className="row-between">
              <div className="muted">Subtotal</div>
              <div style={{ fontWeight: 700 }}>₹{total}</div>
            </div>

            <button className="btn" onClick={() => navigate('/checkout')}>Proceed to Checkout</button>
            <button className="btn alt" style={{ marginTop: 8 }} onClick={() => { localStorage.removeItem('guest_cart_v1'); window.location.reload(); }}>Clear Guest Cart</button>
          </div>
        </div>
      </aside>
    </main>
  );
}
