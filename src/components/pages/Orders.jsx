import React, { useState, useEffect } from 'react';
import axios from 'axios';
import OrderModal from './OrderModal';

import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import 'jspdf-autotable';
import html2pdf from 'html2pdf.js';

const Orders = () => {
  // const [orders, setOrders] = useState([
  //   { id: 'ORD001', customer: 'John Doe', total: '$299.99', items: 3, status: 'Completed', date: '2024-01-15', payment: 'Paid' },
  //   { id: 'ORD002', customer: 'Jane Smith', total: '$159.50', items: 2, status: 'Processing', date: '2024-01-15', payment: 'Paid' },
  //   { id: 'ORD003', customer: 'Mike Johnson', total: '$89.99', items: 1, status: 'Shipped', date: '2024-01-14', payment: 'Paid' },
  //   { id: 'ORD004', customer: 'Sarah Wilson', total: '$445.00', items: 5, status: 'Pending', date: '2024-01-14', payment: 'Pending' },
  //   { id: 'ORD005', customer: 'Tom Brown', total: '$199.99', items: 2, status: 'Cancelled', date: '2024-01-13', payment: 'Refunded' },
  // ]);

  const [showModal, setShowModal] = useState(false);
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    try {
      const res = await axios.get('http://localhost:8000/api/orders');
      setOrders(res.data.data);
    } catch (error) {
      console.error('Failed to fetch orders', error);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);


  const getStatusBadge = (status) => {
    const statusClasses = {
      'Completed': 'bg-success',
      'Processing': 'bg-primary',
      'Shipped': 'bg-info',
      'Pending': 'bg-warning',
      'Cancelled': 'bg-danger'
    };
    return `badge ${statusClasses[status] || 'bg-secondary'}`;
  };

  const getPaymentBadge = (payment) => {
    const paymentClasses = {
      'Paid': 'bg-success',
      'Pending': 'bg-warning',
      'Refunded': 'bg-info',
      'Failed': 'bg-danger'
    };
    return `badge ${paymentClasses[payment] || 'bg-secondary'}`;
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Orders</h1>
        <p className="page-subtitle">Manage customer orders and fulfillment</p>
      </div>

      <div className="stats-grid mb-4">
        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #667eea, #764ba2)' }}>
            <i className="fas fa-shopping-cart"></i>
          </div>
          <div className="stat-number">1,234</div>
          <div className="stat-label">Total Orders</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #ffc107, #fd7e14)' }}>
            <i className="fas fa-clock"></i>
          </div>
          <div className="stat-number">45</div>
          <div className="stat-label">Pending Orders</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #28a745, #20c997)' }}>
            <i className="fas fa-check-circle"></i>
          </div>
          <div className="stat-number">1,189</div>
          <div className="stat-label">Completed Orders</div>
        </div>
      </div>

      <div className="d-flex justify-content-between align-items-center mb-4">
        <div className="d-flex gap-3">
          <div className="search-box">
            <i className="fas fa-search"></i>
            <input type="text" placeholder="Search orders..." className="form-control" />
          </div>
          <select className="form-select" style={{ width: 'auto' }}>
            <option>All Status</option>
            <option>Pending</option>
            <option>Processing</option>
            <option>Shipped</option>
            <option>Completed</option>
            <option>Cancelled</option>
          </select>
          <input type="date" className="form-control" style={{ width: 'auto' }} />
        </div>
        <button className="btn btn-primary-custom" onClick={() => setShowModal(true)}>
          <i className="fas fa-plus me-2"></i>Add Orders
        </button>
        <button className="btn btn-primary-custom">
          <i className="fas fa-download me-2"></i>Export Orders
        </button>
      </div>

      <OrderModal
        showModal={showModal}
        setShowModal={setShowModal}
        fetchOrders={fetchOrders}
      />

      <div className="content-card">
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-custom">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Total</th>
                  <th>Items</th>
                  <th>Status</th>
                  <th>Payment</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order._id}>
                    <td><strong>#{order._id.slice(-5).toUpperCase()}</strong></td>
                    <td>{order.customer?.name}</td>
                    <td><strong>₹{order.totalAmount}</strong></td>
                    <td>{order.totalQuantity}</td>
                    <td>
                      <span className={getStatusBadge(order.orderStatus)}>
                        {order.orderStatus}
                      </span>
                    </td>
                    <td>
                      <span className={getPaymentBadge(order.paymentStatus)}>
                        {order.paymentStatus}
                      </span>
                    </td>
                    <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                    <td>
                      <button className="btn btn-sm btn-outline-primary me-2">
                        <i className="fas fa-eye"></i>
                      </button>
                      <button className="btn btn-sm btn-outline-success me-2">
                        <i className="fas fa-edit"></i>
                      </button>
                      <button className="btn btn-sm btn-outline-info" onClick={() => exportOrderAsPDF(order)}>
                        <i className="fas fa-print"></i>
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

const exportOrderAsPDF = (order) => {
  const element = document.createElement('div');
  element.style.padding = '20px';
  element.style.fontFamily = 'Arial';

  element.innerHTML = `
        <div style="border:1px solid #ccc; padding:20px; width:700px;">
            <h1 style="text-align:center; color:#2c3e50;">Order Invoice</h1>
            <hr/>

            <p><strong>Order ID:</strong> ${order._id}</p>
            <p><strong>Customer:</strong> ${order.customer?.name}</p>
            <p><strong>Date:</strong> ${new Date(order.createdAt).toLocaleDateString()}</p>
            <p><strong>Payment Status:</strong> ${order.paymentStatus}</p>
            <p><strong>Order Status:</strong> ${order.orderStatus}</p>

            <h3 style="margin-top:20px;">Product Details:</h3>
            <table style="width:100%; border-collapse: collapse;">
                <thead>
                    <tr>
                        <th style="border:1px solid #000; padding:8px;">Product</th>
                        <th style="border:1px solid #000; padding:8px;">Qty</th>
                        <th style="border:1px solid #000; padding:8px;">Price</th>
                        <th style="border:1px solid #000; padding:8px;">Total</th>
                    </tr>
                </thead>
                <tbody>
                    ${order.products.map(item => {
    const name = item.product?.name || 'N/A';
    const price = item.product?.price || 0;
    const qty = item.quantity;
    const total = price * qty;
    return `
                            <tr>
                                <td style="border:1px solid #000; padding:8px;">${name}</td>
                                <td style="border:1px solid #000; padding:8px; text-align:center;">${qty}</td>
                                <td style="border:1px solid #000; padding:8px; text-align:right;">₹${price}</td>
                                <td style="border:1px solid #000; padding:8px; text-align:right;">₹${total}</td>
                            </tr>
                        `;
  }).join('')}
                </tbody>
            </table>

            <div style="margin-top:20px;">
                <p><strong>Total Quantity:</strong> ${order.totalQuantity}</p>
                <p><strong>Total Amount:</strong> ₹${order.totalAmount}</p>
            </div>

            <hr/>
            <p style="text-align:center;">Thank you for your purchase!</p>
        </div>
    `;

  const opt = {
    margin: 0.5,
    filename: `Order_${order._id}.pdf`,
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2 },
    jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
  };

  html2pdf().set(opt).from(element).save();
};


export default Orders;