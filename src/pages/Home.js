import React from 'react';

function Home() {
  return (
    <div className="home-landing">
      <section className="hero" style={{
        background: 'linear-gradient(90deg, #1a237e 60%, #ffb300 100%)',
        color: '#fff',
        padding: '48px 24px',
        borderRadius: 12,
        marginBottom: 32,
        textAlign: 'center',
      }}>
        <h1 style={{ fontSize: 40, fontWeight: 700, marginBottom: 16 }}>Inventory - Simple Business Management</h1>
        <p style={{ fontSize: 20, marginBottom: 32 }}>
          Manage your inventory, sales, and business with ease. Inspired by Vyapar.
        </p>
        <a href="/inventory" style={{
          background: '#ffb300',
          color: '#1a237e',
          padding: '14px 32px',
          borderRadius: 6,
          fontWeight: 600,
          fontSize: 18,
          textDecoration: 'none',
          boxShadow: '0 2px 8px #0002',
        }}>Get Started</a>
      </section>
      <section className="features" style={{ display: 'flex', flexWrap: 'wrap', gap: 24, justifyContent: 'center', marginBottom: 32 }}>
        <div style={{ background: '#fff', color: '#1a237e', borderRadius: 8, boxShadow: '0 2px 8px #eee', padding: 32, flex: '1 1 260px', minWidth: 260, maxWidth: 340 }}>
          <h3>Inventory Management</h3>
          <p>Track products, stock, and get low stock alerts.</p>
        </div>
        <div style={{ background: '#fff', color: '#1a237e', borderRadius: 8, boxShadow: '0 2px 8px #eee', padding: 32, flex: '1 1 260px', minWidth: 260, maxWidth: 340 }}>
          <h3>Sales Tracking</h3>
          <p>Record sales, view history, and analyze performance.</p>
        </div>
        <div style={{ background: '#fff', color: '#1a237e', borderRadius: 8, boxShadow: '0 2px 8px #eee', padding: 32, flex: '1 1 260px', minWidth: 260, maxWidth: 340 }}>
          <h3>Business Reports</h3>
          <p>Get insights with easy-to-read business reports.</p>
        </div>
      </section>
      <section className="cta" style={{ textAlign: 'center', marginBottom: 32 }}>
        <h2 style={{ color: '#1a237e', marginBottom: 12 }}>Ready to grow your business?</h2>
        <a href="/contact" style={{
          background: '#1a237e',
          color: '#fff',
          padding: '12px 28px',
          borderRadius: 6,
          fontWeight: 600,
          fontSize: 18,
          textDecoration: 'none',
        }}>Contact Us</a>
      </section>
      <footer style={{ textAlign: 'center', color: '#888', padding: 24 }}>
        &copy; {new Date().getFullYear()} Inventory. Inspired by Vyapar.
      </footer>
      <style>{`
        @media (max-width: 800px) {
          .features { flex-direction: column; align-items: center; }
          .hero { font-size: 1.1rem; padding: 32px 8px; }
        }
      `}</style>
    </div>
  );
}

export default Home;
