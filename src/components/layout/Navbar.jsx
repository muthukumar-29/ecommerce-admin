import React from 'react';

const Navbar = ({ onToggleSidebar }) => {
  return (
    <nav className="top-navbar">
      <div className="navbar-left">
        <button className="toggle-btn" onClick={onToggleSidebar}>
          <i className="fas fa-bars"></i>
        </button>
        <h4 className="mb-0">E-commerce Admin</h4>
      </div>
      
      <div className="navbar-right">
        {/* <div className="search-box">
          <i className="fas fa-search"></i>
          <input
            type="text"
            placeholder="Search..."
            className="form-control"
          />
        </div> */}
        
        <div className="notification-icon">
          <i className="fas fa-bell" style={{ fontSize: '1.2rem', color: '#667eea' }}></i>
        </div>
        
        <div className="profile-dropdown">
          <button className="profile-btn">
            <div className="profile-avatar">
              <i className="fas fa-user"></i>
            </div>
            <span>Admin</span>
            <i className="fas fa-chevron-down"></i>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;