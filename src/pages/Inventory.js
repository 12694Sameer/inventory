import React, { useState } from 'react';

const initialProducts = [
  { id: 1, name: 'Product A', sku: 'SKU001', quantity: 50, price: 100 },
  { id: 2, name: 'Product B', sku: 'SKU002', quantity: 30, price: 150 },
  { id: 3, name: 'Product C', sku: 'SKU003', quantity: 20, price: 200 },
];

function Inventory() {
  const [products, setProducts] = useState(initialProducts);
  const [form, setForm] = useState({ name: '', sku: '', quantity: '', price: '' });
  const [editingId, setEditingId] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.name || !form.sku || !form.quantity || !form.price) return;
    setProducts([
      ...products,
      {
        id: products.length ? products[products.length - 1].id + 1 : 1,
        name: form.name,
        sku: form.sku,
        quantity: Number(form.quantity),
        price: Number(form.price),
      },
    ]);
    setForm({ name: '', sku: '', quantity: '', price: '' });
  };

  const handleEdit = (product) => {
    setEditingId(product.id);
    setForm({
      name: product.name,
      sku: product.sku,
      quantity: product.quantity,
      price: product.price,
    });
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    setProducts(products.map((p) =>
      p.id === editingId ? { ...p, ...form, quantity: Number(form.quantity), price: Number(form.price) } : p
    ));
    setEditingId(null);
    setForm({ name: '', sku: '', quantity: '', price: '' });
  };

  const handleDelete = (id) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <div>
      <h2>Inventory</h2>
      <form className="inventory-form" onSubmit={editingId ? handleUpdate : handleAdd} style={{ marginBottom: 24 }}>
        <input
          name="name"
          placeholder="Product Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          name="sku"
          placeholder="SKU"
          value={form.sku}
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
          name="price"
          type="number"
          placeholder="Price"
          value={form.price}
          onChange={handleChange}
          required
        />
        <button type="submit">{editingId ? 'Update' : 'Add'} Product</button>
        {editingId && (
          <button type="button" onClick={() => { setEditingId(null); setForm({ name: '', sku: '', quantity: '', price: '' }); }}>
            Cancel
          </button>
        )}
      </form>
      <table className="inventory-table" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#f0f0f0' }}>
            <th style={{ padding: 8, border: '1px solid #ddd' }}>Name</th>
            <th style={{ padding: 8, border: '1px solid #ddd' }}>SKU</th>
            <th style={{ padding: 8, border: '1px solid #ddd' }}>Quantity</th>
            <th style={{ padding: 8, border: '1px solid #ddd' }}>Price</th>
            <th style={{ padding: 8, border: '1px solid #ddd' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td style={{ padding: 8, border: '1px solid #ddd' }}>{product.name}</td>
              <td style={{ padding: 8, border: '1px solid #ddd' }}>{product.sku}</td>
              <td style={{ padding: 8, border: '1px solid #ddd' }}>{product.quantity}</td>
              <td style={{ padding: 8, border: '1px solid #ddd' }}>{product.price}</td>
              <td style={{ padding: 8, border: '1px solid #ddd' }}>
                <button onClick={() => handleEdit(product)} style={{ marginRight: 8 }}>Edit</button>
                <button onClick={() => handleDelete(product.id)} style={{ color: 'red' }}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Inventory;
