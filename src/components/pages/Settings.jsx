import React, { useState } from 'react';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('general');

  const renderTabContent = () => {
    switch(activeTab) {
      case 'general':
        return (
          <div className="row">
            <div className="col-md-6">
              <div className="mb-3">
                <label className="form-label">Store Name</label>
                <input type="text" className="form-control" defaultValue="My E-commerce Store" />
              </div>
              <div className="mb-3">
                <label className="form-label">Store Email</label>
                <input type="email" className="form-control" defaultValue="admin@mystore.com" />
              </div>
              <div className="mb-3">
                <label className="form-label">Store Phone</label>
                <input type="tel" className="form-control" defaultValue="+1 (555) 123-4567" />
              </div>
              <div className="mb-3">
                <label className="form-label">Currency</label>
                <select className="form-select">
                  <option>USD ($)</option>
                  <option>EUR (€)</option>
                  <option>GBP (£)</option>
                </select>
              </div>
            </div>
            <div className="col-md-6">
              <div className="mb-3">
                <label className="form-label">Time Zone</label>
                <select className="form-select">
                  <option>UTC-5 (Eastern Time)</option>
                  <option>UTC-8 (Pacific Time)</option>
                  <option>UTC+0 (GMT)</option>
                </select>
              </div>
              <div className="mb-3">
                <label className="form-label">Default Language</label>
                <select className="form-select">
                  <option>English</option>
                  <option>Spanish</option>
                  <option>French</option>
                </select>
              </div>
              <div className="mb-3">
                <label className="form-label">Store Address</label>
                <textarea className="form-control" rows="3" defaultValue="123 Commerce St, Business City, BC 12345"></textarea>
              </div>
            </div>
          </div>
        );
      case 'payment':
        return (
          <div className="row">
            <div className="col-12">
              <h5 className="mb-4">Payment Methods</h5>
              <div className="row">
                <div className="col-md-4 mb-3">
                  <div className="card">
                    <div className="card-body text-center">
                      <i className="fab fa-paypal fa-2x text-primary mb-3"></i>
                      <h6>PayPal</h6>
                      <div className="form-check form-switch">
                        <input className="form-check-input" type="checkbox" defaultChecked />
                        <label className="form-check-label">Enabled</label>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-md-4 mb-3">
                  <div className="card">
                    <div className="card-body text-center">
                      <i className="fab fa-stripe fa-2x text-info mb-3"></i>
                      <h6>Stripe</h6>
                      <div className="form-check form-switch">
                        <input className="form-check-input" type="checkbox" defaultChecked />
                        <label className="form-check-label">Enabled</label>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-md-4 mb-3">
                  <div className="card">
                    <div className="card-body text-center">
                      <i className="fas fa-credit-card fa-2x text-success mb-3"></i>
                      <h6>Credit Card</h6>
                      <div className="form-check form-switch">
                        <input className="form-check-input" type="checkbox" defaultChecked />
                        <label className="form-check-label">Enabled</label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      case 'shipping':
        return (
          <div className="row">
            <div className="col-12">
              <h5 className="mb-4">Shipping Options</h5>
              <div className="mb-4">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <div>
                    <h6 className="mb-1">Standard Shipping</h6>
                    <small className="text-muted">5-7 business days</small>
                  </div>
                  <div className="d-flex align-items-center gap-3">
                    <input type="number" className="form-control" style={{width: '100px'}} defaultValue="5.99" />
                    <div className="form-check form-switch">
                      <input className="form-check-input" type="checkbox" defaultChecked />
                    </div>
                  </div>
                </div>
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <div>
                    <h6 className="mb-1">Express Shipping</h6>
                    <small className="text-muted">2-3 business days</small>
                  </div>
                  <div className="d-flex align-items-center gap-3">
                    <input type="number" className="form-control" style={{width: '100px'}} defaultValue="12.99" />
                    <div className="form-check form-switch">
                      <input className="form-check-input" type="checkbox" defaultChecked />
                    </div>
                  </div>
                </div>
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <div>
                    <h6 className="mb-1">Next Day Delivery</h6>
                    <small className="text-muted">1 business day</small>
                  </div>
                  <div className="d-flex align-items-center gap-3">
                    <input type="number" className="form-control" style={{width: '100px'}} defaultValue="24.99" />
                    <div className="form-check form-switch">
                      <input className="form-check-input" type="checkbox" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      case 'notifications':
        return (
          <div className="row">
            <div className="col-12">
              <h5 className="mb-4">Email Notifications</h5>
              <div className="mb-3">
                <div className="form-check form-switch mb-3">
                  <input className="form-check-input" type="checkbox" defaultChecked />
                  <label className="form-check-label">
                    <strong>New Order Notifications</strong><br />
                    <small className="text-muted">Receive email when new orders are placed</small>
                  </label>
                </div>
                <div className="form-check form-switch mb-3">
                  <input className="form-check-input" type="checkbox" defaultChecked />
                  <label className="form-check-label">
                    <strong>Low Stock Alerts</strong><br />
                    <small className="text-muted">Get notified when products are running low</small>
                  </label>
                </div>
                <div className="form-check form-switch mb-3">
                  <input className="form-check-input" type="checkbox" />
                  <label className="form-check-label">
                    <strong>Daily Sales Reports</strong><br />
                    <small className="text-muted">Receive daily summary of sales and activities</small>
                  </label>
                </div>
                <div className="form-check form-switch mb-3">
                  <input className="form-check-input" type="checkbox" defaultChecked />
                  <label className="form-check-label">
                    <strong>Customer Messages</strong><br />
                    <small className="text-muted">Get notified of new customer inquiries</small>
                  </label>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Settings</h1>
        <p className="page-subtitle">Configure your store settings and preferences</p>
      </div>

      <div className="content-card">
        <div className="card-body">
          <div className="row">
            <div className="col-md-3">
              <div className="nav flex-column nav-pills" role="tablist">
                <button
                  className={`nav-link ${activeTab === 'general' ? 'active' : ''}`}
                  onClick={() => setActiveTab('general')}
                >
                  <i className="fas fa-cog me-2"></i>General Settings
                </button>
                <button
                  className={`nav-link ${activeTab === 'payment' ? 'active' : ''}`}
                  onClick={() => setActiveTab('payment')}
                >
                  <i className="fas fa-credit-card me-2"></i>Payment Methods
                </button>
                <button
                  className={`nav-link ${activeTab === 'shipping' ? 'active' : ''}`}
                  onClick={() => setActiveTab('shipping')}
                >
                  <i className="fas fa-shipping-fast me-2"></i>Shipping Options
                </button>
                <button
                  className={`nav-link ${activeTab === 'notifications' ? 'active' : ''}`}
                  onClick={() => setActiveTab('notifications')}
                >
                  <i className="fas fa-bell me-2"></i>Notifications
                </button>
              </div>
            </div>
            <div className="col-md-9">
              <div className="tab-content">
                {renderTabContent()}
                <div className="mt-4">
                  <button className="btn btn-primary-custom me-3">
                    <i className="fas fa-save me-2"></i>Save Changes
                  </button>
                  <button className="btn btn-outline-secondary">
                    <i className="fas fa-undo me-2"></i>Reset to Default
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;