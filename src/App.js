import React, { useState, useEffect } from 'react';
import './App.css';
import ProductList from './ProductList';
import Login from './Login';
import Signup from './Signup';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [showSignup, setShowSignup] = useState(false);

  useEffect(() => {
    if (token) localStorage.setItem('token', token);
    else localStorage.removeItem('token');
  }, [token]);

  return (
    <div className="App">
      <header className="app-header">
        <h1>🛒 My E-Commerce Store</h1>
        <div className="auth-controls">
          {token ? (
            <>
              <button onClick={() => { setToken(''); }}>Logout</button>
            </>
          ) : (
            <>
              <button onClick={() => setShowSignup(false)}>Login</button>
              <button onClick={() => setShowSignup(true)}>Sign Up</button>
            </>
          )}
        </div>
      </header>

      <main>
        {!token ? (
          showSignup ? <Signup onSignup={() => setShowSignup(false)} /> : <Login onLogin={(t) => setToken(t)} />
        ) : (
          <ProductList />
        )}
      </main>

      <footer className="app-footer">
        <p> {new Date().getFullYear()} Made by Lakshya Deewan</p>
      </footer>
    </div>
  );
}

export default App;