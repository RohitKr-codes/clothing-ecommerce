import React, { useContext, useState } from 'react';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import API from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function Checkout() {
  const { cart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const [placing, setPlacing] = useState(false);
  const [notes, setNotes] = useState('');
  const navigate = useNavigate();

  const items = cart?.items || [];
  const total = items.reduce((s, i) => s + (i.price || i.Product?.price || 0) * (i.qty || 0), 0);

  const placeOrder = async () => {
    if (!user) return navigate('/login');
    setPlacing(true);
    try {
      const payload = { items: items.map(it => ({ productId: it.Product?.id || it.productId, size: it.size || '', qty: it.qty, price: it.price })) };
      const res = await API.post('/orders', payload);
      navigate(`/order/${res.data.order.id}`);
    } catch (e) {
      alert(e.response?.data?.message || 'Order failed');
    } finally {
      setPlacing(false);
    }
  };

  return (
    <main className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 24 }}>
      <section>
        <h2>Checkout</h2>

        <div className="card" style={{ padding: 18 }}>
          <h3 style={{ marginTop: 0 }}>Delivery Details</h3>
          <div style={{ display: 'grid', gap: 10 }}>
            <input placeholder="Full name" defaultValue={user?.name || ''} />
            <input placeholder="Email" defaultValue={user?.email || ''} />
            <input placeholder="Phone" />
            <input placeholder="Address line 1" />
            <input placeholder="Address line 2 (optional)" />
            <div style={{ display: 'flex', gap: 8 }}>
              <input placeholder="City" style={{ flex: 1 }} />
              <input placeholder="PIN" style={{ width: 120 }} />
            </div>
            <textarea placeholder="Order notes (optional)" value={notes} onChange={e => setNotes(e.target.value)} style={{ minHeight: 90 }} />
          </div>
        </div>

        <div style={{ marginTop: 14 }}>
          <div className="muted">Payment is mocked for this assignment — no real payment required.</div>
        </div>
      </section>

      <aside>
        <div className="card" style={{ padding: 18 }}>
          <h3 style={{ marginTop: 0 }}>Order Summary</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {items.map(it => (
              <div key={it.id || it.productId} className="row-between">
                <div style={{ width: '70%' }}>{it.name || it.Product?.name} <span className="muted">x{it.qty}</span></div>
                <div style={{ fontWeight: 700 }}>₹{(it.price || it.Product?.price) * it.qty}</div>
              </div>
            ))}

            <hr />
            <div className="row-between">
              <div className="muted">Subtotal</div>
              <div style={{ fontWeight: 700 }}>₹{total}</div>
            </div>

            <button className="btn" onClick={placeOrder} disabled={placing}>{placing ? 'Placing order...' : 'Place Order (Mock)'}</button>
            <div style={{ marginTop: 8 }} className="muted">You will receive an email confirmation after placing the order.</div>
          </div>
        </div>
      </aside>
    </main>
  );
}
