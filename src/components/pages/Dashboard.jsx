import React from 'react';

const Dashboard = () => {
  const stats = [
    {
      title: 'Total Sales',
      value: '₹45,210',
      icon: 'fas fa-dollar-sign',
      color: 'linear-gradient(135deg, #667eea, #764ba2)',
      change: '+12%'
    },
    {
      title: 'Orders',
      value: '1,234',
      icon: 'fas fa-shopping-cart',
      color: 'linear-gradient(135deg, #f093fb, #f5576c)',
      change: '+8%'
    },
    {
      title: 'Products',
      value: '567',
      icon: 'fas fa-box',
      color: 'linear-gradient(135deg, #4facfe, #00f2fe)',
      change: '+3%'
    },
    {
      title: 'Users',
      value: '8,945',
      icon: 'fas fa-users',
      color: 'linear-gradient(135deg, #43e97b, #38f9d7)',
      change: '+15%'
    }
  ];

  const recentOrders = [
    { id: '#ORD001', customer: 'John Doe', amount: '₹299.99', status: 'Completed', date: '2024-01-15' },
    { id: '#ORD002', customer: 'Jane Smith', amount: '₹159.50', status: 'Processing', date: '2024-01-15' },
    { id: '#ORD003', customer: 'Mike Johnson', amount: '₹89.99', status: 'Shipped', date: '2024-01-14' },
    { id: '#ORD004', customer: 'Sarah Wilson', amount: '₹445.00', status: 'Pending', date: '2024-01-14' },
  ];

  const getStatusBadge = (status) => {
    const statusClasses = {
      'Completed': 'badge bg-success',
      'Processing': 'badge bg-warning',
      'Shipped': 'badge bg-info',
      'Pending': 'badge bg-secondary'
    };
    return statusClasses[status] || 'badge bg-secondary';
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Dashboard</h1>
        <p className="page-subtitle">Welcome to your e-commerce admin panel</p>
      </div>

      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card">
            <div className="stat-icon" style={{ background: stat.color }}>
              <i className={stat.icon}></i>
            </div>
            <div className="stat-number">{stat.value}</div>
            <div className="stat-label">{stat.title}</div>
            <div className="text-success mt-2">
              <small>{stat.change} from last month</small>
            </div>
          </div>
        ))}
      </div>

      <div className="row">
        <div className="col-lg-12">
          <div className="content-card">
            <div className="card-header d-flex justify-content-between">
              <h5 className="card-title">Recent Orders</h5>
              <button className="btn btn-primary-custom btn-sm">View All</button>
            </div>
            <div className="card-body">
              <div className="table-responsive">
                <table className="table table-custom">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Customer</th>
                      <th>Amount</th>
                      <th>Status</th>
                      <th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentOrders.map((order, index) => (
                      <tr key={index}>
                        <td><strong>{order.id}</strong></td>
                        <td>{order.customer}</td>
                        <td><strong>{order.amount}</strong></td>
                        <td>
                          <span className={getStatusBadge(order.status)}>
                            {order.status}
                          </span>
                        </td>
                        <td>{order.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* <div className="col-lg-4">
          <div className="content-card">
            <div className="card-header">
              <h5 className="card-title">Quick Actions</h5>
            </div>
            <div className="card-body">
              <div className="d-grid gap-3">
                <button className="btn btn-primary-custom">
                  <i className="fas fa-plus me-2"></i>Add New Product
                </button>
                <button className="btn btn-outline-primary">
                  <i className="fas fa-tags me-2"></i>Manage Categories
                </button>
                <button className="btn btn-outline-primary">
                  <i className="fas fa-users me-2"></i>View Customers
                </button>
                <button className="btn btn-outline-primary">
                  <i className="fas fa-chart-bar me-2"></i>Generate Report
                </button>
              </div>
            </div>
          </div>
        </div> */}
      </div>
    </div>
  );
};

export default Dashboard;