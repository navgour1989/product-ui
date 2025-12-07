import React, { useState, useEffect } from 'react';
import { productAPI } from '../services/productAPI';
import ProductForm from './ProductForm';
import ProductList from './ProductList';
import SearchBar from './SearchBar';
import './ProductManager.css';

const ProductManager = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [editingProduct, setEditingProduct] = useState(null);
  const [showForm, setShowForm] = useState(false);

  // Fetch all products
  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await productAPI.getAllProducts();
      setProducts(response.data);
    } catch (err) {
      setError('Failed to fetch products. Make sure your backend is running on http://localhost:8080');
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch products on component mount
  useEffect(() => {
    fetchProducts();
  }, []);

  // Handle create product
  const handleCreateProduct = async (formData) => {
    try {
      setError(null);
      const response = await productAPI.createProduct(formData);
      setProducts([...products, response.data]);
      setSuccess('Product created successfully!');
      setShowForm(false);
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      setError('Failed to create product. Please check all fields are filled correctly.');
      console.error('Error creating product:', err);
    }
  };

  // Handle update product
  const handleUpdateProduct = async (id, formData) => {
    try {
      setError(null);
      const response = await productAPI.updateProduct(id, formData);
      setProducts(products.map(p => (p.id === id ? response.data : p)));
      setSuccess('Product updated successfully!');
      setEditingProduct(null);
      setShowForm(false);
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      setError('Failed to update product. Please check all fields are filled correctly.');
      console.error('Error updating product:', err);
    }
  };

  // Handle delete product
  const handleDeleteProduct = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        setError(null);
        await productAPI.deleteProduct(id);
        setProducts(products.filter(p => p.id !== id));
        setSuccess('Product deleted successfully!');
        setTimeout(() => setSuccess(null), 3000);
      } catch (err) {
        setError('Failed to delete product.');
        console.error('Error deleting product:', err);
      }
    }
  };

  // Handle search
  const handleSearch = async (searchTerm) => {
    if (searchTerm.trim() === '') {
      fetchProducts();
    } else {
      setLoading(true);
      setError(null);
      try {
        const response = await productAPI.searchByName(searchTerm);
        setProducts(response.data);
      } catch (err) {
        setError('Failed to search products.');
        console.error('Error searching products:', err);
      } finally {
        setLoading(false);
      }
    }
  };

  // Handle edit
  const handleEdit = (product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  // Handle cancel form
  const handleCancelForm = () => {
    setEditingProduct(null);
    setShowForm(false);
  };

  return (
    <div className="product-manager">
      <div className="container mt-5">
        <h1 className="mb-4">
          <i className="fas fa-boxes"></i> Product Management System
        </h1>

        {error && (
          <div className="alert alert-danger alert-dismissible fade show" role="alert">
            {error}
            <button
              type="button"
              className="btn-close"
              onClick={() => setError(null)}
            ></button>
          </div>
        )}

        {success && (
          <div className="alert alert-success alert-dismissible fade show" role="alert">
            {success}
            <button
              type="button"
              className="btn-close"
              onClick={() => setSuccess(null)}
            ></button>
          </div>
        )}

        <div className="row mb-4">
          <div className="col-md-6">
            <SearchBar onSearch={handleSearch} />
          </div>
          <div className="col-md-6 text-end">
            {!showForm && (
              <button
                className="btn btn-primary btn-lg"
                onClick={() => {
                  setEditingProduct(null);
                  setShowForm(true);
                }}
              >
                <i className="fas fa-plus"></i> Add New Product
              </button>
            )}
          </div>
        </div>

        {showForm && (
          <ProductForm
            product={editingProduct}
            onSubmit={editingProduct ? (data) => handleUpdateProduct(editingProduct.id, data) : handleCreateProduct}
            onCancel={handleCancelForm}
          />
        )}

        {loading ? (
          <div className="text-center">
            <div className="spinner-border" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : (
          <ProductList
            products={products}
            onEdit={handleEdit}
            onDelete={handleDeleteProduct}
          />
        )}
      </div>
    </div>
  );
};

export default ProductManager;

