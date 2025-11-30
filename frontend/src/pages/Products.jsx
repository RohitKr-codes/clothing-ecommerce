import React, { useEffect, useState } from 'react';
import API from '../services/api';
import ProductCard from '../components/ProductCard';
import Filters from '../components/Filters';

export default function Products() {
  const [filters, setFilters] = useState({ search: '', category: 'All', size: '', minPrice: '', maxPrice: '' });
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(false);

  const fetch = async (p = 1) => {
    setLoading(true);
    try {
      const q = new URLSearchParams({ ...filters, page: p, limit: 12 });
      const res = await API.get(`/products?${q.toString()}`);
      setProducts(res.data.products || []);
      setPage(res.data.pagination.page);
      setPages(res.data.pagination.pages);
    } catch (e) {
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetch(1); }, []);

  return (
    <main className="container">
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <h2 style={{ margin: 0 }}>Products</h2>
        <div className="muted">Showing {products.length} items</div>
      </header>

      <Filters filters={filters} setFilters={setFilters} onApply={() => fetch(1)} />

      <div style={{ marginTop: 12 }}>
        {loading ? <div className="muted">Loading products...</div> : (
          <div className="grid">
            {products.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </div>

      <div className="pagination" style={{ marginTop: 20 }}>
        <button className="btn small" disabled={page <= 1} onClick={() => fetch(page - 1)}>Prev</button>
        <span style={{ padding: '6px 12px' }}>Page {page} / {pages}</span>
        <button className="btn small" disabled={page >= pages} onClick={() => fetch(page + 1)}>Next</button>
      </div>
    </main>
  );
}
