import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './ProductList.css';

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [priceFilter, setPriceFilter] = useState('');
  const [stockFilter, setStockFilter] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    axios.get('http://localhost:5283/api/products', {
      headers: token ? { Authorization: `Bearer ${token}` } : undefined
    })
      .then(response => {
        setProducts(response.data);
      })
      .catch(error => {
        console.error('Error fetching products:', error);
      });
  }, []);

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPrice = priceFilter ? p.price <= parseFloat(priceFilter) : true;
    const matchesStock = stockFilter ? p.stock >= parseInt(stockFilter) : true;
    return matchesSearch && matchesPrice && matchesStock;
  });

  return (
    <div className="product-container">
      <h2>Product List</h2>

      {/* Search and Filter Section */}
      <div className="filters">
        <input
          type="text"
          placeholder="Search by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <input
          type="number"
          placeholder="Max price"
          value={priceFilter}
          onChange={(e) => setPriceFilter(e.target.value)}
        />
        <input
          type="number"
          placeholder="Min stock"
          value={stockFilter}
          onChange={(e) => setStockFilter(e.target.value)}
        />
      </div>

      {/* Product Grid */}
      <div className="product-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map(p => (
            <div key={p.id} className="product-card">
              <h3>{p.name}</h3>
              <p>Price: ₹{p.price}</p>
              <p>Stock: {p.stock}</p>
            </div>
          ))
        ) : (
          <p>No products match your criteria.</p>
        )}
      </div>
    </div>
  );
};

export default ProductList;