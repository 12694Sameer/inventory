import React, { useState } from 'react';

function ContactUs() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      <h2>Contact Us</h2>
      {submitted ? (
        <div style={{ color: 'green', marginBottom: 16 }}>
          Thank you for contacting us! We will get back to you soon.
        </div>
      ) : (
        <form className="contactus-form" onSubmit={handleSubmit} style={{ maxWidth: 500, width: '100%' }}>
          <input
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            name="email"
            type="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <textarea
            name="message"
            placeholder="Your Message"
            value={form.message}
            onChange={handleChange}
            required
            rows={4}
            style={{ width: '100%', padding: 8, marginBottom: 12, borderRadius: 4, border: '1px solid #ccc', fontSize: '1rem' }}
          />
          <button type="submit">Send Message</button>
        </form>
      )}
      <style>{`
        @media (max-width: 600px) {
          .contactus-form input, .contactus-form button {
            width: 100% !important;
            margin-right: 0 !important;
            margin-bottom: 12px !important;
          }
        }
      `}</style>
    </div>
  );
}

export default ContactUs;
