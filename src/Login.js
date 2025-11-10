import React, { useState } from 'react';
import axios from 'axios';

const Login = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const submit = (e) => {
    e.preventDefault();
    axios.post('http://localhost:5283/api/auth/login', { username, password })
      .then(res => {
        const data = res.data;
        if (data && data.token) {
          localStorage.setItem('token', data.token);
          onLogin(data.token);
        }
      })
      .catch(err => {
        setError('Login failed');
        console.error(err);
      });
  };

  return (
    <div className="auth-form">
      <h3>Login</h3>
      <form onSubmit={submit}>
        <input placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} />
        <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
        <button type="submit">Login</button>
      </form>
      {error && <p className="error">{error}</p>}
    </div>
  );
};

export default Login;
