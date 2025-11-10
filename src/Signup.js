import React, { useState } from 'react';
import axios from 'axios';

const Signup = ({ onSignup }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const submit = (e) => {
    e.preventDefault();
    axios.post('http://localhost:5283/api/auth/register', { username, password })
      .then(() => {
        setMessage('Registered successfully. You can now log in.');
        onSignup();
      })
      .catch(err => {
        setMessage('Registration failed');
        console.error(err);
      });
  };

  return (
    <div className="auth-form">
      <h3>Sign Up</h3>
      <form onSubmit={submit}>
        <input placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} />
        <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
        <button type="submit">Sign Up</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
};

export default Signup;
