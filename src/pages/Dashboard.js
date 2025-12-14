import React from 'react';

function Dashboard() {
  // Sample summary data
  const summary = {
    totalProducts: 3,
    totalSales: 12,
    lowStock: 1,
  };
  const recentActivities = [
    { id: 1, text: 'Added Product A (SKU001)' },
    { id: 2, text: 'Sold 5 units of Product B' },
    { id: 3, text: 'Low stock alert for Product C' },
  ];

  return (
    <div>
      <h2>Dashboard</h2>
      <div style={{ display: 'flex', gap: 24, marginBottom: 32 }}>
        <div style={{ flex: 1, background: '#fff', borderRadius: 8, boxShadow: '0 2px 8px #eee', padding: 24 }}>
          <h3>Total Products</h3>
          <p style={{ fontSize: 32, fontWeight: 'bold', color: '#1a237e' }}>{summary.totalProducts}</p>
        </div>
        <div style={{ flex: 1, background: '#fff', borderRadius: 8, boxShadow: '0 2px 8px #eee', padding: 24 }}>
          <h3>Total Sales</h3>
          <p style={{ fontSize: 32, fontWeight: 'bold', color: '#43a047' }}>{summary.totalSales}</p>
        </div>
        <div style={{ flex: 1, background: '#fff', borderRadius: 8, boxShadow: '0 2px 8px #eee', padding: 24 }}>
          <h3>Low Stock</h3>
          <p style={{ fontSize: 32, fontWeight: 'bold', color: '#e53935' }}>{summary.lowStock}</p>
        </div>
      </div>
      <div style={{ background: '#fff', borderRadius: 8, boxShadow: '0 2px 8px #eee', padding: 24 }}>
        <h3>Recent Activity</h3>
        <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
          {recentActivities.map((activity) => (
            <li key={activity.id} style={{ padding: '8px 0', borderBottom: '1px solid #f0f0f0' }}>{activity.text}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Dashboard;
