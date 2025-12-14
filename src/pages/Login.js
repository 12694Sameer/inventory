import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Dummy login: accept any non-empty values
    if (form.email && form.password) {
      setError('');
      navigate('/dashboard');
    } else {
      setError('Please enter email and password.');
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: '40px auto', background: '#fff', padding: 32, borderRadius: 8, boxShadow: '0 2px 8px #eee' }}>
      <h2 style={{ textAlign: 'center', marginBottom: 24 }}>Login</h2>
      {error && <div style={{ color: 'red', marginBottom: 12 }}>{error}</div>}
      <form className="login-form" onSubmit={handleSubmit}>
        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />
        <button type="submit">Login</button>
      </form>
      <div style={{ marginTop: 16, textAlign: 'center' }}>
        Don't have an account? <a href="/signup">Sign Up</a>
      </div>
      <style>{`
        @media (max-width: 600px) {
          .login-form input, .login-form button {
            width: 100% !important;
            margin-bottom: 12px !important;
          }
        }
      `}</style>
    </div>
  );
}

export default Login;
