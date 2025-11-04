import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';

const Categories = () => {

  const [categories, setCategories] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    sub_name: '',
    description: '',
    status: 'Active',
    image: null
  });
  const [previewImage, setPreviewImage] = useState(null);
  const [errors, setErrors] = useState({});
  const [isEditMode, setIsEditMode] = useState(false);
  const [editCategoryId, setEditCategoryId] = useState(null);

  const editForm = (category) => {
    setFormData({
      name: category.name,
      sub_name: category.sub_name,
      description: category.description,
      status: category.status,
      image: null,
    });
    setPreviewImage(category.image ? `http://localhost:8000/uploads/${category.image}` : null);
    setEditCategoryId(category._id);
    setIsEditMode(true);
    setShowModal(true);
  }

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

  const validate = () => {
    const newErrors = {};
    if (!formData.name) newErrors.name = 'Category name is required';
    if (!formData.sub_name) newErrors.sub_name = 'Subcategory name is required';
    if (!formData.description) newErrors.description = 'Description is required';
    if (!formData.status) newErrors.status = 'Status is required';
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    try {
      const data = new FormData();
      data.append('name', formData.name);
      data.append('sub_name', formData.sub_name);
      data.append('description', formData.description);
      data.append('status', formData.status);
      if (formData.image) {
        data.append('image', formData.image);
      }

      // console.log(data);     

      let res;
      if (isEditMode) {
        res = await axios.put(`http://localhost:8000/api/categories/update/${editCategoryId}`, data, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      } else {
        res = await axios.post('http://localhost:8000/api/categories/create', data, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      }


      if (res.status === 200 || res.status === 201) {
        Swal.fire({
          icon: 'success',
          title: isEditMode ? 'Category Updated Successfully' : 'Category Saved Successfully',
          showConfirmButton: false,
          timer: 1500
        });
        setShowModal(false);
        setFormData({ name: '', sub_name: '', description: '', status: 'Active', image: null });
        setPreviewImage(null);
        setIsEditMode(false);
        setEditCategoryId(null);
        fetchCategories();
      }
    } catch (err) {
      console.error('Error saving category:', err);
      alert('Failed to save category');
    }
  };

  const handleDelete = async (id) => {
    const confirm = await Swal.fire({
      icon: 'warning',
      title: 'Are you sure?',
      text: 'This action cannot be undone!',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      confirmButtonText: 'Delete',
    });

    if (confirm.isConfirmed) {
      try {
        await axios.delete(`http://localhost:8000/api/categories/delete/${id}`);
        Swal.fire('Deleted!', 'Category has been deleted.', 'success');
        fetchCategories(); // Refresh list
      } catch (err) {
        console.error('Delete failed:', err);
        Swal.fire('Error', 'Failed to delete category', 'error');
      }
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await axios.get("http://localhost:8000/api/categories/");
      setCategories(response.data.data || [])      
    } catch (error) {
      console.error('Failed to fetch categories:', error);
    }
  }

  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Categories</h1>
        <p className="page-subtitle">Manage your product categories</p>
      </div>

      <div className="d-flex justify-content-between align-items-center mb-4">
        <div className="search-box">
          <i className="fas fa-search"></i>
          <input type="text" placeholder="Search categories..." className="form-control" />
        </div>
        <button className="btn btn-primary-custom" onClick={() => setShowModal(true)}>
          <i className="fas fa-plus me-2"></i>Add New Category
        </button>
      </div>

      <div className="content-card">
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-custom">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Category Name</th>
                  <th>Sub Category Name</th>
                  <th>Description</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {categories.map((category) => (
                  <tr key={category._id}>
                    <td><strong>#{category.id}</strong></td>
                    <td>{category.name}</td>
                    <td>{category.sub_name}</td>
                    <td>{category.description}</td>
                    <td>
                      <span className={`badge ${category.status === 'Active' ? 'bg-success' : 'bg-secondary'}`}>
                        {category.status}
                      </span>
                    </td>
                    <td>
                      <button className="btn btn-sm btn-outline-primary me-2" onClick={() => editForm(category)}>
                        <i className="fas fa-edit"></i>
                      </button>
                      <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(category._id)}>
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
        <div className="modal show d-block" tabIndex="-1" role="dialog" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered" role="document">
            <div className="modal-content">
              <form onSubmit={handleSubmit}>
                <div className="modal-header">
                  <h5 className="modal-title">Add Category</h5>
                  <button type="button" className="btn-close" onClick={() => {
                    setShowModal(false);
                    setFormData({ name: '', sub_name: '', description: '', status: 'Active', image: null });
                    setPreviewImage(null);
                    setIsEditMode(false);
                    setEditCategoryId(null);
                  }}></button>
                </div>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label">Category Image</label>
                    <input
                      type="file"
                      name="image"
                      className="form-control"
                      accept="image/*"
                      onChange={handleInputChange}
                    />
                    {previewImage && (
                      <div className="mt-2">
                        <img src={previewImage} alt="Preview" width="100" height="100" />
                      </div>
                    )}
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Category Name</label>
                    <input type="text" className="form-control" name="name" value={formData.name} onChange={handleInputChange} />
                    {errors.name && <small className="text-danger">{errors.name}</small>}
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Subcategory Name</label>
                    <input type="text" className="form-control" name="sub_name" value={formData.sub_name} onChange={handleInputChange} />
                    {errors.sub_name && <small className="text-danger">{errors.sub_name}</small>}
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Description</label>
                    <textarea className="form-control" name="description" value={formData.description} onChange={handleInputChange}></textarea>
                    {errors.description && <small className="text-danger">{errors.description}</small>}
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Status</label>
                    <select
                      className="form-select"
                      name="status"
                      value={formData.status}
                      onChange={handleInputChange}
                    >
                      <option value="">Select Status</option>
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
                    </select>
                    {errors.status && <small className="text-danger">{errors.status}</small>}
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="submit" className="btn btn-primary">{isEditMode ? 'Update Category' : 'Add Category'}</button>
                  <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Close</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Categories;