import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Inventory = () => {
  // const [inventory, setInventory] = useState([
  //   { id: 1, product: 'iPhone 13 Pro', current: 25, minimum: 10, maximum: 100, status: 'In Stock' },
  //   { id: 2, product: 'Nike Air Max', current: 5, minimum: 10, maximum: 50, status: 'Low Stock' },
  //   { id: 3, product: 'Samsung TV 55"', current: 0, minimum: 5, maximum: 20, status: 'Out of Stock' },
  //   { id: 4, product: 'Adidas Hoodie', current: 35, minimum: 15, maximum: 75, status: 'In Stock' },
  // ]);

  const [inventory, setInventory] = useState([]);
  const [products, setProducts] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editItemId, setEditItemId] = useState(null);

  const [showStockModal, setShowStockModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [addStockValue, setAddStockValue] = useState('');

  const openAddStockModal = (item) => {
    setSelectedItem(item);
    setAddStockValue('');
    setShowStockModal(true);
  };


  const [stats, setStats] = useState({
    totalProducts: 0,
    lowStockItems: 0,
    outOfStockItems: 0
  });

  const [formData, setFormData] = useState({
    product: '',
    currentStock: '',
    minStock: '',
    maxStock: '',
    status: 'In Stock'
  });


  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleAddStock = async (e) => {
    e.preventDefault();
    try {
      const updatedStock = Number(selectedItem.currentStock) + Number(addStockValue);

      await axios.put(`http://localhost:8000/api/inventory/${selectedItem.product._id}`, {
        currentStock: updatedStock,
        minStock: selectedItem.minStock,
        maxStock: selectedItem.maxStock,
      });

      fetchInventory();
      setShowStockModal(false);
    } catch (error) {
      console.error("Error adding stock", error);
    }
  };


  const fetchInventory = async () => {
    try {
      const res = await axios.get('http://localhost:8000/api/inventory');
      setInventory(res.data.data);
    } catch (error) {
      console.error("Failed to fetch inventory", error);
    }
  };

  const fetchProducts = async () => {
    try {
      const res = await axios.get('http://localhost:8000/api/products');
      setProducts(res.data.data);
    } catch (error) {
      console.error("Failed to fetch products", error);
    }
  }

  const fetchStats = async () => {
    try {
      const res = await axios.get("http://localhost:8000/api/inventory/stats");
      setStats(res.data);
      console.log(res.data);
    } catch (error) {
      console.error("Failed to fetch stats", error);
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchInventory();
    fetchStats();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEditMode) {
        await axios.put(`http://localhost:8000/api/inventory/${editItemId}`, formData);
      } else {
        await axios.post('http://localhost:8000/api/inventory', formData);
      }
      fetchInventory();
      setShowModal(false);
      setFormData({
        product: '',
        currentStock: '',
        minStock: '',
        maxStock: '',
        status: 'In Stock'
      });
      setIsEditMode(false);
      fetchStats();
    } catch (error) {
      console.log('Error saving inventory', error);
    }
  };


  const editForm = (item) => {
    setFormData({
      product: item.product._id,
      currentStock: item.currentStock,
      minStock: item.minStock,
      maxStock: item.maxStock,
      status: item.status,
    });
    setEditItemId(item.product._id);
    setIsEditMode(true);
    setShowModal(true);
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Inventory Management</h1>
        <p className="page-subtitle">Track and manage product stock levels</p>
      </div>

      <div className="stats-grid mb-4">
        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #28a745, #20c997)' }}>
            <i className="fas fa-boxes"></i>
          </div>
          <div className="stat-number">{stats.totalProducts}</div>
          <div className="stat-label">Total Products</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #ffc107, #fd7e14)' }}>
            <i className="fas fa-exclamation-triangle"></i>
          </div>
          <div className="stat-number">{stats.lowStockItems}</div>
          <div className="stat-label">Low Stock Items</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #dc3545, #e83e8c)' }}>
            <i className="fas fa-times-circle"></i>
          </div>
          <div className="stat-number">{stats.outOfStockItems}</div>
          <div className="stat-label">Out of Stock</div>
        </div>
      </div>

      <div className="d-flex justify-content-between align-items-center mb-4">
        <div className="d-flex gap-3">
          <div className="search-box">
            <i className="fas fa-search"></i>
            <input type="text" placeholder="Search inventory..." className="form-control" />
          </div>
          <select className="form-select" style={{ width: 'auto' }}>
            <option>All Status</option>
            <option>In Stock</option>
            <option>Low Stock</option>
            <option>Out of Stock</option>
          </select>
        </div>
        <button className="btn btn-primary-custom" onClick={() => setShowModal(true)}>
          <i className="fas fa-plus me-2"></i>Stock Adjustment
        </button>
      </div>

      <div className="content-card">
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-custom">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Product</th>
                  <th>Current Stock</th>
                  <th>Min Level</th>
                  <th>Max Level</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {inventory.map((item) => (
                  <tr key={item._id}>
                    <td><strong>#{item.id}</strong></td>
                    <td>{item.product.name}</td>
                    <td><strong>{item.currentStock}</strong></td>
                    <td>{item.minStock}</td>
                    <td>{item.maxStock}</td>
                    <td>
                      <span className={`badge ${item.status === 'In Stock' ? 'bg-success' :
                        item.status === 'Low Stock' ? 'bg-warning' : 'bg-danger'
                        }`}>
                        {item.status}
                      </span>
                    </td>
                    <td>
                      <button className="btn btn-sm btn-outline-primary me-2" onClick={() => editForm(item)}>
                        <i className="fas fa-edit"></i>
                      </button>
                      <button className="btn btn-sm btn-outline-success" onClick={() => openAddStockModal(item)}>
                        <i className="fas fa-plus"></i>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <form onSubmit={handleSubmit}>
                <div className="modal-header">
                  <h5>{isEditMode ? 'Edit' : 'Add'} Inventory</h5>
                  <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
                </div>

                <div className="modal-body">
                  <div className="mb-2">
                    <label className="form-label">Product Name</label>
                    <select
                      name="product"
                      className="form-select"
                      value={formData.product}
                      onChange={handleInputChange}
                      disabled={isEditMode}
                    >
                      <option value="">Select Product</option>
                      {products.map((product) => (
                        <option key={product._id} value={product._id}>
                          {product.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="mb-2">
                    <label className="form-label">Current Stock</label>
                    <input
                      name="currentStock"
                      type="number"
                      className="form-control"
                      value={formData.currentStock}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="mb-2">
                    <label className="form-label">Minimum Stock</label>
                    <input
                      name="minStock"
                      type="number"
                      className="form-control"
                      value={formData.minStock}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="mb-2">
                    <label className="form-label">Maximum Stock</label>
                    <input
                      name="maxStock"
                      type="number"
                      className="form-control"
                      value={formData.maxStock}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="mb-2">
                    <label className="form-label">Status</label>
                    <select
                      name="status"
                      className="form-select"
                      value={formData.status}
                      onChange={handleInputChange}
                    >
                      <option value="In Stock">In Stock</option>
                      <option value="Low Stock">Low Stock</option>
                      <option value="Out of Stock">Out of Stock</option>
                    </select>
                  </div>
                </div>

                <div className="modal-footer">
                  <button type="submit" className="btn btn-primary">
                    Save
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setShowModal(false)}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {showStockModal && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <form onSubmit={handleAddStock}>
                <div className="modal-header">
                  <h5>Add Stock - {selectedItem.product.name}</h5>
                  <button type="button" className="btn-close" onClick={() => setShowStockModal(false)}></button>
                </div>
                <div className="modal-body">
                  <div className="mb-2">
                    <label className="form-label">Current Stock: </label>
                    <p><strong>{selectedItem.currentStock}</strong></p>
                  </div>
                  <div className="mb-2">
                    <label className="form-label">Add Quantity</label>
                    <input
                      type="number"
                      className="form-control"
                      placeholder="Enter quantity to add"
                      value={addStockValue}
                      onChange={(e) => setAddStockValue(e.target.value)}
                      required
                    />
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="submit" className="btn btn-success">Add Stock</button>
                  <button type="button" className="btn btn-secondary" onClick={() => setShowStockModal(false)}>Cancel</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}


    </div>
  );
};

export default Inventory;