import React, { useState } from 'react';

const Discounts = () => {
  const [discounts, setDiscounts] = useState([
    { id: 1, name: 'Summer Sale', code: 'SUMMER2024', type: 'Percentage', value: '25%', usage: '450/1000', status: 'Active', expires: '2024-07-31' },
    { id: 2, name: 'New Customer', code: 'WELCOME10', type: 'Fixed', value: '$10', usage: '89/500', status: 'Active', expires: '2024-12-31' },
    { id: 3, name: 'Black Friday', code: 'BLACKFRIDAY', type: 'Percentage', value: '40%', usage: '1000/1000', status: 'Expired', expires: '2023-11-30' },
    { id: 4, name: 'Free Shipping', code: 'FREESHIP', type: 'Shipping', value: 'Free', usage: '234/∞', status: 'Active', expires: '2024-12-31' },
  ]);

  const getStatusBadge = (status) => {
    const statusClasses = {
      'Active': 'bg-success',
      'Expired': 'bg-danger',
      'Disabled': 'bg-secondary',
      'Scheduled': 'bg-info'
    };
    return `badge ${statusClasses[status] || 'bg-secondary'}`;
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Discounts & Coupons</h1>
        <p className="page-subtitle">Manage promotional codes and discounts</p>
      </div>

      <div className="stats-grid mb-4">
        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #f093fb, #f5576c)' }}>
            <i className="fas fa-percent"></i>
          </div>
          <div className="stat-number">24</div>
          <div className="stat-label">Active Discounts</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #4facfe, #00f2fe)' }}>
            <i className="fas fa-ticket-alt"></i>
          </div>
          <div className="stat-number">1,234</div>
          <div className="stat-label">Total Uses This Month</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #43e97b, #38f9d7)' }}>
            <i className="fas fa-dollar-sign"></i>
          </div>
          <div className="stat-number">$12,500</div>
          <div className="stat-label">Discount Amount Given</div>
        </div>
      </div>

      <div className="d-flex justify-content-between align-items-center mb-4">
        <div className="d-flex gap-3">
          <div className="search-box">
            <i className="fas fa-search"></i>
            <input type="text" placeholder="Search discounts..." className="form-control" />
          </div>
          <select className="form-select" style={{ width: 'auto' }}>
            <option>All Types</option>
            <option>Percentage</option>
            <option>Fixed Amount</option>
            <option>Free Shipping</option>
          </select>
          <select className="form-select" style={{ width: 'auto' }}>
            <option>All Status</option>
            <option>Active</option>
            <option>Expired</option>
            <option>Disabled</option>
          </select>
        </div>
        <button className="btn btn-primary-custom">
          <i className="fas fa-plus me-2"></i>Create New Discount
        </button>
      </div>

      <div className="content-card">
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-custom">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Code</th>
                  <th>Type</th>
                  <th>Value</th>
                  <th>Usage</th>
                  <th>Status</th>
                  <th>Expires</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {discounts.map((discount) => (
                  <tr key={discount.id}>
                    <td><strong>#{discount.id}</strong></td>
                    <td>{discount.name}</td>
                    <td><code>{discount.code}</code></td>
                    <td>{discount.type}</td>
                    <td><strong>{discount.value}</strong></td>
                    <td>{discount.usage}</td>
                    <td>
                      <span className={getStatusBadge(discount.status)}>
                        {discount.status}
                      </span>
                    </td>
                    <td>{discount.expires}</td>
                    <td>
                      <button className="btn btn-sm btn-outline-primary me-2">
                        <i className="fas fa-edit"></i>
                      </button>
                      <button className="btn btn-sm btn-outline-info me-2">
                        <i className="fas fa-copy"></i>
                      </button>
                      <button className="btn btn-sm btn-outline-danger">
                        <i className="fas fa-trash"></i>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Discounts;