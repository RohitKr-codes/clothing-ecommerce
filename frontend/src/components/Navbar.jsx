import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const { cart } = useContext(CartContext);
  const navigate = useNavigate();

  const cartCount = (() => {
    const items = cart?.items || [];
    return items.reduce((s, i) => s + (i.qty || 0), 0);
  })();

  return (
    <nav className="nav">
      <div className="container nav-inner">
        <Link to="/" className="brand">Pasovit Wear</Link>
        <div className="nav-links">
          <Link to="/products">Products</Link>
          <Link to="/cart">Cart ({cartCount})</Link>
          {user ? (
            <>
              <span className="muted">Hi, {user.name}</span>
              <button className="btn small" onClick={async () => { await logout(); navigate('/'); }}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn small">Login</Link>
              <Link to="/register" className="btn small alt">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
