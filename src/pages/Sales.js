import React, { useState } from 'react';

const initialSales = [
  { id: 1, product: 'Product A', quantity: 5, amount: 500, date: '2025-12-10' },
  { id: 2, product: 'Product B', quantity: 2, amount: 300, date: '2025-12-12' },
];

function Sales() {
  const [sales, setSales] = useState(initialSales);
  const [form, setForm] = useState({ product: '', quantity: '', amount: '', date: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.product || !form.quantity || !form.amount || !form.date) return;
    setSales([
      ...sales,
      {
        id: sales.length ? sales[sales.length - 1].id + 1 : 1,
        product: form.product,
        quantity: Number(form.quantity),
        amount: Number(form.amount),
        date: form.date,
      },
    ]);
    setForm({ product: '', quantity: '', amount: '', date: '' });
  };

  const totalAmount = sales.reduce((sum, s) => sum + s.amount, 0);

  return (
    <div>
      <h2>Sales</h2>
      <form className="sales-form" onSubmit={handleAdd} style={{ marginBottom: 24, maxWidth: 500, width: '100%' }}>
        <input
          name="product"
          placeholder="Product Name"
          value={form.product}
          onChange={handleChange}
          required
        />
        <input
          name="quantity"
          type="number"
          placeholder="Quantity"
          value={form.quantity}
          onChange={handleChange}
          required
        />
        <input
          name="amount"
          type="number"
          placeholder="Amount"
          value={form.amount}
          onChange={handleChange}
          required
        />
        <input
          name="date"
          type="date"
          value={form.date}
          onChange={handleChange}
          required
        />
        <button type="submit">Add Sale</button>
      </form>
      <div style={{ marginBottom: 16, fontWeight: 'bold' }}>Total Sales Amount: ₹{totalAmount}</div>
      <div style={{ overflowX: 'auto' }}>
        <table className="sales-table" style={{ width: '100%', borderCollapse: 'collapse', minWidth: 400 }}>
          <thead>
            <tr style={{ background: '#f0f0f0' }}>
              <th style={{ padding: 8, border: '1px solid #ddd' }}>Product</th>
              <th style={{ padding: 8, border: '1px solid #ddd' }}>Quantity</th>
              <th style={{ padding: 8, border: '1px solid #ddd' }}>Amount</th>
              <th style={{ padding: 8, border: '1px solid #ddd' }}>Date</th>
            </tr>
          </thead>
          <tbody>
            {sales.map((sale) => (
              <tr key={sale.id}>
                <td style={{ padding: 8, border: '1px solid #ddd' }}>{sale.product}</td>
                <td style={{ padding: 8, border: '1px solid #ddd' }}>{sale.quantity}</td>
                <td style={{ padding: 8, border: '1px solid #ddd' }}>₹{sale.amount}</td>
                <td style={{ padding: 8, border: '1px solid #ddd' }}>{sale.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <style>{`
        @media (max-width: 600px) {
          .sales-form input, .sales-form button {
            width: 100% !important;
            margin-right: 0 !important;
            margin-bottom: 12px !important;
          }
          .sales-table th, .sales-table td {
            font-size: 0.95rem;
            padding: 6px;
          }
        }
      `}</style>
    </div>
  );
}

export default Sales;
