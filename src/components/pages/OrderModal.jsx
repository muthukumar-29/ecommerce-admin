import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';

const OrderModal = ({ showModal, setShowModal, fetchOrders }) => {

    const [customers, setCustomers] = useState([]);
    const [products, setProducts] = useState([]);

    const [orderItems, setOrderItems] = useState([
        { productId: '', quantity: 1 }
    ]);

    const [orderData, setOrderData] = useState({
        customer: '',
        payment: 'Pending',
        status: 'Pending',
        totalQuantity: 0,
        totalAmount: 0
    });

    const fetchProducts = async () => {
        try {
            const res = await axios.get('http://localhost:8000/api/products');
            setProducts(res.data.data);
        } catch (error) {
            console.error("Failed to fetch products", error);
        }
    }

    const fetchUsers = async () => {
        try {
            const res = await axios.get('http://localhost:8000/api/users');
            setCustomers(res.data.data);
            console.log(res.data.data);

        } catch (error) {
            console.error("Failed to fetch users", error);
        }
    }

    useEffect(() => {
        fetchProducts()
        fetchUsers();
    }, []);

    const handleProductChange = (index, field, value) => {
        const updatedItems = [...orderItems];
        updatedItems[index][field] = field === 'quantity' ? Number(value) : value;
        setOrderItems(updatedItems);
        calculateTotal(updatedItems);
    };

    const addProductRow = () => {
        setOrderItems([...orderItems, { productId: '', quantity: 1 }]);
    };

    const removeProductRow = (index) => {
        const updatedItems = [...orderItems];
        updatedItems.splice(index, 1);
        setOrderItems(updatedItems);
        calculateTotal(updatedItems);
    };

    const calculateTotal = (items) => {
        const totalQty = items.reduce((sum, item) => sum + (item.quantity || 0), 0);
        const totalAmt = items.reduce((sum, item) => {
            const product = products.find(p => p._id === item.productId);
            const price = product ? product.price : 0;
            return sum + (price * (item.quantity || 0));
        }, 0);

        setOrderData(prev => ({
            ...prev,
            totalQuantity: totalQty,
            totalAmount: totalAmt
        }));
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setOrderData({ ...orderData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const payload = {
            ...orderData,
            products: orderItems,
        };
        console.log(payload);

        try {
            await axios.post('http://localhost:8000/api/orders', payload);
            fetchOrders();
            setShowModal(false);
            resetForm();
            Swal.fire({
                icon: 'success',
                title: 'Order Placed Successfully',
                showConfirmButton: false,
                timer: 1500
            });
        } catch (error) {
            console.error('Failed to save order', error);
        }
    };

    const resetForm = () => {
        setOrderItems([{ productId: '', quantity: 1 }]);
        setOrderData({
            customer: '',
            payment: 'Pending',
            status: 'Pending',
            totalQuantity: 0,
            totalAmount: 0
        });
    };

    return showModal && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
            <div className="modal-dialog modal-lg">
                <div className="modal-content">
                    <form onSubmit={handleSubmit}>
                        <div className="modal-header">
                            <h5>Add Order</h5>
                            <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
                        </div>

                        <div className="modal-body">
                            {/* Customer Dropdown */}
                            <div className="mb-3">
                                <label className="form-label">Customer Name</label>
                                <select
                                    name="customer"
                                    className="form-select"
                                    value={orderData.customer}
                                    onChange={handleInputChange}
                                    required
                                >
                                    <option value="">Select Customer</option>
                                    {customers.map(cust => (
                                        <option key={cust._id} value={cust._id}>{cust.name}</option>
                                    ))}
                                </select>
                            </div>

                            {/* Products Table */}
                            <div className="mb-3">
                                <label className="form-label">Products</label>
                                <table className="table table-bordered">
                                    <thead>
                                        <tr>
                                            <th>Product</th>
                                            <th>Quantity</th>
                                            <th>Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {orderItems.map((item, index) => (
                                            <tr key={index}>
                                                <td>
                                                    <select
                                                        className="form-select"
                                                        value={item.productId}
                                                        onChange={(e) => handleProductChange(index, 'productId', e.target.value)}
                                                        required
                                                    >
                                                        <option value="">Select Product</option>
                                                        {products.map(prod => (
                                                            <option key={prod._id} value={prod._id}>
                                                                {prod.name} (₹{prod.price})
                                                            </option>
                                                        ))}
                                                    </select>
                                                </td>
                                                <td>
                                                    <input
                                                        type="number"
                                                        min="1"
                                                        className="form-control"
                                                        value={item.quantity}
                                                        onChange={(e) => handleProductChange(index, 'quantity', e.target.value)}
                                                        required
                                                    />
                                                </td>
                                                <td>
                                                    {orderItems.length > 1 && (
                                                        <button type="button" className="btn btn-danger btn-sm"
                                                            onClick={() => removeProductRow(index)}>
                                                            <i className="fas fa-trash"></i>
                                                        </button>
                                                    )}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                                <button type="button" className="btn btn-outline-primary btn-sm" onClick={addProductRow}>
                                    <i className="fas fa-plus"></i> Add Product
                                </button>
                            </div>

                            {/* Totals */}
                            <div className="mb-3 d-flex justify-content-between">
                                <div><strong>Total Quantity:</strong> {orderData.totalQuantity}</div>
                                <div><strong>Total Amount:</strong> ₹{orderData.totalAmount}</div>
                            </div>

                            {/* Payment */}
                            <div className="mb-3">
                                <label className="form-label">Payment Method</label>
                                <select
                                    name="payment"
                                    className="form-select"
                                    value={orderData.payment}
                                    onChange={handleInputChange}
                                    required
                                >
                                    <option value="Pending">Pending</option>
                                    <option value="Paid">Paid</option>
                                    <option value="Refunded">Refunded</option>
                                    <option value="Failed">Failed</option>
                                </select>
                            </div>
                        </div>

                        <div className="modal-footer">
                            <button type="submit" className="btn btn-primary">
                                Save Order
                            </button>
                            <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default OrderModal;
