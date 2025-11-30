import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import API from '../services/api';

export default function OrderSuccess() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await API.get(`/orders/${id}`);
        setOrder(res.data);
      } catch (e) {
        setOrder(null);
      }
    })();
  }, [id]);

  if (!order) return <div className="container">Loading...</div>;

  const items = order.OrderItems || [];

  return (
    <main className="container" style={{ maxWidth: 900 }}>
      <div className="card" style={{ padding: 22 }}>
        <h2 style={{ marginTop: 0 }}>Thank you — your order is placed</h2>
        <p className="muted">Order ID: <strong>{order.id}</strong></p>
        <p className="muted">Placed on: {new Date(order.orderDate).toLocaleString()}</p>

        <div style={{ marginTop: 18 }}>
          <h3 style={{ marginBottom: 8 }}>Items</h3>
          <div style={{ display: 'grid', gap: 8 }}>
            {items.map(i => <div key={i.id} className="row-between"><div>{i.name} ({i.size}) x{i.qty}</div><div>₹{i.price}</div></div>)}
          </div>

          <hr style={{ margin: '16px 0' }} />
          <div className="row-between">
            <div className="muted">Total</div>
            <div style={{ fontWeight: 800, fontSize: 18 }}>₹{order.totalPrice}</div>
          </div>

          <div style={{ marginTop: 18 }}>
            <p>We've sent a confirmation email to your registered address. Use the Order ID for tracking and support.</p>
            <Link to="/products" className="btn">Continue Shopping</Link>
          </div>
        </div>
      </div>
    </main>
  );
}
