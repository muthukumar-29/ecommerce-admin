import axios from 'axios';
import React, { useEffect, useState } from 'react';
import Swal from 'sweetalert2';

const Products = () => {

    // const [products, setProducts] = useState([
    //     { id: 1, name: 'iPhone 13 Pro', category: 'Electronics', price: '$999.99', stock: 25, status: 'Active' },
    //     { id: 2, name: 'Nike Air Max', category: 'Sports', price: '$129.99', stock: 15, status: 'Active' },
    //     { id: 3, name: 'Samsung TV 55"', category: 'Electronics', price: '$699.99', stock: 8, status: 'Active' },
    //     { id: 4, name: 'Adidas Hoodie', category: 'Clothing', price: '$59.99', stock: 0, status: 'Out of Stock' },
    // ]);

    const [categories, setCategories] = useState([]);
    const [products, setProducts] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [isEditMode, setIsEditMode] = useState(false);
    const [editProductId, setEditProductId] = useState(null);
    const [previewImage, setPreviewImage] = useState(null);
    const [viewProduct, setViewProduct] = useState(null);


    const [formData, setFormData] = useState({
        name: '',
        price: '',
        category: '',
        description: '',
        status: 'Active',
        image: null,
        currentStock: '',
        minStock: '',
        maxStock: ''
    });

    const handleInputChange = (e) => {
        const { name, value, files } = e.target;
        if (name === 'image') {
            const file = files[0];
            setFormData({ ...formData, image: file });
            setPreviewImage(URL.createObjectURL(file));
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };

    // const validateForm = () => {
    //     const { name, price, category, description, status } = formData;
    //     return name && price && category && description && status;
    // };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const data = new FormData();
            Object.entries(formData).forEach(([key, val]) => {
                if (val) data.append(key, val);
            });

            let res;
            if (isEditMode) {
                res = await axios.put(`http://localhost:8000/api/products/${editProductId}`, data);
            } else {
                res = await axios.post('http://localhost:8000/api/products/create', data);
            }

            if (res.status === 200 || res.status === 201) {
                Swal.fire({ icon: 'success', title: isEditMode ? 'Product Successfully Updated' : 'Product Saved Successfully', timer: 1500 });
                fetchProducts();
                setShowModal(false);
                setIsEditMode(false);
                setEditProductId(null);
                setFormData({ name: '', price: '', category: '', description: '', status: 'Active', image: null });
                setPreviewImage(null);
            }
        } catch (err) {
            console.error('Error saving product:', err);
            Swal.fire({ icon: 'error', title: 'Failed to save product' });
        }
    };

    const editForm = (product) => {
        setFormData({
            name: product.name,
            price: product.price,
            category: product.category._id,
            description: product.description,
            status: product.status,
            currentStock: product.inventory?.currentStock || '',
            minStock: product.inventory?.minStock || '',
            maxStock: product.inventory?.maxStock || '',
            image: null
        });
        setPreviewImage(`http://localhost:8000/uploads/products/${product.image}`);
        setEditProductId(product._id);
        setIsEditMode(true);
        setShowModal(true);
    };


    const deleteProduct = async (id) => {
        const result = await Swal.fire({ title: 'Delete?', icon: 'warning', showCancelButton: true });
        if (result.isConfirmed) {
            await axios.delete(`http://localhost:8000/api/products/${id}`);
            fetchProducts();
        }
        Swal.fire({ icon: 'success', title: 'Product Successfully Deleted', timer: 1500 });

    };

    const handleView = (product) => {
        setViewProduct(product);
    };


    const fetchProducts = async () => {
        try {
            const response = await axios.get("http://localhost:8000/api/products/");
            const productData = response.data.data || [];
            const productWithInventory = await Promise.all(
                productData.map(async (product) => {
                    const inventoryData = await axios.get(`http://localhost:8000/api/inventory/${product._id}`)
                    return {
                        ...product,
                        inventory: inventoryData.data.data
                    }
                })
            );
            setProducts(productWithInventory);
            console.log(productWithInventory);
        } catch (error) {
            console.log("Error to fetch products", error);
        }
    }

    const fetchCategories = async () => {
        try {
            const res = await axios.get("http://localhost:8000/api/categories/");
            setCategories(res.data.data || [])
        } catch (error) {
            console.error('Failed to fetch categories:', error);
        }
    }

    useEffect(() => {
        fetchProducts();
        fetchCategories();
    }, [])

    return (
        <div>
            <div className="page-header">
                <h1 className="page-title">Products</h1>
                <p className="page-subtitle">Manage your product inventory</p>
            </div>

            <div className="d-flex justify-content-between align-items-center mb-4">
                <div className="d-flex gap-3">
                    <div className="search-box">
                        <i className="fas fa-search"></i>
                        <input type="text" placeholder="Search products..." className="form-control" />
                    </div>
                    <select className="form-select" style={{ width: 'auto' }}>
                        <option>All Categories</option>
                        <option>Electronics</option>
                        <option>Clothing</option>
                        <option>Sports</option>
                    </select>
                </div>
                <button className="btn btn-primary-custom" onClick={() => setShowModal(true)}>
                    <i className="fas fa-plus me-2"></i>Add New Product
                </button>
            </div>

            <div className="content-card">
                <div className="card-body">
                    <div className="table-responsive">
                        <table className="table table-custom">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Image</th>
                                    <th>Product Name</th>
                                    <th>Category</th>
                                    <th>Price</th>
                                    <th>Stock</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {products.map((product) => (
                                    <tr key={product._id}>
                                        <td><strong>#{product.id}</strong></td>
                                        <td><img src={`http://localhost:8000/uploads/products/${product.image}`} alt={product.name} className='img-fluid' /></td>
                                        <td>{product.name}</td>
                                        <td>{product.category.name}</td>
                                        <td><strong>₹ {product.price}</strong></td>
                                        <td>
                                            <span className={`badge ${product.inventory.currentStock > product.inventory.minStock ? 'bg-success' : product.inventory.currentStock > product.inventory.maxStock ? 'bg-warning' : 'bg-danger'}`}>
                                                {product.inventory.currentStock}
                                            </span>
                                        </td>
                                        <td>
                                            <span className={`badge ${product.status === 'Active' ? 'bg-success' : 'bg-danger'}`}>
                                                {product.status}
                                            </span>
                                        </td>
                                        <td>
                                            <button className="btn btn-sm btn-outline-primary me-2" onClick={() => editForm(product)}>
                                                <i className="fas fa-edit"></i>
                                            </button>
                                            <button className="btn btn-sm btn-outline-info me-2" onClick={() => handleView(product)}>
                                                <i className="fas fa-eye"></i>
                                            </button>
                                            <button className="btn btn-sm btn-outline-danger" onClick={() => deleteProduct(product._id)}>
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

            {showModal && (
                <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                    <div className="modal-dialog">
                        <div className="modal-content">
                            <form onSubmit={handleSubmit}>
                                <div className="modal-header">
                                    <h5>{isEditMode ? 'Edit' : 'Add'} Product</h5>
                                    <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
                                </div>
                                <div className="modal-body">
                                    <div className="mb-2">
                                        <label className="form-label">Product Name</label>
                                        <input name="name" className="form-control" placeholder="Product Name" value={formData.name} onChange={handleInputChange} />
                                    </div>

                                    <div className="mb-2">
                                        <label className="form-label">Price</label>
                                        <input name="price" className="form-control" placeholder="Price" value={formData.price} onChange={handleInputChange} />
                                    </div>

                                    <div className="mb-2">
                                        <label className="form-label">Category</label>
                                        <select name="category" className="form-control" onChange={handleInputChange} value={formData.category}>
                                            <option value="">Select Category</option>
                                            {categories.map((category) => (
                                                <option key={category._id} value={category._id}>
                                                    {category.name}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    <div className="mb-2">
                                        <label className="form-label">Description</label>
                                        <textarea name="description" className="form-control" placeholder="Description" value={formData.description} onChange={handleInputChange} />
                                    </div>

                                    <div className="mb-2">
                                        <label className="form-label">Current Stock</label>
                                        <input name="currentStock" type="number" className="form-control" placeholder="Current Stock" value={formData.currentStock} onChange={handleInputChange} />
                                    </div>

                                    <div className="mb-2">
                                        <label className="form-label">Minimum Stock</label>
                                        <input name="minStock" type="number" className="form-control" placeholder="Minimum Stock" value={formData.minStock} onChange={handleInputChange} />
                                    </div>

                                    <div className="mb-2">
                                        <label className="form-label">Maximum Stock</label>
                                        <input name="maxStock" type="number" className="form-control" placeholder="Maximum Stock" value={formData.maxStock} onChange={handleInputChange} />
                                    </div>

                                    <div className="mb-2">
                                        <label className="form-label">Status</label>
                                        <select name="status" className="form-select" value={formData.status} onChange={handleInputChange}>
                                            <option value="Active">Active</option>
                                            <option value="Out of Stock">Out of Stock</option>
                                        </select>
                                    </div>

                                    <div className="mb-2">
                                        <label className="form-label">Product Image</label>
                                        <input type="file" name="image" className="form-control" onChange={handleInputChange} />
                                        {previewImage && <img src={previewImage} alt="preview" height="80" className="mt-2" />}
                                    </div>
                                </div>
                                <div className="modal-footer">
                                    <button type="submit" className="btn btn-primary">Save</button>
                                    <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            {viewProduct && (
                <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                    <div className="modal-dialog modal-lg">
                        <div className="modal-content">
                            <div className="modal-header bg-primary text-white">
                                <h5 className="modal-title">
                                    <i className="fas fa-eye me-2"></i>Product Details
                                </h5>
                                <button
                                    type="button"
                                    className="btn-close"
                                    onClick={() => setViewProduct(null)}
                                ></button>
                            </div>
                            <div className="modal-body">
                                <div className="row">
                                    <div className="col-md-4 text-center">
                                        <img
                                            src={`http://localhost:8000/uploads/products/${viewProduct.image}`}
                                            alt={viewProduct.name}
                                            className="img-fluid rounded shadow-sm"
                                        />
                                        <div className="badge bg-secondary mt-3">{viewProduct.status}</div>
                                    </div>
                                    <div className="col-md-8">
                                        <h4 className="mb-3">{viewProduct.name}</h4>
                                        <p><strong>Price:</strong> ₹ {viewProduct.price}</p>
                                        <p><strong>Category:</strong> {viewProduct.category.name}</p>
                                        <p><strong>Description:</strong> {viewProduct.description || 'N/A'}</p>

                                        <div className="row">
                                            <div className="col-4">
                                                <div className="border rounded p-2">
                                                    <small className="text-muted">Current Stock</small>
                                                    <h5>{viewProduct.inventory?.currentStock ?? '-'}</h5>
                                                </div>
                                            </div>
                                            <div className="col-4">
                                                <div className="border rounded p-2">
                                                    <small className="text-muted">Min Stock</small>
                                                    <h5>{viewProduct.inventory?.minStock ?? '-'}</h5>
                                                </div>
                                            </div>
                                            <div className="col-4">
                                                <div className="border rounded p-2">
                                                    <small className="text-muted">Max Stock</small>
                                                    <h5>{viewProduct.inventory?.maxStock ?? '-'}</h5>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="modal-footer">
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={() => setViewProduct(null)}
                                >
                                    Close
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}


        </div>
    );
};

export default Products;
