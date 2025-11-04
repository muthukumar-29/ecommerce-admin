import React, { useState } from 'react';

const Users = () => {
    const [users, setUsers] = useState([
        { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Customer', status: 'Active', joined: '2024-01-10' },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'Customer', status: 'Active', joined: '2024-01-08' },
        { id: 3, name: 'Mike Johnson', email: 'mike@example.com', role: 'Admin', status: 'Active', joined: '2024-01-05' },
        { id: 4, name: 'Sarah Wilson', email: 'sarah@example.com', role: 'Customer', status: 'Inactive', joined: '2024-01-03' },
    ]);

    return (
        <div>
            <div className="page-header">
                <h1 className="page-title">Users</h1>
                <p className="page-subtitle">Manage system users and customers</p>
            </div>

            <div className="d-flex justify-content-between align-items-center mb-4">
                <div className="d-flex gap-3">
                    <div className="search-box">
                        <i className="fas fa-search"></i>
                        <input type="text" placeholder="Search users..." className="form-control" />
                    </div>
                    <select className="form-select" style={{ width: 'auto' }}>
                        <option>All Roles</option>
                        <option>Customer</option>
                        <option>Admin</option>
                        <option>Manager</option>
                    </select>
                </div>
                <button className="btn btn-primary-custom">
                    <i className="fas fa-plus me-2"></i>Add New User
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
                                    <th>Email</th>
                                    <th>Role</th>
                                    <th>Status</th>
                                    <th>Joined</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map((user) => (
                                    <tr key={user.id}>
                                        <td><strong>#{user.id}</strong></td>
                                        <td>{user.name}</td>
                                        <td>{user.email}</td>
                                        <td>
                                            <span className={`badge ${user.role === 'Admin' ? 'bg-danger' : 'bg-primary'}`}>
                                                {user.role}
                                            </span>
                                        </td>
                                        <td>
                                            <span className={`badge ${user.status === 'Active' ? 'bg-success' : 'bg-secondary'}`}>
                                                {user.status}
                                            </span>
                                        </td>
                                        <td>{user.joined}</td>
                                        <td>
                                            <button className="btn btn-sm btn-outline-primary me-2">
                                                <i className="fas fa-edit"></i>
                                            </button>
                                            <button className="btn btn-sm btn-outline-info me-2">
                                                <i className="fas fa-eye"></i>
                                            </button>
                                            <button className="btn btn-sm btn-outline-danger">
                                                <i className="fas fa-ban"></i>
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

export default Users;