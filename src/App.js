import React from 'react';
import './App.css';
import ProductList from './ProductList';

function App() {
  return (
    <div className="App">
      <header className="app-header">
        <h1>🛒 My E-Commerce Store</h1>
      </header>

      <main>
        <ProductList />
      </main>

      <footer className="app-footer">
        <p> {new Date().getFullYear()} Made by Lakshya Deewan</p>
      </footer>
    </div>
  );
}

export default App;