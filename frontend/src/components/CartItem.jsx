import React from 'react';
import { Link } from 'react-router-dom';

export default function CartItem({ item, onQtyChange, onRemove }) {
  const name = item.name || item.Product?.name || '';
  const id = item.id || item.itemId || item.productId || (item.Product && item.Product.id);

  const price = item.price || item.Product?.price || 0;
  const qty = item.qty || 1;

  return (
    <div className="cart-item">
      <div>
        <Link to={`/product/${item.productId || item.Product?.id}`}><strong>{name}</strong></Link>
        <div className="muted">Qty:
          <input type="number" value={qty} min="1" onChange={e => onQtyChange({ itemId: id, qty: e.target.value })} style={{ width: 60, marginLeft: 8 }} />
        </div>
      </div>
      <div>
        <div>₹{price}</div>
        <button className="btn tiny outline" onClick={() => onRemove(id)}>Remove</button>
      </div>
    </div>
  );
}
