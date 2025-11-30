import React from 'react';
import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
  return (
    <div className="card">
      <Link to={`/product/${product.id}`}>
        <div className="card-media">
          <img src={product.image} alt={product.name} loading="lazy" />
        </div>
      </Link>
      <div className="card-body">
        <h3 className="card-title">{product.name}</h3>
        <p className="muted small">{product.category}</p>
        <div className="card-bottom">
          <strong>₹{product.price}</strong>
          <Link to={`/product/${product.id}`} className="btn tiny">View</Link>
        </div>
      </div>
    </div>
  );
}
