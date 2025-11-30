import React from 'react';

export default function Filters({ filters, setFilters, onApply }) {
  return (
    <div className="filters">
      <input placeholder="Search..." value={filters.search} onChange={e => setFilters({ ...filters, search: e.target.value })} />
      <select value={filters.category} onChange={e => setFilters({ ...filters, category: e.target.value })}>
        <option>All</option><option>Men</option><option>Women</option><option>Kids</option><option>Unisex</option>
      </select>
      <select value={filters.size} onChange={e => setFilters({ ...filters, size: e.target.value })}>
        <option value="">Size</option><option>S</option><option>M</option><option>L</option><option>XL</option>
      </select>
      <input type="number" placeholder="min" value={filters.minPrice} onChange={e => setFilters({ ...filters, minPrice: e.target.value })} />
      <input type="number" placeholder="max" value={filters.maxPrice} onChange={e => setFilters({ ...filters, maxPrice: e.target.value })} />
      <button className="btn" onClick={onApply}>Apply</button>
    </div>
  );
}
