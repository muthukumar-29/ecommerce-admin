import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = ({ collapsed }) => {
  const location = useLocation();

  const menuItems = [
    { path: '/dashboard', icon: 'fas fa-tachometer-alt', label: 'Dashboard' },
    { path: '/categories', icon: 'fas fa-tags', label: 'Categories' },
    { path: '/products', icon: 'fas fa-box', label: 'Products' },
    { path: '/users', icon: 'fas fa-users', label: 'Users' },
    { path: '/inventory', icon: 'fas fa-warehouse', label: 'Inventory' },
    { path: '/orders', icon: 'fas fa-shopping-cart', label: 'Orders' },
    { path: '/discounts', icon: 'fas fa-percent', label: 'Discounts' },
    { path: '/settings', icon: 'fas fa-cog', label: 'Settings' }
  ];

  return (
    <div className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        <h3>
          <i className="fas fa-store"></i>
          {!collapsed && ' Admin Panel'}
        </h3>
      </div>
      <ul className="sidebar-menu">
        {menuItems.map((item, index) => (
          <li key={index}>
            <Link
              to={item.path}
              className={location.pathname === item.path ? 'active' : ''}
            >
              <i className={item.icon}></i>
              <span>{item.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Sidebar;