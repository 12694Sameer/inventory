import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Signup() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Dummy signup: accept any non-empty values
    if (form.name && form.email && form.password) {
      setError('');
      setSuccess(true);
      setTimeout(() => navigate('/login'), 1500);
    } else {
      setError('Please fill all fields.');
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: '40px auto', background: '#fff', padding: 32, borderRadius: 8, boxShadow: '0 2px 8px #eee' }}>
      <h2 style={{ textAlign: 'center', marginBottom: 24 }}>Sign Up</h2>
      {error && <div style={{ color: 'red', marginBottom: 12 }}>{error}</div>}
      {success && <div style={{ color: 'green', marginBottom: 12 }}>Signup successful! Redirecting to login...</div>}
      <form className="signup-form" onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
        />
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
        <button type="submit">Sign Up</button>
      </form>
      <div style={{ marginTop: 16, textAlign: 'center' }}>
        Already have an account? <a href="/login">Login</a>
      </div>
      <style>{`
        @media (max-width: 600px) {
          .signup-form input, .signup-form button {
            width: 100% !important;
            margin-bottom: 12px !important;
          }
        }
      `}</style>
    </div>
  );
}

export default Signup;
